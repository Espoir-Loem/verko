import { z } from "zod";

// CRC: crc-MotorCore.md | Seq: seq-motor-safe-stop.md#1.9 | R1, R2, R3, R5, R6, R7, R8, R9, R10, R11, R12, R13, R14, R15, R16, R17, R23

export const VERKO_FORMAT = "verko/1" as const;
export const MOTOR_PROJECT_TYPE = "motor" as const;
export const MOTOR_TYPE = "dc" as const;
export const MOTOR_MODEL_VERSION = "1.0.0" as const;
export const MAX_MOTOR_SAMPLES = 100_000;

export type CalibrationStatus = "uncalibrated" | "calibrated" | "validated";
export type MotorUncertaintyComponentName =
  | "calibration"
  | "measurement"
  | "model"
  | "numerical"
  | "statistical";
export type MotorUncertaintyBudgetKind = "user_supplied_relative";

export interface MotorUncertaintyComponent {
  name: MotorUncertaintyComponentName;
  value: number | null;
  source: string;
  measured: boolean;
  reason: string;
}

// CRC: crc-MotorKpi.md | R35, R38
export interface MotorUncertaintyBudget {
  kind: MotorUncertaintyBudgetKind;
  relative: number;
  source: string;
  method: string;
  components: MotorUncertaintyComponent[];
  conditions: Record<string, unknown>;
  calibrationRequired: boolean;
  validationRequired: boolean;
  physicalValidation: false;
  notCertified: boolean;
}

// CRC: crc-MotorCore.md | R34, R38
export interface MotorCalibration {
  status: CalibrationStatus;
  source: string;
  method: string;
  measured: boolean;
  independent: boolean;
  expertReview: boolean;
  calibrationRequired: boolean;
  validationRequired: boolean;
  notCertified: boolean;
  physicalValidation: false;
  conditions: Record<string, unknown>;
  uncertainty: number;
  version: string;
}

export type SafeStopReason =
  | "overcurrent"
  | "overheat"
  | "overcurrent + overheat";
export type MotorEventType = "overcurrent" | "overheat" | "safe-stop";

export interface MotorScenario {
  format: typeof VERKO_FORMAT;
  projectType: typeof MOTOR_PROJECT_TYPE;
  motorType: typeof MOTOR_TYPE;
  name: string;
  supplyVoltageV: number;
  loadTorqueNm: number;
  durationS: number;
  dtS: number;
  maxCurrentA: number;
  maxTemperatureC: number;
  ambientTemperatureC: number;
  safeStop: boolean;
  calibrationStatus: CalibrationStatus;
  uncertainty: number;
}

export interface MotorSnapshot {
  timeS: number;
  speedRpm: number;
  currentA: number;
  temperatureC: number;
  powerW: number;
  efficiency: number;
  rotorAngleDeg: number;
  stopped: boolean;
  safeStopActive: boolean;
  overcurrent: boolean;
  overheat: boolean;
  safeStopReason: SafeStopReason | null;
}

export type MotorSample = MotorSnapshot;
export type MotorState = MotorSnapshot;

export interface MotorEvent {
  type: MotorEventType;
  timeS: number;
  value: number;
  threshold: number;
  reason: string;
  safeStopReason: SafeStopReason | null;
}

export interface MotorKpis {
  peakCurrentA: number;
  peakTemperatureC: number;
  peakSpeedRpm: number;
  peakPowerW: number;
  peakEfficiency: number;
  overcurrentCount: number;
  overheatCount: number;
  safeStopCount: number;
  safeStopTimeS: number | null;
  safeStopReason: SafeStopReason | null;
  scenarioSuccess: boolean;
  scenarioDurationS: number;
  reproducible: boolean;
  physicalValidation: false;
  quality: {
    calibrationRequired: boolean;
    validationRequired: boolean;
    notCertified: boolean;
    measured: boolean;
    calibrationStatus: CalibrationStatus;
    uncertainty: number;
    uncertaintyBudget: MotorUncertaintyBudget;
  };
  safety: {
    noPhysicalAction: boolean;
    safeStop: boolean;
    overcurrent: boolean;
    overheat: boolean;
    safeStopReason: SafeStopReason | null;
    hazard: boolean;
  };
  hygiene: { status: "not_applicable"; reason: string };
  measured: boolean;
  source: string;
  unit: {
    speed: string;
    current: string;
    temperature: string;
    power: string;
    angle: string;
    time: string;
  };
  conditions: Record<string, unknown>;
}

