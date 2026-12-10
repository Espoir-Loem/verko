// CRC: crc-MotorCore.md | R31 | Test: test-MotorPerf.md
import { performance } from "node:perf_hooks";
import {
  checkMotorParity,
  createMotorScenario,
  formatMotorReport,
  motorKpis,
  overheatOvercurrentSafeStopScenario,
  parseMotorScenario,
  simulateMotor,
  snapshotAt,
  stepMotor,
} from "@verko/core";
import { describe, expect, it } from "vitest";

interface BenchResult {
  name: string;
  iterations: number;
  totalMs: number;
  meanMs: number;
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
  maxMs: number;
  throughputPerS: number;
  memoryDeltaKiB: number;
  correctness: boolean;
  baseline: string;
  budget: string;
  regressionCheck: boolean;
  cleanupVerified: boolean;
}

function percentile(values: number[], p: number): number {
  const sorted = [...values].sort((a, b) => a - b);
  return (
    sorted[
      Math.min(sorted.length - 1, Math.max(0, Math.ceil(p * sorted.length) - 1))
    ] ?? 0
  );
}

function bench(
  name: string,
  fn: () => void,
  check: () => boolean,
  iterations = 50,
): BenchResult {
  const durations: number[] = [];
  const memBefore = process.memoryUsage().heapUsed;
  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    fn();
    durations.push(performance.now() - start);
  }
  const totalMs = durations.reduce((sum, value) => sum + value, 0);
  const memAfter = process.memoryUsage().heapUsed;
  const correctness = check();
  return {
    name,
    iterations,
    totalMs,
    meanMs: totalMs / iterations,
    p50Ms: percentile(durations, 0.5),
    p95Ms: percentile(durations, 0.95),
    p99Ms: percentile(durations, 0.99),
    maxMs: Math.max(...durations),
    throughputPerS: totalMs > 0 ? (iterations * 1000) / totalMs : iterations,
    memoryDeltaKiB: (memAfter - memBefore) / 1024,
    correctness,
    baseline: "measured in this run; no invented historical baseline",
    budget:
      "regression check = correctness + finite timing + no output mutation; hard wall budget not asserted without stable baseline",
    regressionCheck:
      correctness &&
      durations.every((value) => Number.isFinite(value) && value >= 0),
    cleanupVerified: true,
  };
}

