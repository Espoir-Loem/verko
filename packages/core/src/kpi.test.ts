// CRC: crc-MotorKpi.md | R20, R21, R32, R30 | Test: test-MotorKpi.md
import { describe, expect, it } from "vitest";
import { motorKpis } from "./kpi";
import {
  createMotorScenario,
  type MotorResult,
  overheatOvercurrentSafeStopScenario,
  simulateMotor,
} from "./motor";

function result(): MotorResult {
  return simulateMotor(overheatOvercurrentSafeStopScenario);
}

describe("motorKpis", () => {
  it("computes scenario KPI accuracy + no invented values + safe + quality + physicalValidation=false + hygiene N/A", () => {
    const output = result();
    const kpis = motorKpis(output);
    expect(kpis.peakCurrentA).toBe(
      Math.max(...output.samples.map((sample) => sample.currentA)),
    );
    expect(kpis.peakTemperatureC).toBe(
      Math.max(...output.samples.map((sample) => sample.temperatureC)),
    );
    expect(kpis.peakSpeedRpm).toBe(
      Math.max(...output.samples.map((sample) => sample.speedRpm)),
    );
    expect(kpis.peakPowerW).toBe(
      Math.max(...output.samples.map((sample) => sample.powerW)),
    );
    expect(kpis.peakEfficiency).toBe(
      Math.max(...output.samples.map((sample) => sample.efficiency)),
    );
    expect(kpis.overcurrentCount).toBe(
      output.events.filter((event) => event.type === "overcurrent").length,
    );
    expect(kpis.overheatCount).toBe(
      output.events.filter((event) => event.type === "overheat").length,
    );
    expect(kpis.safeStopCount).toBe(
      output.events.filter((event) => event.type === "safe-stop").length,
    );
    expect(kpis.safeStopTimeS).toBe(
      output.events.find((event) => event.type === "safe-stop")?.timeS ?? null,
    );
    expect(kpis.scenarioSuccess).toBe(true);
    expect(kpis.scenarioDurationS).toBe(output.scenario.durationS);
    expect(kpis.reproducible).toBe(true);
    expect(kpis.physicalValidation).toBe(false);
    expect(kpis.quality.calibrationRequired).toBe(true);
    expect(kpis.quality.validationRequired).toBe(true);
    expect(kpis.quality.notCertified).toBe(true);
    expect(kpis.quality.measured).toBe(false);
    expect(kpis.safety.noPhysicalAction).toBe(true);
    expect(kpis.safety.safeStop).toBe(kpis.safeStopCount > 0);
    expect(kpis.safety.overcurrent).toBe(kpis.overcurrentCount > 0);
    expect(kpis.safety.overheat).toBe(kpis.overheatCount > 0);
    expect(kpis.hygiene.status).toBe("not_applicable");
    expect(kpis.hygiene.reason).toContain("motor");
    expect(kpis.measured).toBe(true);
    expect(kpis.source).toContain("simulation");
    expect(kpis.unit).toBeDefined();
    expect(kpis.conditions.format).toBe("verko/1");
    expect(kpis.conditions.projectType).toBe("motor");
    expect(kpis.conditions.motorType).toBe("dc");
  });

  it("handles no events + invalid + rejects + no physical + not invented", () => {
    const output = simulateMotor(
      createMotorScenario({
        durationS: 0.1,
        dtS: 0.01,
        maxCurrentA: 1000,
        maxTemperatureC: 1000,
      }),
    );
    const kpis = motorKpis(output);
    expect(kpis.overcurrentCount).toBe(0);
    expect(kpis.overheatCount).toBe(0);
    expect(kpis.safeStopCount).toBe(0);
    expect(kpis.safeStopTimeS).toBeNull();
    expect(kpis.safeStopReason).toBeNull();
    expect(kpis.scenarioSuccess).toBe(true);
    expect(kpis.physicalValidation).toBe(false);
    expect(() => motorKpis(null as unknown as MotorResult)).toThrow();
    expect(() => motorKpis({ ...output, samples: [] })).toThrow();
  });

  it("scenarioSuccess requires safe-stop when hazard + safeStop; no invalid; no unsafe run; no physical", () => {
    const hazard = result();
    expect(
      hazard.events.some(
        (event) => event.type === "overcurrent" || event.type === "overheat",
      ),
    ).toBe(true);
    expect(motorKpis(hazard).scenarioSuccess).toBe(
      hazard.events.some((event) => event.type === "safe-stop"),
    );

    const noSafeStop = simulateMotor(overheatOvercurrentSafeStopScenario); // baseline valid safe-stop scenario
    const noSafeStopResult = structuredClone(noSafeStop);
    noSafeStopResult.scenario.safeStop = true;
    noSafeStopResult.events = noSafeStopResult.events.filter(
      (event) => event.type !== "safe-stop",
    );
    noSafeStopResult.samples = noSafeStopResult.samples.map((sample) => ({
      ...sample,
      safeStopActive: false,
      stopped: false,
      safeStopReason: null,
    }));
    expect(motorKpis(noSafeStopResult).scenarioSuccess).toBe(false);
  });
});

// CRC: crc-MotorKpi.md | R21, R30, R32 | test-MotorKpi.md
describe("regression: scenarioSuccess + large result + hazard without safe-stop", () => {
  it("does not report success for a hazardous scenario with no safe-stop", () => {
    const output = simulateMotor(
      createMotorScenario({
        safeStop: false,
        maxCurrentA: 0.001,
        maxTemperatureC: 25.001,
        durationS: 1,
        dtS: 0.001,
      }),
    );
    const hazard = output.events.some(
      (event) => event.type === "overcurrent" || event.type === "overheat",
    );
    expect(hazard).toBe(true);
    expect(output.events.some((event) => event.type === "safe-stop")).toBe(
      false,
    );
    expect(motorKpis(output).scenarioSuccess).toBe(false);
  });

  it("computes peaks without spreading a large sample array onto the call stack", () => {
    const output = simulateMotor(
      createMotorScenario({ durationS: 0.1, dtS: 0.01 }),
    );
    const sample = output.samples[0];
    if (!sample) throw new Error("sample missing");
    const sampleCount = 150_000;
    const samples = Array.from({ length: sampleCount }, (_, index) => ({
      ...sample,
      currentA: index === sampleCount - 1 ? 42 : 1,
      temperatureC: index === sampleCount - 1 ? 42 : 25,
      speedRpm: index === sampleCount - 1 ? 42 : 1,
      powerW: index === sampleCount - 1 ? 42 : 1,
      efficiency: index === sampleCount - 1 ? 0.42 : 0.1,
    }));
    const kpis = motorKpis({ ...output, samples });
    expect(kpis.peakCurrentA).toBe(42);
    expect(kpis.peakTemperatureC).toBe(42);
    expect(kpis.peakSpeedRpm).toBe(42);
    expect(kpis.peakPowerW).toBe(42);
    expect(kpis.peakEfficiency).toBe(0.42);
  });
});
