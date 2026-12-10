// CRC: crc-MotorCore.md | R1-R17, R19-R23, R30 | Test: test-Motor.md
import { describe, expect, it } from "vitest";
import {
  createMotorScenario,
  formatMotorReport,
  type MotorParams,
  type MotorScenario,
  type MotorState,
  overheatOvercurrentSafeStopScenario,
  parseMotorScenario,
  simulateMotor,
  snapshotAt,
  stepMotor,
} from "./motor";

function validScenario(overrides: Partial<MotorScenario> = {}): MotorScenario {
  return createMotorScenario(overrides);
}

function validParams(overrides: Partial<MotorParams> = {}): MotorParams {
  return {
    supplyVoltageV: 12,
    loadTorqueNm: 0.5,
    maxCurrentA: 3,
    maxTemperatureC: 45,
    ambientTemperatureC: 25,
    resistanceOhm: 1,
    inductanceH: 0.01,
    torqueConstantNmPerA: 0.05,
    backEmfConstantVsPerRad: 0.05,
    inertiaKgM2: 0.001,
    viscousFrictionNmsPerRad: 0.0001,
    thermalResistanceCPerW: 2,
    thermalCapacitanceJPerC: 10,
    safeStop: true,
    ...overrides,
  };
}

function initialState(overrides: Partial<MotorState> = {}): MotorState {
  return {
    timeS: 0,
    speedRpm: 0,
    currentA: 0,
    temperatureC: 25,
    powerW: 0,
    efficiency: 0,
    rotorAngleDeg: 0,
    stopped: false,
    safeStopActive: false,
    overcurrent: false,
    overheat: false,
    safeStopReason: null,
    ...overrides,
  };
}

describe("MotorScenario validation + safe defaults", () => {
  it("creates valid verko/1 motor DC scenario", () => {
    const scenario = createMotorScenario({ name: "Banc moteur" });
    expect(scenario.format).toBe("verko/1");
    expect(scenario.projectType).toBe("motor");
    expect(scenario.motorType).toBe("dc");
    expect(scenario.name).toBe("Banc moteur");
    expect(scenario.safeStop).toBe(true);
    expect(scenario.durationS).toBeGreaterThan(0);
    expect(scenario.dtS).toBeGreaterThan(0);
    expect(scenario.dtS).toBeLessThanOrEqual(scenario.durationS);
    expect(scenario.maxCurrentA).toBeGreaterThan(0);
    expect(scenario.maxTemperatureC).toBeGreaterThan(
      scenario.ambientTemperatureC,
    );
    expect(scenario.calibrationStatus).toBe("uncalibrated");
    expect(scenario.uncertainty).toBeGreaterThanOrEqual(0);
  });

  it("parses valid scenario and rejects invalid type + bound + unknown + non-finite + units", () => {
    const scenario = validScenario();
    expect(parseMotorScenario(scenario)).toEqual(scenario);
    const invalid: unknown[] = [
      null,
      {},
      { ...scenario, format: "verko/2" },
      { ...scenario, projectType: "robot" },
      { ...scenario, motorType: "induction" },
      { ...scenario, name: "" },
      { ...scenario, name: "x".repeat(121) },
      { ...scenario, supplyVoltageV: -1 },
      { ...scenario, supplyVoltageV: 0 },
      { ...scenario, supplyVoltageV: Number.NaN },
      { ...scenario, supplyVoltageV: Number.POSITIVE_INFINITY },
      { ...scenario, supplyVoltageV: "12V" },
      { ...scenario, loadTorqueNm: -1 },
      { ...scenario, loadTorqueNm: Number.NaN },
      { ...scenario, durationS: 0 },
      { ...scenario, durationS: -1 },
      { ...scenario, dtS: 0 },
      { ...scenario, dtS: -1 },
      { ...scenario, dtS: Number.NaN },
      { ...scenario, maxCurrentA: 0 },
      { ...scenario, maxCurrentA: -1 },
      { ...scenario, maxTemperatureC: scenario.ambientTemperatureC },
      { ...scenario, maxTemperatureC: scenario.ambientTemperatureC - 1 },
      { ...scenario, ambientTemperatureC: Number.NaN },
      { ...scenario, safeStop: "yes" },
      { ...scenario, calibrationStatus: "real" },
      { ...scenario, uncertainty: -0.1 },
      { ...scenario, uncertainty: Number.NaN },
      { ...scenario, unknown: true },
    ];
    for (const value of invalid)
      expect(() => parseMotorScenario(value)).toThrow();
    expect(() =>
      createMotorScenario({ format: "nope" } as Partial<MotorScenario>),
    ).toThrow();
  });

  it("provides overheatOvercurrentSafeStopScenario", () => {
    expect(overheatOvercurrentSafeStopScenario.format).toBe("verko/1");
    expect(overheatOvercurrentSafeStopScenario.projectType).toBe("motor");
    expect(overheatOvercurrentSafeStopScenario.safeStop).toBe(true);
    expect(overheatOvercurrentSafeStopScenario.name.toLowerCase()).toContain(
      "overheat",
    );
    expect(() =>
      parseMotorScenario(overheatOvercurrentSafeStopScenario),
    ).not.toThrow();
  });
});

