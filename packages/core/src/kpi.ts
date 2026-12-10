import {
  MOTOR_MODEL_VERSION,
  type MotorEvent,
  type MotorKpis,
  type MotorResult,
  type MotorSnapshot,
  type MotorUncertaintyComponent,
  type SafeStopReason,
} from "./motor.js";

// CRC: crc-MotorKpi.md | Seq: seq-motor-safe-stop.md#2.9, seq-motor-safe-stop.md#3.4 | R20, R21, R30, R32, R35, R38

type MotorResultWithoutKpis = Omit<MotorResult, "kpis">;

const CALIBRATION_STATUSES = [
  "uncalibrated",
  "calibrated",
  "validated",
] as const;
const CALIBRATION_KEYS = [
  "status",
  "source",
  "method",
  "measured",
  "independent",
  "expertReview",
  "calibrationRequired",
  "validationRequired",
  "notCertified",
  "physicalValidation",
  "conditions",
  "uncertainty",
  "version",
] as const;
const UNCERTAINTY_BUDGET_KEYS = [
  "kind",
  "relative",
  "source",
  "method",
  "components",
  "conditions",
  "calibrationRequired",
  "validationRequired",
  "physicalValidation",
  "notCertified",
] as const;
const UNCERTAINTY_COMPONENT_KEYS = [
  "name",
  "value",
  "source",
  "measured",
  "reason",
] as const;
const UNCERTAINTY_COMPONENT_NAMES = [
  "calibration",
  "measurement",
  "model",
  "numerical",
  "statistical",
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function assertNoUnknownKeys(
  value: Record<string, unknown>,
  allowedKeys: readonly string[],
  name: string,
): void {
  for (const key of Object.keys(value)) {
    if (!allowedKeys.includes(key)) throw new Error(`${name}.${key} unknown`);
  }
}

function assertFiniteRange(
  value: unknown,
  name: string,
  min = 0,
  max = 1,
): void {
  if (typeof value !== "number" || !Number.isFinite(value))
    throw new Error(`${name} must be finite number`);
  if (value < min || value > max)
    throw new Error(`${name} must be within [${min}, ${max}]`);
}

export function assertMotorCalibration(
  value: unknown,
  name = "calibration",
): void {
  if (!isRecord(value)) throw new Error(`${name} must be object`);
  assertNoUnknownKeys(value, CALIBRATION_KEYS, name);
  for (const key of CALIBRATION_KEYS) {
    if (!(key in value)) throw new Error(`${name}.${key} required`);
  }
  if (
    typeof value.status !== "string" ||
    !CALIBRATION_STATUSES.includes(value.status as never)
  )
    throw new Error(`${name}.status invalid`);
  if (typeof value.source !== "string")
    throw new Error(`${name}.source invalid`);
  if (typeof value.method !== "string" || value.method.length === 0)
    throw new Error(`${name}.method invalid`);
  if (value.measured !== false)
    throw new Error(`${name}.measured must be false`);
  if (value.independent !== false)
    throw new Error(`${name}.independent must be false`);
  if (value.expertReview !== false)
    throw new Error(`${name}.expertReview must be false`);
  if (typeof value.calibrationRequired !== "boolean")
    throw new Error(`${name}.calibrationRequired invalid`);
  if (typeof value.validationRequired !== "boolean")
    throw new Error(`${name}.validationRequired invalid`);
  if (value.notCertified !== true)
    throw new Error(`${name}.notCertified must be true`);
  if (value.physicalValidation !== false)
    throw new Error(`${name}.physicalValidation must be false`);
  if (!isRecord(value.conditions))
    throw new Error(`${name}.conditions must be object`);
  assertFiniteRange(value.uncertainty, `${name}.uncertainty`);
  if (typeof value.version !== "string" || value.version.length === 0)
    throw new Error(`${name}.version invalid`);
}

export function assertMotorUncertaintyBudget(
  value: unknown,
  name = "uncertaintyBudget",
): void {
  if (!isRecord(value)) throw new Error(`${name} must be object`);
  assertNoUnknownKeys(value, UNCERTAINTY_BUDGET_KEYS, name);
  for (const key of UNCERTAINTY_BUDGET_KEYS) {
    if (!(key in value)) throw new Error(`${name}.${key} required`);
  }
  if (value.kind !== "user_supplied_relative")
    throw new Error(`${name}.kind invalid`);
  assertFiniteRange(value.relative, `${name}.relative`);
  if (value.source !== "scenario.uncertainty")
    throw new Error(`${name}.source invalid`);
  if (typeof value.method !== "string" || value.method.length === 0)
    throw new Error(`${name}.method invalid`);
  if (!Array.isArray(value.components))
    throw new Error(`${name}.components must be array`);
  for (const [index, component] of value.components.entries()) {
    const componentName = `${name}.components[${index}]`;
    if (!isRecord(component))
      throw new Error(`${componentName} must be object`);
    assertNoUnknownKeys(component, UNCERTAINTY_COMPONENT_KEYS, componentName);
    for (const key of UNCERTAINTY_COMPONENT_KEYS) {
      if (!(key in component))
        throw new Error(`${componentName}.${key} required`);
    }
    if (
      typeof component.name !== "string" ||
      !UNCERTAINTY_COMPONENT_NAMES.includes(component.name as never)
    )
      throw new Error(`${componentName}.name invalid`);
    if (component.value !== null) {
      if (
        typeof component.value !== "number" ||
        !Number.isFinite(component.value)
      )
        throw new Error(`${componentName}.value invalid`);
    }
    if (typeof component.source !== "string")
      throw new Error(`${componentName}.source invalid`);
    if (typeof component.measured !== "boolean")
      throw new Error(`${componentName}.measured invalid`);
    if (typeof component.reason !== "string" || component.reason.length === 0)
      throw new Error(`${componentName}.reason invalid`);
    if (component.measured) {
      if (component.value === null || component.source === "not_provided")
        throw new Error(`${componentName}.measured evidence invalid`);
    }
  }
  if (!isRecord(value.conditions))
    throw new Error(`${name}.conditions must be object`);
  if (typeof value.calibrationRequired !== "boolean")
    throw new Error(`${name}.calibrationRequired invalid`);
  if (typeof value.validationRequired !== "boolean")
    throw new Error(`${name}.validationRequired invalid`);
  if (value.physicalValidation !== false)
    throw new Error(`${name}.physicalValidation must be false`);
  if (value.notCertified !== true)
    throw new Error(`${name}.notCertified must be true`);
}

function assertResultCore(result: MotorResultWithoutKpis): void {
  if (typeof result !== "object" || result === null)
    throw new Error("result must be object");
  if (result.format !== "verko/1")
    throw new Error("result.format must be verko/1");
  if (result.projectType !== "motor")
    throw new Error("result.projectType must be motor");
  if (result.motorType !== "dc") throw new Error("result.motorType must be dc");
  if (!Array.isArray(result.samples) || result.samples.length === 0)
    throw new Error("result.samples must be non-empty");
  if (!Array.isArray(result.events))
    throw new Error("result.events must be array");
  if (typeof result.scenario !== "object" || result.scenario === null)
    throw new Error("result.scenario must be object");
  assertFiniteRange(result.scenario.uncertainty, "scenario.uncertainty");
  if (
    typeof result.calibrationStatus !== "string" ||
    !CALIBRATION_STATUSES.includes(result.calibrationStatus as never)
  )
    throw new Error("result.calibrationStatus invalid");
  assertMotorCalibration(result.calibration);
  if (typeof result.version !== "string" || result.version.length === 0)
    throw new Error("result.version must be non-empty");
}

function maxOf(
  samples: MotorSnapshot[],
  key: keyof Pick<
    MotorSnapshot,
    "currentA" | "temperatureC" | "speedRpm" | "powerW" | "efficiency"
  >,
): number {
  return samples.reduce((max, sample) => Math.max(max, sample[key]), -Infinity);
}

function countEvents(events: MotorEvent[], type: MotorEvent["type"]): number {
  return events.filter((event: MotorEvent) => event.type === type).length;
}

function safeStopReason(events: MotorEvent[]): SafeStopReason | null {
  return (
    events.find((event) => event.type === "safe-stop")?.safeStopReason ?? null
  );
}

// CRC: crc-MotorKpi.md | Seq: seq-motor-safe-stop.md#3.4 | R35, R38
export function motorKpisFromPartial(
  result: MotorResultWithoutKpis,
): MotorKpis {
  assertResultCore(result);
  const { samples, events, scenario } = result;
  const overcurrentCount = countEvents(events, "overcurrent");
  const overheatCount = countEvents(events, "overheat");
  const safeStopCount = countEvents(events, "safe-stop");
  const safeStopEvent = events.find((event) => event.type === "safe-stop");
  const hazard = overcurrentCount > 0 || overheatCount > 0;
  const scenarioSuccess = !hazard || safeStopCount > 0;
  const calibrationRequired = true;
  const validationRequired = true;
  const conditions: Record<string, unknown> = {
    format: result.format,
    projectType: result.projectType,
    motorType: result.motorType,
    version: result.version || MOTOR_MODEL_VERSION,
    name: scenario.name,
    supplyVoltageV: scenario.supplyVoltageV,
    loadTorqueNm: scenario.loadTorqueNm,
    maxCurrentA: scenario.maxCurrentA,
    maxTemperatureC: scenario.maxTemperatureC,
    ambientTemperatureC: scenario.ambientTemperatureC,
    dtS: scenario.dtS,
    durationS: scenario.durationS,
    safeStop: scenario.safeStop,
    calibrationStatus: result.calibrationStatus,
    uncertainty: scenario.uncertainty,
    modelVersion: result.version,
  };
  const components: MotorUncertaintyComponent[] = [
    {
      name: "calibration",
      value: null,
      source: "not_provided",
      measured: false,
      reason: "No measured calibration data attached.",
    },
    {
      name: "measurement",
      value: null,
      source: "not_provided",
      measured: false,
      reason: "No independent measurement attached.",
    },
    {
      name: "model",
      value: null,
      source: "not_provided",
      measured: false,
      reason:
        "Model form accuracy not independently validated; scenario.uncertainty only declares overall relative uncertainty.",
    },
    {
      name: "numerical",
      value: null,
      source: "not_provided",
      measured: false,
      reason: "No separate numerical error estimate attached.",
    },
    {
      name: "statistical",
      value: null,
      source: "not_provided",
      measured: false,
      reason: "No sample distribution or statistical confidence attached.",
    },
  ];

  return {
    peakCurrentA: maxOf(samples, "currentA"),
    peakTemperatureC: maxOf(samples, "temperatureC"),
    peakSpeedRpm: maxOf(samples, "speedRpm"),
    peakPowerW: maxOf(samples, "powerW"),
    peakEfficiency: maxOf(samples, "efficiency"),
    overcurrentCount,
    overheatCount,
    safeStopCount,
    safeStopTimeS: safeStopEvent?.timeS ?? null,
    safeStopReason: safeStopReason(events),
    scenarioSuccess,
    scenarioDurationS: scenario.durationS,
    reproducible: true,
    physicalValidation: false,
    quality: {
      calibrationRequired,
      validationRequired,
      notCertified: true,
      measured: false,
      calibrationStatus: result.calibrationStatus,
      uncertainty: scenario.uncertainty,
      uncertaintyBudget: {
        kind: "user_supplied_relative",
        relative: scenario.uncertainty,
        source: "scenario.uncertainty",
        method:
          "declared scenario-level relative uncertainty; not measured calibration; not statistical confidence; no physical validation",
        components,
        conditions,
        calibrationRequired,
        validationRequired,
        physicalValidation: false,
        notCertified: true,
      },
    },
    safety: {
      noPhysicalAction: true,
      safeStop: safeStopCount > 0,
      overcurrent: overcurrentCount > 0,
      overheat: overheatCount > 0,
      safeStopReason: safeStopReason(events),
      hazard,
    },
    hygiene: {
      status: "not_applicable",
      reason:
        "motor MVP has no food, chemical, biological or cleaning hygiene claim",
    },
    measured: true,
    source: "simulation; not real measurement; no physical validation",
    unit: {
      speed: "rpm",
      current: "A",
      temperature: "°C",
      power: "W",
      angle: "deg",
      time: "s",
    },
    conditions,
  };
}

// CRC: crc-MotorKpi.md | R35, R38
export function motorKpis(result: MotorResult): MotorKpis {
  if (typeof result !== "object" || result === null)
    throw new Error("result must be object");
  assertResultCore(result);
  if (typeof result.kpis !== "object" || result.kpis === null)
    throw new Error("result.kpis must be object");
  if (typeof result.kpis.quality !== "object" || result.kpis.quality === null)
    throw new Error("result.kpis.quality must be object");
  assertMotorUncertaintyBudget(
    result.kpis.quality.uncertaintyBudget,
    "kpis.quality.uncertaintyBudget",
  );
  return motorKpisFromPartial(result);
}
