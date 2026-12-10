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

// CRC: crc-MotorKpi.md | R38
it("calibrationStatus=validated cannot claim calibrationRequired=false + validationRequired=false + measured + independent + expertReview + notCertified=false + physicalValidation=true + calibrationStatus=validated scientific claim", () => {
  const output = simulateMotor(
    createMotorScenario({
      calibrationStatus: "validated",
      durationS: 0.1,
      dtS: 0.01,
    }),
  );
  const kpis = motorKpis(output);
  expect(output.calibrationStatus).toBe("validated");
  expect(output.calibration.status).toBe("validated");
  expect(kpis.quality.calibrationStatus).toBe("validated");
  expect(kpis.quality.calibrationRequired).toBe(true);
  expect(kpis.quality.validationRequired).toBe(true);
  expect(kpis.quality.notCertified).toBe(true);
  expect(kpis.quality.measured).toBe(false);
  expect(kpis.quality.uncertaintyBudget.calibrationRequired).toBe(true);
  expect(kpis.quality.uncertaintyBudget.validationRequired).toBe(true);
  expect(kpis.quality.uncertaintyBudget.notCertified).toBe(true);
  expect(kpis.quality.uncertaintyBudget.physicalValidation).toBe(false);
  expect(kpis.physicalValidation).toBe(false);
  expect(output.calibration.measured).toBe(false);
  expect(output.calibration.independent).toBe(false);
  expect(output.calibration.expertReview).toBe(false);
  expect(output.calibration.notCertified).toBe(true);
  expect(output.calibration.physicalValidation).toBe(false);
  expect(output.calibration.calibrationRequired).toBe(true);
  expect(output.calibration.validationRequired).toBe(true);
});

// CRC: crc-MotorKpi.md | Seq: seq-motor-safe-stop.md#3.4 | R35, R38
describe("uncertaintyBudget + calibration + uncertainty + honesty + scientific + safe + render + effect + output + event + KPI + safe-stop + reproducible + conditions + tolerances + version + assumptions + limitations", () => {
  it("returns user-supplied relative uncertainty + provenance + components + conditions + no invented + no physical + no certified + no claims + reproducible", () => {
    const output = simulateMotor(
      createMotorScenario({
        durationS: 0.1,
        dtS: 0.01,
        uncertainty: 0.25,
        calibrationStatus: "uncalibrated",
      }),
    );
    const kpis = motorKpis(output);
    const budget = kpis.quality.uncertaintyBudget;
    expect(budget.kind).toBe("user_supplied_relative");
    expect(budget.relative).toBe(0.25);
    expect(budget.source).toBe("scenario.uncertainty");
    expect(budget.method).toContain("not measured calibration");
    expect(budget.method).toContain("not statistical confidence");
    expect(budget.method).toContain("no physical validation");
    expect(budget.conditions).toEqual(kpis.conditions);
    expect(budget.calibrationRequired).toBe(true);
    expect(budget.validationRequired).toBe(true);
    expect(budget.physicalValidation).toBe(false);
    expect(budget.notCertified).toBe(true);
    expect(kpis.quality.uncertainty).toBe(0.25);
    expect(kpis.quality.calibrationStatus).toBe("uncalibrated");
    expect(kpis.quality.calibrationRequired).toBe(true);
    expect(kpis.quality.validationRequired).toBe(true);
    expect(kpis.quality.notCertified).toBe(true);
    expect(kpis.quality.measured).toBe(false);
    expect(kpis.measured).toBe(true);
    expect(kpis.source).toContain("not real measurement");
    expect(kpis.physicalValidation).toBe(false);
    expect(kpis.reproducible).toBe(true);
    expect(output.calibration.measured).toBe(false);
    expect(output.calibration.independent).toBe(false);
    expect(output.calibration.expertReview).toBe(false);
    expect(output.calibration.source).toBe("not_provided");
    expect(output.calibration.notCertified).toBe(true);
    expect(output.calibration.physicalValidation).toBe(false);
    expect(output.kpis.safety.overcurrent).toBe(kpis.safety.overcurrent);
    expect(output.kpis.safety.overheat).toBe(kpis.safety.overheat);
    expect(output.kpis.safety.safeStop).toBe(kpis.safety.safeStop);
    expect(output.kpis.safety.safeStopReason).toBe(kpis.safety.safeStopReason);

    expect(budget.components.map((component) => component.name)).toEqual([
      "calibration",
      "measurement",
      "model",
      "numerical",
      "statistical",
    ]);
    for (const component of budget.components) {
      expect(component.value).toBeNull();
      expect(component.source).toBe("not_provided");
      expect(component.measured).toBe(false);
      expect(component.reason.length).toBeGreaterThan(0);
    }

    expect(budget).toEqual(motorKpis(output).quality.uncertaintyBudget);
    expect(kpis.conditions.version).toBe(output.version);
    expect(kpis.conditions.uncertainty).toBe(0.25);
    expect(kpis.conditions.calibrationStatus).toBe(output.calibrationStatus);
    expect(kpis.conditions.conditions).not.toBeDefined();
  });

  it("rejects invalid calibrationStatus + uncertainty + calibration + uncertaintyBudget + result shape + non-finite + bounds + unknown + invalid recover safely", () => {
    const output = simulateMotor(
      createMotorScenario({ durationS: 0.1, dtS: 0.01 }),
    );
    const invalidCalibrationStatus = [
      "real",
      "",
      null,
      1,
      undefined,
      "VALIDATED",
      "calibration",
    ];
    for (const calibrationStatus of invalidCalibrationStatus) {
      expect(() =>
        motorKpis({ ...output, calibrationStatus: calibrationStatus as never }),
      ).toThrow();
    }
    const invalidUncertainty = [
      -0.1,
      1.1,
      Number.NaN,
      Infinity,
      -Infinity,
      "0.1",
      null,
    ];
    for (const uncertainty of invalidUncertainty) {
      expect(() =>
        motorKpis({
          ...output,
          scenario: { ...output.scenario, uncertainty: uncertainty as number },
        }),
      ).toThrow();
    }
    expect(() =>
      motorKpis({ ...output, calibration: null } as never),
    ).toThrow();
    expect(() =>
      motorKpis({
        ...output,
        calibration: { ...output.calibration, measured: "yes" },
      } as never),
    ).toThrow();
    expect(() =>
      motorKpis({
        ...output,
        kpis: {
          ...output.kpis,
          quality: { ...output.kpis.quality, uncertaintyBudget: null },
        },
      }),
    ).toThrow();
    expect(() =>
      motorKpis({
        ...output,
        kpis: {
          ...output.kpis,
          quality: { ...output.kpis.quality, uncertaintyBudget: {} },
        },
      }),
    ).toThrow();
    expect(() => motorKpis({ ...output, kpis: null } as never)).toThrow();
    expect(() => motorKpis({ ...output, scenario: null } as never)).toThrow();
    expect(() => motorKpis(null as unknown as typeof output)).toThrow();
  });
});