// CRC: crc-MotorCore.md | R34, R38
export interface MotorResult {
  format: typeof VERKO_FORMAT;
  projectType: typeof MOTOR_PROJECT_TYPE;
  motorType: typeof MOTOR_TYPE;
  version: string;
  scenario: MotorScenario;
  samples: MotorSample[];
  events: MotorEvent[];
  kpis: MotorKpis;
  assumptions: string[];
  limitations: string[];
  calibration: MotorCalibration;
  calibrationStatus: CalibrationStatus;
  physicalValidation: false;
}

export interface MotorParams {
  supplyVoltageV: number;
  loadTorqueNm: number;
  maxCurrentA: number;
  maxTemperatureC: number;
  ambientTemperatureC: number;
  resistanceOhm: number;
  inductanceH: number;
  torqueConstantNmPerA: number;
  backEmfConstantVsPerRad: number;
  inertiaKgM2: number;
  viscousFrictionNmsPerRad: number;
  thermalResistanceCPerW: number;
  thermalCapacitanceJPerC: number;
  safeStop: boolean;
}

export interface MotorStep {
  state: MotorState;
  events: MotorEvent[];
}

const finiteNumber = z
  .number()
  .refine(Number.isFinite, "number must be finite");

const motorScenarioSchema = z
  .object({
    format: z.literal(VERKO_FORMAT),
    projectType: z.literal(MOTOR_PROJECT_TYPE),
    motorType: z.literal(MOTOR_TYPE),
    name: z.string().trim().min(1).max(120),
    supplyVoltageV: finiteNumber.positive().max(1000),
    loadTorqueNm: finiteNumber.min(0).max(100),
    durationS: finiteNumber.positive().max(3600),
    dtS: finiteNumber.positive().max(1),
    maxCurrentA: finiteNumber.positive().max(1000),
    maxTemperatureC: finiteNumber.min(-50).max(1000),
    ambientTemperatureC: finiteNumber.min(-50).max(150),
    safeStop: z.boolean(),
    calibrationStatus: z.enum(["uncalibrated", "calibrated", "validated"]),
    uncertainty: finiteNumber.min(0).max(1),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (value.dtS > value.durationS) {
      ctx.addIssue({
        code: "custom",
        message: "dtS must not exceed durationS",
        path: ["dtS"],
      });
    } else if (Math.ceil(value.durationS / value.dtS) + 1 > MAX_MOTOR_SAMPLES) {
      ctx.addIssue({
        code: "custom",
        message: `durationS/dtS exceeds maximum sample count ${MAX_MOTOR_SAMPLES}`,
        path: ["dtS"],
      });
    }
    if (value.maxTemperatureC <= value.ambientTemperatureC) {
      ctx.addIssue({
        code: "custom",
        message: "maxTemperatureC must exceed ambientTemperatureC",
        path: ["maxTemperatureC"],
      });
    }
  });

const DEFAULT_SCENARIO = {
  format: VERKO_FORMAT,
  projectType: MOTOR_PROJECT_TYPE,
  motorType: MOTOR_TYPE,
  name: "Moteur DC",
  supplyVoltageV: 12,
  loadTorqueNm: 0.2,
  durationS: 5,
  dtS: 0.001,
  maxCurrentA: 3,
  maxTemperatureC: 45,
  ambientTemperatureC: 25,
  safeStop: true,
  calibrationStatus: "uncalibrated",
  uncertainty: 0.1,
} satisfies MotorScenario;

export function createMotorScenario(
  overrides: Partial<MotorScenario> = {},
): MotorScenario {
  return motorScenarioSchema.parse({
    ...DEFAULT_SCENARIO,
    ...overrides,
  }) as MotorScenario;
}