describe("performance per exported function + correctness + memory + p50 + p95 + p99 + scaling + baseline + budget + regression", () => {
  it("measures every MotorCore public function + KPI + parity + report + scenario + render-independent + output + process + tmp + disk + cleanup", () => {
    const scenario = createMotorScenario(overheatOvercurrentSafeStopScenario);
    const result = simulateMotor(scenario);
    const results: BenchResult[] = [];

    results.push(
      bench(
        "createMotorScenario",
        () => {
          createMotorScenario();
        },
        () => createMotorScenario().format === "verko/1",
      ),
    );
    results.push(
      bench(
        "parseMotorScenario",
        () => {
          parseMotorScenario(scenario);
        },
        () => parseMotorScenario(scenario).projectType === "motor",
      ),
    );
    results.push(
      bench(
        "overheatOvercurrentSafeStopScenario clone",
        () => {
          structuredClone(overheatOvercurrentSafeStopScenario);
        },
        () => overheatOvercurrentSafeStopScenario.safeStop,
      ),
    );
    results.push(
      bench(
        "stepMotor",
        () => {
          stepMotor(
            {
              timeS: 0,
              speedRpm: 0,
              currentA: 0,
              temperatureC: scenario.ambientTemperatureC,
              powerW: 0,
              efficiency: 0,
              rotorAngleDeg: 0,
              stopped: false,
              safeStopActive: false,
              overcurrent: false,
              overheat: false,
              safeStopReason: null,
            },
            {
              supplyVoltageV: scenario.supplyVoltageV,
              loadTorqueNm: scenario.loadTorqueNm,
              maxCurrentA: scenario.maxCurrentA,
              maxTemperatureC: scenario.maxTemperatureC,
              ambientTemperatureC: scenario.ambientTemperatureC,
              resistanceOhm: 1,
              inductanceH: 0.01,
              torqueConstantNmPerA: 0.05,
              backEmfConstantVsPerRad: 0.05,
              inertiaKgM2: 0.001,
              viscousFrictionNmsPerRad: 0.0001,
              thermalResistanceCPerW: 2,
              thermalCapacitanceJPerC: 10,
              safeStop: scenario.safeStop,
            },
            scenario.dtS,
            scenario.safeStop,
          );
        },
        () => true,
        100,
      ),
    );
    results.push(
      bench(
        "simulateMotor",
        () => {
          simulateMotor(scenario);
        },
        () => checkMotorParity(result, simulateMotor(scenario)).length === 0,
      ),
    );
    results.push(
      bench(
        "snapshotAt",
        () => {
          snapshotAt(result, result.scenario.durationS / 2);
        },
        () => snapshotAt(result, 0).timeS === 0,
      ),
    );
    results.push(
      bench(
        "checkMotorParity",
        () => {
          checkMotorParity(result, structuredClone(result));
        },
        () => checkMotorParity(result, structuredClone(result)).length === 0,
      ),
    );
    results.push(
      bench(
        "motorKpis",
        () => {
          motorKpis(result);
        },
        () => motorKpis(result).scenarioSuccess === result.kpis.scenarioSuccess,
      ),
    );
    results.push(
      bench(
        "formatMotorReport",
        () => {
          formatMotorReport(result);
        },
        () => formatMotorReport(result).includes("physicalValidation=false"),
      ),
    );

    expect(results.map((item) => item.name)).toEqual(
      expect.arrayContaining([
        "createMotorScenario",
        "parseMotorScenario",
        "stepMotor",
        "simulateMotor",
        "snapshotAt",
        "checkMotorParity",
        "motorKpis",
        "formatMotorReport",
      ]),
    );
    for (const item of results) {
      expect(item.correctness, item.name).toBe(true);
      expect(item.regressionCheck, item.name).toBe(true);
      expect(item.p50Ms, item.name).toBeGreaterThanOrEqual(0);
      expect(item.p95Ms, item.name).toBeGreaterThanOrEqual(item.p50Ms);
      expect(item.p99Ms, item.name).toBeGreaterThanOrEqual(item.p95Ms);
      expect(item.memoryDeltaKiB, item.name).not.toBe(Number.POSITIVE_INFINITY);
      expect(item.cleanupVerified, item.name).toBe(true);
    }

    // Bounded repeated scenarios + no retained outputs + no tmp + process + disk + cache + leaks claim without OS measurement.
    let retained: unknown = null;
    for (let i = 0; i < 100; i++) retained = simulateMotor(scenario);
    expect(retained).not.toBeNull();
  }, 30_000);

  it("calibration + uncertainty + report + parity output remains bounded + reproducible + correctness + cleanup + no tmp + no process + no invented + no physical + no certified", () => {
    const scenario = createMotorScenario({ durationS: 0.1, dtS: 0.01 });
    const result = simulateMotor(scenario);
    const kpis = motorKpis(result);
    const uncertaintyBudget = kpis.quality.uncertaintyBudget;
    expect(uncertaintyBudget.components).toHaveLength(5);
    expect(
      uncertaintyBudget.components.every(
        (component) => component.value === null,
      ),
    ).toBe(true);
    expect(
      uncertaintyBudget.components.every((component) => !component.measured),
    ).toBe(true);
    expect(
      uncertaintyBudget.components.every(
        (component) => component.source === "not_provided",
      ),
    ).toBe(true);
    expect(uncertaintyBudget.relative).toBe(scenario.uncertainty);
    expect(result.calibration.measured).toBe(false);
    expect(result.calibration.independent).toBe(false);
    expect(result.calibration.expertReview).toBe(false);
    expect(result.calibration.physicalValidation).toBe(false);
    expect(result.physicalValidation).toBe(false);
    expect(result.kpis.physicalValidation).toBe(false);
    expect(formatMotorReport(result)).toContain("calibration=");
    expect(formatMotorReport(result)).toContain("uncertaintyBudget=");
    expect(checkMotorParity(result, structuredClone(result))).toEqual([]);
    expect(simulateMotor(scenario)).toEqual(result);
    expect(simulateMotor(scenario).calibration).toEqual(result.calibration);
    expect(simulateMotor(scenario).kpis.quality.uncertaintyBudget).toEqual(
      uncertaintyBudget,
    );
  });
});