describe("DC simulation + ordered outputs + reproducibility", () => {
  it("simulates finite outputs + version + assumptions + limitations + physicalValidation=false", () => {
    const result = simulateMotor(overheatOvercurrentSafeStopScenario);
    expect(result.format).toBe("verko/1");
    expect(result.projectType).toBe("motor");
    expect(result.physicalValidation).toBe(false);
    expect(result.calibrationStatus).toBe("uncalibrated");
    expect(result.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(result.assumptions.length).toBeGreaterThan(0);
    expect(result.limitations.length).toBeGreaterThan(0);
    expect(result.samples.length).toBeGreaterThan(1);
    expect(result.events.length).toBeGreaterThan(0);
    expect(result.kpis).toBeDefined();
    expect(result.samples[0]?.timeS).toBe(0);
    expect(result.samples.at(-1)?.timeS).toBeCloseTo(
      overheatOvercurrentSafeStopScenario.durationS,
      9,
    );
    for (const sample of result.samples) {
      expect(Number.isFinite(sample.timeS)).toBe(true);
      expect(Number.isFinite(sample.speedRpm)).toBe(true);
      expect(Number.isFinite(sample.currentA)).toBe(true);
      expect(Number.isFinite(sample.temperatureC)).toBe(true);
      expect(Number.isFinite(sample.powerW)).toBe(true);
      expect(Number.isFinite(sample.efficiency)).toBe(true);
      expect(Number.isFinite(sample.rotorAngleDeg)).toBe(true);
      expect(sample.powerW).toBeGreaterThanOrEqual(0);
      expect(sample.efficiency).toBeGreaterThanOrEqual(0);
      expect(sample.efficiency).toBeLessThanOrEqual(1);
      expect(sample.temperatureC).toBeGreaterThanOrEqual(0);
    }
  });

  it("is deterministic + reproducible + ordered for same scenario + dt + conditions + version", () => {
    const scenario = validScenario({ durationS: 2, dtS: 0.001 });
    const a = simulateMotor(scenario);
    const b = simulateMotor(scenario);
    expect(a).toEqual(b);
    expect(a.samples.map((sample) => sample.timeS)).toEqual(
      [...a.samples.map((sample) => sample.timeS)].sort((x, y) => x - y),
    );
    expect(a.events.map((event) => event.timeS)).toEqual(
      [...a.events.map((event) => event.timeS)].sort((x, y) => x - y),
    );
  });

  it("formats reproducible report + conditions + event + output + KPI + checks + safe + no claims + no secrets", () => {
    const report = formatMotorReport(
      simulateMotor(overheatOvercurrentSafeStopScenario),
    );
    expect(report).toContain("Verko");
    expect(report).toContain("motor");
    expect(report).toContain("overcurrent");
    expect(report).toContain("overheat");
    expect(report).toContain("safe-stop");
    expect(report).toContain("physicalValidation=false");
    expect(report).toContain("not certified");
    expect(report).toContain("calibrationRequired");
    expect(report).toContain("validationRequired");
    expect(report).toContain("no physical action");
    expect(report).toContain("conditions");
    expect(report).toContain("tolerances");
    expect(report).not.toContain("gho_");
    expect(report).not.toContain("GH_TOKEN");
  });
});

describe("stepMotor", () => {
  it("advances outputs + event + safe state + ordered events + rejects invalid dt + no mutation", () => {
    const params = validParams({
      maxCurrentA: 0.0001,
      maxTemperatureC: 25.0001,
    });
    const state = initialState();
    const snapshotState = { ...state };
    const step = stepMotor(state, params, 0.001, true);
    expect(state).toEqual(snapshotState);
    expect(step.state.timeS).toBeCloseTo(0.001);
    expect(step.state.safeStopActive).toBe(true);
    expect(step.state.stopped).toBe(true);
    expect(step.state.safeStopReason).not.toBeNull();
    expect(step.events.map((event) => event.type)).toContain("safe-stop");
    expect(step.events.at(-1)?.type).toBe("safe-stop");
    expect(step.state.powerW).toBeGreaterThanOrEqual(0);
    expect(Number.isFinite(step.state.efficiency)).toBe(true);
    expect(() => stepMotor(state, params, 0)).toThrow();
    expect(() => stepMotor(state, params, -1)).toThrow();
    expect(() => stepMotor(state, params, Number.NaN)).toThrow();
  });

  it("emits overcurrent + overheat + safe-stop in order + thresholds + values + safeStopReason", () => {
    const params = validParams({
      maxCurrentA: 3,
      maxTemperatureC: 45,
      safeStop: true,
    });
    const { events, state } = stepMotor(
      initialState({ currentA: 3.1, temperatureC: 45.1 }),
      params,
      0.001,
      true,
    );
    const types = events.map((event) => event.type);
    expect(types).toContain("overcurrent");
    expect(types).toContain("overheat");
    expect(types).toContain("safe-stop");
    expect(types.indexOf("overcurrent")).toBeLessThan(
      types.indexOf("safe-stop"),
    );
    expect(types.indexOf("overheat")).toBeLessThan(types.indexOf("safe-stop"));
    expect(
      events.find((event) => event.type === "overcurrent")?.threshold,
    ).toBe(params.maxCurrentA);
    expect(
      events.find((event) => event.type === "overcurrent")?.value,
    ).toBeGreaterThan(params.maxCurrentA);
    expect(events.find((event) => event.type === "overheat")?.threshold).toBe(
      params.maxTemperatureC,
    );
    expect(events.find((event) => event.type === "overheat")?.value).toBe(
      state.temperatureC,
    );
    expect(state.safeStopReason).toMatch(/overcurrent|overheat/);
  });

  it("does not emit hazards below threshold + no safe-stop when safeStop=false + no repeated safe-stop", () => {
    const params = validParams({
      maxCurrentA: 1000,
      maxTemperatureC: 1000,
      safeStop: false,
    });
    const noHazard = stepMotor(initialState(), params, 0.001, false);
    expect(noHazard.events).toEqual([]);
    const noSafeStopParams = validParams({
      maxCurrentA: 0.0001,
      maxTemperatureC: 25.0001,
      safeStop: false,
    });
    const noSafeStop = stepMotor(
      initialState(),
      noSafeStopParams,
      0.001,
      false,
    );
    expect(noSafeStop.events.map((event) => event.type)).not.toContain(
      "safe-stop",
    );
    expect(noSafeStop.state.safeStopActive).toBe(false);
    const stopped = stepMotor(
      noSafeStopParamsSafeStopState(),
      validParams({ safeStop: true }),
      0.001,
      true,
    );
    expect(
      stopped.events.filter((event) => event.type === "safe-stop"),
    ).toEqual([]);
  });
});

function noSafeStopParamsSafeStopState(): MotorState {
  return initialState({
    safeStopActive: true,
    stopped: true,
    safeStopReason: "overcurrent",
    overcurrent: true,
  });
}

describe("snapshotAt + replay + 4D", () => {
  it("returns nearest sample at or before time + clamp + initial + final + reject invalid + no mutation", () => {
    const result = simulateMotor(validScenario({ durationS: 1, dtS: 0.1 }));
    const samplesCopy = [...result.samples];
    expect(snapshotAt(result, 0)).toEqual(result.samples[0]);
    expect(snapshotAt(result, result.scenario.durationS)).toEqual(
      result.samples.at(-1),
    );
    expect(snapshotAt(result, result.scenario.durationS + 1)).toEqual(
      result.samples.at(-1),
    );
    expect(snapshotAt(result, -1)).toEqual(result.samples[0]);
    expect(snapshotAt(result, 0.15).timeS).toBeLessThanOrEqual(0.15);
    expect(snapshotAt(result, 0.15).timeS).toBeGreaterThan(0);
    expect(result.samples).toEqual(samplesCopy);
    expect(() => snapshotAt(result, Number.NaN)).toThrow();
    expect(() => snapshotAt(result, Number.POSITIVE_INFINITY)).toThrow();
    expect(() => snapshotAt(result, "0.5" as unknown as number)).toThrow();
  });
});

// CRC: crc-MotorCore.md | Seq: seq-motor-safe-stop.md#3.4 | R34, R36, R38
describe("MotorCalibration + uncertainty + scientific + safe + render + effect + output + event + KPI + safe-stop + reproducible", () => {
  it("returns explicit calibration provenance + conditions + uncertainty + version + safe outputs + reproducibility + no physical + no certified", () => {
    const scenario = createMotorScenario({
      name: "Calibration provenance",
      calibrationStatus: "uncalibrated",
      uncertainty: 0.2,
      safeStop: true,
      durationS: 0.1,
      dtS: 0.01,
      maxCurrentA: 0.001,
      maxTemperatureC: 1000,
    });
    const output = simulateMotor(scenario);
    const calibration = output.calibration;
    expect(calibration.status).toBe("uncalibrated");
    expect(calibration.status).toBe(output.calibrationStatus);
    expect(calibration.source).toBe("not_provided");
    expect(calibration.method).toContain("no measured calibration");
    expect(calibration.measured).toBe(false);
    expect(calibration.independent).toBe(false);
    expect(calibration.expertReview).toBe(false);
    expect(calibration.calibrationRequired).toBe(true);
    expect(calibration.validationRequired).toBe(true);
    expect(calibration.notCertified).toBe(true);
    expect(calibration.physicalValidation).toBe(false);
    expect(calibration.conditions).toEqual(output.kpis.conditions);
    expect(calibration.uncertainty).toBe(scenario.uncertainty);
    expect(calibration.version).toBe(output.version);
    expect(output.scenario.uncertainty).toBe(0.2);
    expect(output.format).toBe("verko/1");
    expect(output.projectType).toBe("motor");
    expect(output.motorType).toBe("dc");
    expect(output.physicalValidation).toBe(false);
    expect(output.kpis.quality.calibrationRequired).toBe(true);
    expect(output.kpis.quality.validationRequired).toBe(true);
    expect(output.kpis.quality.notCertified).toBe(true);
    expect(output.kpis.quality.measured).toBe(false);
    expect(output.kpis.quality.calibrationStatus).toBe("uncalibrated");
    expect(output.kpis.quality.uncertainty).toBe(0.2);
    expect(output.kpis.physicalValidation).toBe(false);
    expect(output.kpis.reproducible).toBe(true);
    expect(output.kpis.safety.noPhysicalAction).toBe(true);
    expect(output.assumptions.length).toBeGreaterThan(0);
    expect(output.limitations.join(";")).toContain("Not certified");
    expect(output.kpis.conditions).toBeDefined();
    expect(output).toEqual(simulateMotor(scenario));
  });

  it("rejects invalid calibrationStatus + uncertainty + invalid result shape safely", () => {
    const output = simulateMotor(
      createMotorScenario({ durationS: 0.1, dtS: 0.01 }),
    );
    expect(() =>
      createMotorScenario({ calibrationStatus: "real" as never }),
    ).toThrow();
    expect(() => createMotorScenario({ uncertainty: -0.1 })).toThrow();
    expect(() => createMotorScenario({ uncertainty: 1.1 })).toThrow();
    expect(() => createMotorScenario({ uncertainty: Number.NaN })).toThrow();
    expect(() => createMotorScenario({ uncertainty: Infinity })).toThrow();
    expect(() =>
      createMotorScenario({ uncertainty: "0.1" as unknown as number }),
    ).toThrow();
    expect(() => createMotorScenario({ unknown: true } as never)).toThrow();
    expect(() =>
      formatMotorReport({ ...output, calibration: null } as never),
    ).toThrow();
  });
});

// CRC: crc-MotorCore.md | R36, R38
describe("formatMotorReport calibration + uncertaintyBudget + conditions + tolerances + scientific + safe + render + effect + output + event + KPI + safe-stop + version + reproducible", () => {
  it("includes calibration + uncertaintyBudget + honesty + conditions + assumptions + limitations + version + render + effect + output + event + KPI + safe-stop + format + projectType + motorType + scenario + kpis + samples + events + safeStop + overcurrent + overheat + safeStopReason + safeStopActive + stopped + physicalValidation=false + not certified + no secrets + no invented + no physical + no dangerous + no regulated", () => {
    const output = simulateMotor(overheatOvercurrentSafeStopScenario);
    const report = formatMotorReport(output);
    const kpis = output.kpis;
    expect(report).toContain("format=verko/1");
    expect(report).toContain("projectType=motor");
    expect(report).toContain("motorType=dc");
    expect(report).toContain(`scenario=${output.scenario.name}`);
    expect(report).toContain(`version=${output.version}`);
    expect(report).toContain("calibration=");
    expect(report).toContain(JSON.stringify(output.calibration));
    expect(report).toContain("uncertaintyBudget=");
    expect(report).toContain(JSON.stringify(kpis.quality.uncertaintyBudget));
    expect(report).toContain("calibrationStatus=uncalibrated");
    expect(report).toContain(`uncertainty=${output.scenario.uncertainty}`);
    expect(report).toContain("physicalValidation=false");
    expect(report).toContain("not certified");
    expect(report).toContain("calibrationRequired=true");
    expect(report).toContain("validationRequired=true");
    expect(report).toContain("no physical action");
    expect(report).toContain("no dangerous action");
    expect(report).toContain("no regulated claim");
    expect(report).toContain("hygiene N/A");
    expect(report).toContain("render=");
    expect(report).toContain("effect=");
    expect(report).toContain("output=");
    expect(report).toContain("events=");
    expect(report).toContain("KPI=");
    expect(report).toContain("conditions=");
    expect(report).toContain("tolerances=");
    expect(report).toContain("assumptions=");
    expect(report).toContain("limitations=");
    expect(report).toContain("reproducible");
    expect(report).toContain("scientific");
    expect(report).toContain("safe-stop");
    expect(report).toContain("overcurrent");
    expect(report).toContain("overheat");
    expect(report).toContain("safeStopReason");
    expect(report).toContain("safeStopActive");
    expect(report).toContain("stopped");
    expect(report).toContain("safeStop");
    expect(report).not.toContain("secret");
  });
});

// CRC: crc-MotorCore.md | R3, R8, R9, R30, R31 | test-Motor.md
describe("regression: bounded simulation + sub-zero ambient temperature", () => {
  it("rejects sample explosion before allocating an unbounded result", () => {
    expect(() =>
      createMotorScenario({
        durationS: 3600,
        dtS: 1e-9,
        maxTemperatureC: 100,
        ambientTemperatureC: 25,
      }),
    ).toThrow(/sample|step|dtS|duration/i);
  });

  it("simulates valid negative ambient temperature without rejecting physical output", () => {
    const result = simulateMotor(
      createMotorScenario({
        ambientTemperatureC: -10,
        maxTemperatureC: 50,
        durationS: 0.1,
        dtS: 0.001,
        maxCurrentA: 1000,
      }),
    );
    expect(result.samples.at(-1)?.temperatureC).toBeLessThan(0);
    expect(
      result.samples.every((sample) => Number.isFinite(sample.temperatureC)),
    ).toBe(true);
  });
});