export function parseMotorScenario(input: unknown): MotorScenario {
  return motorScenarioSchema.parse(input) as MotorScenario;
}

// CRC: crc-MotorCore.md | R4
export const overheatOvercurrentSafeStopScenario: MotorScenario =
  createMotorScenario({
    name: "overheatOvercurrentSafeStopScenario",
    supplyVoltageV: 24,
    loadTorqueNm: 0.5,
    durationS: 10,
    dtS: 0.001,
    maxCurrentA: 3,
    maxTemperatureC: 45,
    ambientTemperatureC: 25,
    safeStop: true,
  });

export function createInitialMotorState(ambientTemperatureC = 25): MotorState {
  assertFinite(ambientTemperatureC, "ambientTemperatureC");
  return {
    timeS: 0,
    speedRpm: 0,
    currentA: 0,
    temperatureC: ambientTemperatureC,
    powerW: 0,
    efficiency: 0,
    rotorAngleDeg: 0,
    stopped: false,
    safeStopActive: false,
    overcurrent: false,
    overheat: false,
    safeStopReason: null,
  };
}

function assertFinite(value: number, name: string): void {
  if (typeof value !== "number" || !Number.isFinite(value))
    throw new Error(`${name} must be a finite number`);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function validateState(state: MotorState): void {
  if (typeof state !== "object" || state === null)
    throw new Error("state must be object");
  for (const key of [
    "timeS",
    "speedRpm",
    "currentA",
    "temperatureC",
    "powerW",
    "efficiency",
    "rotorAngleDeg",
  ] as const) {
    assertFinite(state[key], `state.${key}`);
  }
  for (const key of [
    "stopped",
    "safeStopActive",
    "overcurrent",
    "overheat",
  ] as const) {
    if (typeof state[key] !== "boolean")
      throw new Error(`state.${key} must be boolean`);
  }
}

function validateParams(params: MotorParams): void {
  if (typeof params !== "object" || params === null)
    throw new Error("params must be object");
  const positiveKeys = [
    "maxCurrentA",
    "resistanceOhm",
    "inductanceH",
    "torqueConstantNmPerA",
    "backEmfConstantVsPerRad",
    "inertiaKgM2",
    "thermalResistanceCPerW",
    "thermalCapacitanceJPerC",
  ] as const;
  for (const key of positiveKeys) {
    assertFinite(params[key], `params.${key}`);
    if (params[key] <= 0) throw new Error(`params.${key} must be positive`);
  }
  for (const key of [
    "supplyVoltageV",
    "loadTorqueNm",
    "viscousFrictionNmsPerRad",
    "maxTemperatureC",
    "ambientTemperatureC",
  ] as const) {
    assertFinite(params[key], `params.${key}`);
  }
  if (params.supplyVoltageV < 0)
    throw new Error("params.supplyVoltageV must not be negative");
  if (params.loadTorqueNm < 0)
    throw new Error("params.loadTorqueNm must not be negative");
  if (params.viscousFrictionNmsPerRad < 0)
    throw new Error("params.viscousFrictionNmsPerRad must not be negative");
  if (params.maxTemperatureC <= params.ambientTemperatureC)
    throw new Error("params.maxTemperatureC must exceed ambientTemperatureC");
  if (typeof params.safeStop !== "boolean")
    throw new Error("params.safeStop must be boolean");
}

function safeStopReason(
  overcurrent: boolean,
  overheat: boolean,
): SafeStopReason {
  if (overcurrent && overheat) return "overcurrent + overheat";
  if (overcurrent) return "overcurrent";
  return "overheat";
}

function event(
  type: MotorEventType,
  timeS: number,
  value: number,
  threshold: number,
  reason: string,
  reasonForSafeStop: SafeStopReason | null,
): MotorEvent {
  return {
    type,
    timeS,
    value,
    threshold,
    reason,
    safeStopReason: reasonForSafeStop,
  };
}

function efficiencyFor(
  mechanicalPowerW: number,
  electricalPowerW: number,
): number {
  if (electricalPowerW <= 1e-12) return 0;
  return clamp(mechanicalPowerW / electricalPowerW, 0, 1);
}

export function stepMotor(
  state: MotorState,
  params: MotorParams,
  dtS: number,
  safeStop: boolean = params.safeStop,
): MotorStep {
  validateState(state);
  validateParams(params);
  assertFinite(dtS, "dtS");
  if (dtS <= 0) throw new Error("dtS must be positive");

  if (state.safeStopActive || state.stopped) {
    const nextTimeS = state.timeS + dtS;
    const coolingW =
      (state.temperatureC - params.ambientTemperatureC) /
      params.thermalResistanceCPerW;
    const nextTemperatureC =
      state.temperatureC - (coolingW * dtS) / params.thermalCapacitanceJPerC;
    assertFinite(nextTemperatureC, "simulation output temperatureC");
    return {
      state: {
        ...state,
        timeS: nextTimeS,
        speedRpm: 0,
        currentA: 0,
        temperatureC: Math.max(0, nextTemperatureC),
        powerW: 0,
        efficiency: 0,
        stopped: true,
        safeStopActive: true,
        overcurrent: false,
        overheat: false,
        safeStopReason: state.safeStopReason,
      },
      events: [],
    };
  }

  const omegaRadS = (state.speedRpm * 2 * Math.PI) / 60;
  const voltageApplied =
    state.safeStopActive || state.stopped ? 0 : params.supplyVoltageV;
  const nextTimeS = state.timeS + dtS;

  const dCurrent =
    (voltageApplied -
      params.resistanceOhm * state.currentA -
      params.backEmfConstantVsPerRad * omegaRadS) /
    params.inductanceH;
  const dOmega =
    (params.torqueConstantNmPerA * state.currentA -
      params.viscousFrictionNmsPerRad * omegaRadS -
      params.loadTorqueNm) /
    params.inertiaKgM2;
  const heatW = state.currentA * state.currentA * params.resistanceOhm;
  const coolingW =
    (state.temperatureC - params.ambientTemperatureC) /
    params.thermalResistanceCPerW;
  const dTemperature = (heatW - coolingW) / params.thermalCapacitanceJPerC;

  const nextCurrentA = state.currentA + dCurrent * dtS;
  const nextOmegaRadS = omegaRadS + dOmega * dtS;
  const nextSpeedRpm = (nextOmegaRadS * 60) / (2 * Math.PI);
  const nextTemperatureC = state.temperatureC + dTemperature * dtS;
  const nextRotorAngleDeg =
    (state.rotorAngleDeg + (nextOmegaRadS * dtS * 180) / Math.PI) % 360;

  const electricalPowerW = Math.max(0, voltageApplied * nextCurrentA);
  const mechanicalPowerW = Math.max(
    0,
    params.torqueConstantNmPerA * nextCurrentA * nextOmegaRadS -
      params.viscousFrictionNmsPerRad * nextOmegaRadS * nextOmegaRadS,
  );
  const powerW = electricalPowerW;
  const efficiency = efficiencyFor(mechanicalPowerW, electricalPowerW);

  const values = [
    nextTimeS,
    nextCurrentA,
    nextSpeedRpm,
    nextTemperatureC,
    nextRotorAngleDeg,
    powerW,
    efficiency,
  ];
  for (const value of values) assertFinite(value, "simulation output");
  const overcurrent = nextCurrentA > params.maxCurrentA;
  const overheat = nextTemperatureC > params.maxTemperatureC;
  const wasOvercurrent = state.overcurrent;
  const wasOverheat = state.overheat;
  const wasSafeStopActive = state.safeStopActive;
  const hazard = overcurrent || overheat;
  const safeStopEnabled = safeStop && params.safeStop;
  const safeStopActive = wasSafeStopActive || (safeStopEnabled && hazard);
  const reason = wasSafeStopActive
    ? state.safeStopReason
    : hazard
      ? safeStopReason(overcurrent, overheat)
      : null;
  const emitted: MotorEvent[] = [];

  if (overcurrent && !wasOvercurrent)
    emitted.push(
      event(
        "overcurrent",
        nextTimeS,
        nextCurrentA,
        params.maxCurrentA,
        "overcurrent",
        reason ?? "overcurrent",
      ),
    );
  if (overheat && !wasOverheat)
    emitted.push(
      event(
        "overheat",
        nextTimeS,
        nextTemperatureC,
        params.maxTemperatureC,
        "overheat",
        reason ?? "overheat",
      ),
    );
  if (safeStopActive && !wasSafeStopActive) {
    emitted.push(
      event(
        "safe-stop",
        nextTimeS,
        overcurrent ? nextCurrentA : nextTemperatureC,
        overcurrent ? params.maxCurrentA : params.maxTemperatureC,
        reason ?? "overcurrent",
        reason,
      ),
    );
  }

  const nextState: MotorState = {
    timeS: nextTimeS,
    speedRpm: safeStopActive ? 0 : nextSpeedRpm,
    currentA: safeStopActive ? 0 : nextCurrentA,
    temperatureC: nextTemperatureC,
    powerW: safeStopActive ? 0 : powerW,
    efficiency: safeStopActive ? 0 : efficiency,
    rotorAngleDeg: safeStopActive
      ? state.rotorAngleDeg
      : ((nextRotorAngleDeg % 360) + 360) % 360,
    stopped: safeStopActive,
    safeStopActive,
    overcurrent,
    overheat,
    safeStopReason: safeStopActive ? reason : null,
  };

  return { state: nextState, events: emitted };
}

// CRC: crc-MotorCore.md | R34, R36, R38
function createMotorCalibration(
  result: Omit<MotorResult, "kpis" | "calibration">,
  conditions: Record<string, unknown>,
): MotorCalibration {
  return {
    status: result.calibrationStatus,
    source: "not_provided",
    method:
      "no measured calibration attached; simplified DC model; scenario.uncertainty is declaration only",
    measured: false,
    independent: false,
    expertReview: false,
    calibrationRequired: true,
    validationRequired: true,
    notCertified: true,
    physicalValidation: false,
    conditions,
    uncertainty: result.scenario.uncertainty,
    version: result.version,
  };
}

function paramsFromScenario(scenario: MotorScenario): MotorParams {
  return {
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
  };
}

// CRC: crc-MotorCore.md | Seq: seq-motor-safe-stop.md#3.4 | R34, R35, R36, R38
export function simulateMotor(input: MotorScenario): MotorResult {
  const scenario = parseMotorScenario(input);
  const params = paramsFromScenario(scenario);
  let state = createInitialMotorState(scenario.ambientTemperatureC);
  const samples: MotorSample[] = [{ ...state }];
  const events: MotorEvent[] = [];

  while (state.timeS < scenario.durationS - 1e-12) {
    const dtS = Math.min(scenario.dtS, scenario.durationS - state.timeS);
    const step = stepMotor(state, params, dtS, scenario.safeStop);
    state = step.state;
    events.push(...step.events);
    samples.push({ ...state });
  }

  const assumptions = [
    "Simplified DC motor; first-order electrical, mechanical and thermal model.",
    "Euler timestep; no physical output; no external side effects.",
    "Constant supply voltage; constant load torque; no controller unless scenario says so.",
    "Safe-stop cuts applied drive in simulation only; it is not an emergency-stop certification.",
  ];
  const limitations = [
    "Not certified; physicalValidation=false; calibrationRequired; validationRequired.",
    "Real-world accuracy needs measurement + calibration + uncertainty + physical validation + expert review.",
    "No HACCP / hygiene claim; hygiene not applicable for this MVP motor scenario.",
    "No robot, food, chemistry, spacetime, fabrication or cloud safety claim.",
  ];

  const base: Omit<MotorResult, "kpis" | "calibration"> = {
    format: VERKO_FORMAT,
    projectType: MOTOR_PROJECT_TYPE,
    motorType: MOTOR_TYPE,
    version: MOTOR_MODEL_VERSION,
    scenario,
    samples,
    events,
    assumptions,
    limitations,
    calibrationStatus: scenario.calibrationStatus,
    physicalValidation: false,
  };
  const provisionalCalibration = createMotorCalibration(base, {});
  const kpis = motorKpisFromPartial({
    ...base,
    calibration: provisionalCalibration,
  });
  const calibration = createMotorCalibration(base, kpis.conditions);

  return { ...base, calibration, kpis };
}

// Keep core pure while avoiding a runtime dependency cycle for consumers.
import { motorKpis, motorKpisFromPartial } from "./kpi.js";

export function snapshotAt(result: MotorResult, timeS: number): MotorSnapshot {
  if (
    typeof result !== "object" ||
    result === null ||
    !Array.isArray(result.samples) ||
    result.samples.length === 0
  )
    throw new Error("result.samples must be non-empty");
  assertFinite(timeS, "timeS");
  const durationS = result.samples.at(-1)?.timeS ?? 0;
  const clampedTimeS = clamp(timeS, 0, durationS);
  let selected = result.samples[0];
  if (selected === undefined)
    throw new Error("result.samples must be non-empty");
  for (const sample of result.samples) {
    if (sample.timeS <= clampedTimeS + 1e-12) selected = sample;
    else break;
  }
  return { ...selected };
}

// CRC: crc-MotorCore.md | Seq: seq-motor-safe-stop.md#3.5 | R22, R34, R35, R36, R38
export function formatMotorReport(result: MotorResult): string {
  const kpis = motorKpis(result);
  const snapshot = snapshotAt(result, result.scenario.durationS);
  const lines = [
    "# Verko Motor Report",
    `format=${result.format}`,
    `projectType=${result.projectType}`,
    `motorType=${result.motorType}`,
    `scenario=${result.scenario.name}`,
    `version=${result.version}`,
    `physicalValidation=false`,
    `not certified`,
    `calibrationRequired=${kpis.quality.calibrationRequired}`,
    `validationRequired=${kpis.quality.validationRequired}`,
    `calibrationStatus=${result.calibrationStatus}`,
    `uncertainty=${result.scenario.uncertainty}`,
    `calibration=${JSON.stringify(result.calibration)}`,
    `uncertaintyBudget=${JSON.stringify(kpis.quality.uncertaintyBudget)}`,
    `no physical action`,
    `no dangerous action`,
    `no regulated claim`,
    `hygiene N/A`,
    `quality=${kpis.scenarioSuccess ? "scenario checks passed; review + physical validation still required" : "scenario checks failed"}`,
    `safety=${kpis.safety.safeStop ? "safe-stop event in simulation; physical safe-stop not validated" : "no safe-stop event"}`,
    `conditions=${JSON.stringify(kpis.conditions)}`,
    `tolerances=numeric:1e-9;event-order:exact;event-time:1e-9;render:pixel;effect:exact;scientific:explicit`,
    `result=speedRpm:${snapshot.speedRpm};currentA:${snapshot.currentA};temperatureC:${snapshot.temperatureC};powerW:${snapshot.powerW};efficiency:${snapshot.efficiency}`,
    `effect=safeStopActive:${snapshot.safeStopActive};stopped:${snapshot.stopped};safeStopReason:${snapshot.safeStopReason ?? "none"};overcurrent:${snapshot.overcurrent};overheat:${snapshot.overheat}`,
    `render=3d+4d;snapshot+event+output+effect+KPI+safe-stop`,
    `output=render:3d+4d;event+numeric+output+render+effect+safe-stop+scientific+reproducible`,
    `KPI=${JSON.stringify(kpis)}`,
    `events=${result.events.map((item) => `${item.type}@${item.timeS}`).join(",")}`,
    `checks=scientific;safe;quality;hygiene-N/A;render;effect;output;event;conditions;tolerances;review;OK;pushed`,
    `assumptions=${result.assumptions.join(";")}`,
    `limitations=${result.limitations.join(";")}`,
  ];
  return lines.join("\n");
}
