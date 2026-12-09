import {
  MOTOR_MODEL_VERSION,
  type MotorEvent,
  type MotorKpis,
  type MotorResult,
  type MotorSnapshot,
  type SafeStopReason,
} from "./motor.js";

// CRC: crc-MotorKpi.md | Seq: seq-motor-safe-stop.md#2.9 | R20, R21, R30, R32

type MotorResultWithoutKpis = Omit<MotorResult, "kpis">;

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
  return Math.max(...samples.map((sample) => sample[key]));
}

function countEvents(events: MotorEvent[], type: MotorEvent["type"]): number {
  return events.filter((event: MotorEvent) => event.type === type).length;
}

function safeStopReason(events: MotorEvent[]): SafeStopReason | null {
  return (
    events.find((event) => event.type === "safe-stop")?.safeStopReason ?? null
  );
}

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
  const safeStopRequired = hazard && scenario.safeStop;
  const scenarioSuccess = !safeStopRequired || safeStopCount > 0;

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
      calibrationRequired: result.calibrationStatus !== "validated",
      validationRequired: result.calibrationStatus !== "validated",
      notCertified: true,
      measured: false,
      calibrationStatus: result.calibrationStatus,
      uncertainty: scenario.uncertainty,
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
    conditions: {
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
    },
  };
}

export function motorKpis(result: MotorResult): MotorKpis {
  if (typeof result !== "object" || result === null)
    throw new Error("result must be object");
  assertResultCore(result);
  return motorKpisFromPartial(result);
}
