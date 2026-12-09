// CRC: crc-MotorParity.md | R18, R19, R30 | Test: test-MotorParity.md
import { describe, expect, it } from "vitest";
import { createMotorScenario, type MotorResult, simulateMotor } from "./motor";
import { checkMotorParity, type MotorParityDiff } from "./parity";

function result(): MotorResult {
  return simulateMotor(createMotorScenario({ durationS: 1, dtS: 0.01 }));
}

function clone(value: MotorResult): MotorResult {
  return structuredClone(value);
}

describe("checkMotorParity", () => {
  it("returns [] iff match within explicit tolerance + conditions + tolerance + no silent divergence", () => {
    const left = result();
    expect(checkMotorParity(left, clone(left))).toEqual([]);
    expect(checkMotorParity(left, clone(left), 0.0001)).toEqual([]);
    expect(checkMotorParity(left, clone(left), 0)).toEqual([]);
    const right = clone(left);
    right.samples[1]!.currentA += 0.001;
    expect(checkMotorParity(left, right, 0.01)).toEqual([]);
    const diffs = checkMotorParity(left, right, 0.0001);
    expect(diffs.length).toBeGreaterThan(0);
    expect(diffs[0]?.blocking).toBe(true);
    expect(diffs[0]?.message.length).toBeGreaterThan(0);
  });

  it("rejects invalid tolerance + invalid result + invalid shape", () => {
    const left = result();
    expect(() => checkMotorParity(left, clone(left), -1)).toThrow();
    expect(() => checkMotorParity(left, clone(left), Number.NaN)).toThrow();
    expect(() =>
      checkMotorParity(left, clone(left), Number.POSITIVE_INFINITY),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, clone(left), "0.1" as unknown as number),
    ).toThrow(); // tolerance type

    expect(() =>
      checkMotorParity(null as unknown as MotorResult, clone(left)),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, {
        ...clone(left),
        samples: null,
      } as unknown as MotorResult),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, {
        ...clone(left),
        physicalValidation: true,
      } as unknown as MotorResult),
    ).toThrow();
  });

  it("detects numeric + output + render + effect + safe-stop + scientific + conditions + version + event divergence", () => {
    const left = result();
    const mutations: Array<(value: MotorResult) => void> = [
      (value) => {
        value.samples[0]!.speedRpm += 1;
      },
      (value) => {
        value.samples[0]!.currentA += 1;
      },
      (value) => {
        value.samples[0]!.temperatureC += 1;
      },
      (value) => {
        value.samples[0]!.powerW += 1;
      },
      (value) => {
        value.samples[0]!.efficiency += 0.01;
      },
      (value) => {
        value.samples[0]!.rotorAngleDeg += 1;
      },
      (value) => {
        value.samples[0]!.safeStopActive = !value.samples[0]?.safeStopActive;
      },
      (value) => {
        value.samples[0]!.overcurrent = !value.samples[0]?.overcurrent;
      },
      (value) => {
        value.samples[0]!.overheat = !value.samples[0]?.overheat;
      },
      (value) => {
        value.samples[0]!.safeStopReason = "overcurrent";
      },
      (value) => {
        value.scenario.supplyVoltageV += 1;
      },
      (value) => {
        value.scenario.durationS += 1;
      },
      (value) => {
        value.version = "999.0.0";
      },
      (value) => {
        value.assumptions = [...value.assumptions, "changed"];
      },
      (value) => {
        value.limitations = [...value.limitations, "changed"];
      },
      (value) => {
        value.calibrationStatus = "calibrated";
      },
      (value) => {
        value.scenario.name += " changed";
      },
    ];
    for (const mutate of mutations) {
      const right = clone(left);
      mutate(right);
      expect(
        checkMotorParity(left, right).length,
        mutate.toString(),
      ).toBeGreaterThan(0);
    }
  });

  it("detects event + order + timing + value + threshold + safe-stop + event output + event render + event effect", () => {
    const left = result();
    const right = clone(left);
    if (right.events.length === 0)
      right.events.push({
        type: "safe-stop",
        timeS: 0,
        value: 0,
        threshold: 0,
        reason: "overcurrent",
        safeStopReason: "overcurrent",
      });
    if (right.events.length >= 1) {
      right.events[0]!.timeS += 0.001;
      right.events[0]!.value += 0.001;
      right.events[0]!.threshold += 0.001;
      right.events[0]!.safeStopReason =
        right.events[0]?.safeStopReason === "overcurrent"
          ? "overheat"
          : "overcurrent";
      right.events[0]!.reason = "changed";
      right.events[0]!.type =
        right.events[0]?.type === "safe-stop" ? "overcurrent" : "safe-stop";
    }
    expect(checkMotorParity(left, right).length).toBeGreaterThan(0);

    const orderLeft = clone(left);
    orderLeft.events = [
      {
        type: "overcurrent",
        timeS: 0,
        value: 1,
        threshold: 0.5,
        reason: "overcurrent",
        safeStopReason: "overcurrent",
      },
      {
        type: "overheat",
        timeS: 0,
        value: 50,
        threshold: 45,
        reason: "overheat",
        safeStopReason: "overheat",
      },
      {
        type: "safe-stop",
        timeS: 0,
        value: 1,
        threshold: 0.5,
        reason: "overcurrent",
        safeStopReason: "overcurrent",
      },
    ];
    const orderRight = clone(orderLeft);
    [orderRight.events[0], orderRight.events[1]] = [
      orderRight.events[1]!,
      orderRight.events[0]!,
    ];
    expect(
      checkMotorParity(orderLeft, orderRight).some((diff: MotorParityDiff) =>
        diff.path.includes("events"),
      ),
    ).toBe(true);
  });

  it("can prove a broken runner / broken renderer / broken effect / always-empty parity would fail", () => {
    const scenario = createMotorScenario({ durationS: 1, dtS: 0.01 });
    const prototype = simulateMotor(scenario);
    const brokenRunner = (_input: typeof scenario): MotorResult => {
      const output = clone(prototype);
      output.samples[0]!.currentA = 999;
      return output;
    };
    const implemented = brokenRunner(scenario);
    expect(checkMotorParity(prototype, implemented)).not.toEqual([]);

    const brokenRendererOutput = clone(prototype);
    brokenRendererOutput.samples[0]!.rotorAngleDeg += 90;
    expect(checkMotorParity(prototype, brokenRendererOutput)).not.toEqual([]);

    const brokenEffect = clone(prototype);
    brokenEffect.samples.at(-1)!.safeStopActive =
      !brokenEffect.samples.at(-1)?.safeStopActive;
    expect(checkMotorParity(prototype, brokenEffect)).not.toEqual([]);
  });
});
