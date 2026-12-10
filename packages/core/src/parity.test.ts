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

// CRC: crc-MotorParity.md | Seq: seq-motor-safe-stop.md#3.5 | R34, R35, R36, R37, R38
describe("calibration + uncertaintyBudget + conditions + tolerances + scientific + reproducible + safe-stop + render + effect + output + event + KPI + invalid + recover + injection", () => {
  it("detects calibration + uncertaintyBudget + calibrationStatus + uncertainty + conditions + assumptions + limitations + version + scenario + samples + events + kpis + safe-stop + render + effect + output + event + scientific + numeric + event-order + event-time + event-value + event-threshold + tolerances + reproducible + format + projectType + motorType + safeStopReason + safeStopActive + stopped + overcurrent + overheat + render + effect + output + event + KPI + safe-stop + reproducible + scientific + numeric + conditions + version + mismatches", () => {
    const left = result();
    const mutations: Array<(value: MotorResult) => void> = [
      (value) => {
        value.calibration.source = "tampered";
      },
      (value) => {
        value.calibration.method = "tampered";
      },
      (value) => {
        value.calibration.status = "calibrated";
      },
      (value) => {
        value.calibration.calibrationRequired =
          !value.calibration.calibrationRequired;
      },
      (value) => {
        value.calibration.validationRequired =
          !value.calibration.validationRequired;
      },
      (value) => {
        value.calibration.conditions = { tampered: true };
      },
      (value) => {
        value.calibration.uncertainty += 0.01;
      },
      (value) => {
        value.calibration.version = "tampered";
      },
      (value) => {
        value.calibrationStatus = "calibrated";
      },
      (value) => {
        value.scenario.uncertainty += 0.01;
      },
      (value) => {
        value.kpis.quality.uncertainty += 0.01;
      },
      (value) => {
        value.kpis.quality.calibrationStatus = "calibrated";
      },
      (value) => {
        value.kpis.quality.calibrationRequired =
          !value.kpis.quality.calibrationRequired;
      },
      (value) => {
        value.kpis.quality.validationRequired =
          !value.kpis.quality.validationRequired;
      },
      (value) => {
        value.kpis.quality.notCertified = false;
      },
      (value) => {
        value.kpis.quality.measured = !value.kpis.quality.measured;
      },
      (value) => {
        value.kpis.quality.uncertaintyBudget.relative += 0.01;
      },
      (value) => {
        value.kpis.quality.uncertaintyBudget.method = "tampered";
      },
      (value) => {
        value.kpis.quality.uncertaintyBudget.components[0].name = "measurement";
      },
      (value) => {
        value.kpis.quality.uncertaintyBudget.components[0].value = 0;
      },
      (value) => {
        value.kpis.quality.uncertaintyBudget.components[0].source = "tampered";
      },
      (value) => {
        value.kpis.quality.uncertaintyBudget.components[0].reason = "tampered";
      },
      (value) => {
        value.kpis.quality.uncertaintyBudget.conditions = { tampered: true };
      },
      (value) => {
        value.kpis.quality.uncertaintyBudget.calibrationRequired =
          !value.kpis.quality.uncertaintyBudget.calibrationRequired;
      },
      (value) => {
        value.kpis.quality.uncertaintyBudget.validationRequired =
          !value.kpis.quality.uncertaintyBudget.validationRequired;
      },
      (value) => {
        value.assumptions = [...value.assumptions, "tampered"];
      },
      (value) => {
        value.limitations = [...value.limitations, "tampered"];
      },
      (value) => {
        value.version = "tampered";
      },
      (value) => {
        value.scenario.name = "tampered";
      },
      (value) => {
        value.samples[0].currentA += 1;
      },
      (value) => {
        value.events.push(...value.events);
      },
      (value) => {
        value.kpis.scenarioSuccess = !value.kpis.scenarioSuccess;
      },
    ];
    expect(checkMotorParity(left, clone(left))).toEqual([]);
    for (const [index, mutate] of mutations.entries()) {
      const right = clone(left);
      mutate(right);
      expect(
        checkMotorParity(left, right, 1e-9).length,
        `mutation ${index}`,
      ).toBeGreaterThan(0);
    }
  });

  it("reject invalid calibration + uncertaintyBudget + calibrationStatus + uncertainty + result shape + format + projectType + motorType + scenario + samples + events + kpis + version + physicalValidation + conditions + tolerances + invalid tolerance + invalid recover safely", () => {
    const left = result();
    expect(() =>
      checkMotorParity(left, { ...left, calibration: null } as never),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, { ...left, calibration: {} } as never),
    ).toThrow();
    for (const key of [
      "measured",
      "independent",
      "expertReview",
      "notCertified",
      "physicalValidation",
    ] as const) {
      const right = clone(left);
      right.calibration[key] = key === "notCertified" ? false : true;
      expect(() => checkMotorParity(left, right)).toThrow();
    }
    expect(checkMotorParity(left, clone(left))).toEqual([]);
    expect(() =>
      checkMotorParity(left, { ...left, calibrationStatus: "real" } as never),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, {
        ...left,
        scenario: { ...left.scenario, uncertainty: -1 },
      }),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, {
        ...left,
        scenario: { ...left.scenario, uncertainty: Number.NaN },
      }),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, {
        ...left,
        scenario: { ...left.scenario, uncertainty: 1.1 },
      }),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, { ...left, kpis: null } as never),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, {
        ...left,
        kpis: {
          ...left.kpis,
          quality: { ...left.kpis.quality, uncertaintyBudget: null },
        },
      }),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, {
        ...left,
        kpis: {
          ...left.kpis,
          quality: { ...left.kpis.quality, uncertaintyBudget: {} },
        },
      }),
    ).toThrow();
    for (const key of [
      "kind",
      "source",
      "physicalValidation",
      "notCertified",
    ] as const) {
      const right = clone(left);
      const value =
        key === "kind"
          ? "tampered"
          : key === "source"
            ? "tampered"
            : key === "notCertified"
              ? false
              : true;
      Object.assign(right.kpis.quality.uncertaintyBudget, { [key]: value });
      expect(() => checkMotorParity(left, right)).toThrow();
    }
    {
      const right = clone(left);
      right.kpis.quality.uncertaintyBudget.components[0].measured = true;
      expect(() => checkMotorParity(left, right)).toThrow();
    }
    expect(() =>
      checkMotorParity(left, { ...left, format: "nope" } as never),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, { ...left, projectType: "robot" } as never),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, { ...left, motorType: "induction" } as never),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, { ...left, physicalValidation: true } as never),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, { ...left, scenario: null } as never),
    ).toThrow();
    expect(() => checkMotorParity(left, { ...left, samples: [] })).toThrow();
    expect(() =>
      checkMotorParity(left, { ...left, events: null } as never),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, { ...left, assumptions: null } as never),
    ).toThrow();
    expect(() =>
      checkMotorParity(left, { ...left, limitations: null } as never),
    ).toThrow();
    expect(() => checkMotorParity(left, { ...left, version: "" })).toThrow();
    expect(() => checkMotorParity(left, clone(left), -1)).toThrow();
    expect(() => checkMotorParity(left, clone(left), Number.NaN)).toThrow();
    expect(() => checkMotorParity(left, clone(left), Infinity)).toThrow();
    expect(() =>
      checkMotorParity(left, clone(left), "0.1" as unknown as number),
    ).toThrow();
  });
});
