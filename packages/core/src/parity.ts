import { assertMotorCalibration, assertMotorUncertaintyBudget } from "./kpi.js";
import type { MotorResult } from "./motor.js";

// CRC: crc-MotorParity.md | Seq: seq-motor-safe-stop.md#2.5, seq-motor-safe-stop.md#2.6, seq-motor-safe-stop.md#2.7, seq-motor-safe-stop.md#2.8, seq-motor-safe-stop.md#3.5 | R18, R19, R30, R34, R35, R36, R37, R38

export interface MotorParityDiff {
  path: string;
  left: unknown;
  right: unknown;
  leftValue: unknown;
  rightValue: unknown;
  tolerance: number;
  absoluteDiff: number | null;
  message: string;
  blocking: boolean;
}

function pushDiff(
  diffs: MotorParityDiff[],
  path: string,
  left: unknown,
  right: unknown,
  tolerance: number,
  absoluteDiff: number | null,
  message: string,
): void {
  diffs.push({
    path,
    left,
    right,
    leftValue: left,
    rightValue: right,
    tolerance,
    absoluteDiff,
    message,
    blocking: true,
  });
}

function compare(
  left: unknown,
  right: unknown,
  path: string,
  tolerance: number,
  diffs: MotorParityDiff[],
): void {
  if (typeof left === "number" && typeof right === "number") {
    if (!Number.isFinite(left) || !Number.isFinite(right)) {
      pushDiff(
        diffs,
        path,
        left,
        right,
        tolerance,
        null,
        `${path}: non-finite numeric mismatch`,
      );
      return;
    }
    const absoluteDiff = Math.abs(left - right);
    if (absoluteDiff > tolerance)
      pushDiff(
        diffs,
        path,
        left,
        right,
        tolerance,
        absoluteDiff,
        `${path}: numeric diff ${absoluteDiff} > tolerance ${tolerance}`,
      );
    return;
  }

  if (typeof left === "number" || typeof right === "number") {
    pushDiff(
      diffs,
      path,
      left,
      right,
      tolerance,
      null,
      `${path}: numeric type mismatch`,
    );
    return;
  }

  if (left === right) return;

  if (Array.isArray(left) && Array.isArray(right)) {
    if (left.length !== right.length)
      pushDiff(
        diffs,
        `${path}.length`,
        left.length,
        right.length,
        tolerance,
        null,
        `${path}: length mismatch`,
      );
    const length = Math.max(left.length, right.length);
    for (let i = 0; i < length; i++)
      compare(left[i], right[i], `${path}[${i}]`, tolerance, diffs);
    return;
  }

  if (Array.isArray(left) || Array.isArray(right)) {
    pushDiff(
      diffs,
      path,
      left,
      right,
      tolerance,
      null,
      `${path}: array type mismatch`,
    );
    return;
  }

  if (
    typeof left === "object" &&
    left !== null &&
    typeof right === "object" &&
    right !== null
  ) {
    const leftObject = left as Record<string, unknown>;
    const rightObject = right as Record<string, unknown>;
    const keys = [
      ...new Set([...Object.keys(leftObject), ...Object.keys(rightObject)]),
    ].sort();
    for (const key of keys)
      compare(
        leftObject[key],
        rightObject[key],
        path ? `${path}.${key}` : key,
        tolerance,
        diffs,
      );
    return;
  }

  pushDiff(
    diffs,
    path,
    left,
    right,
    tolerance,
    null,
    `${path}: value mismatch`,
  );
}

function assertMotorResult(
  value: unknown,
  name: string,
): asserts value is MotorResult {
  if (typeof value !== "object" || value === null)
    throw new Error(`${name} must be MotorResult object`);
  const result = value as Partial<MotorResult>;
  if (result.format !== "verko/1") throw new Error(`${name}.format invalid`);
  if (result.projectType !== "motor")
    throw new Error(`${name}.projectType invalid`);
  if (result.motorType !== "dc") throw new Error(`${name}.motorType invalid`);
  if (typeof result.version !== "string" || result.version.length === 0)
    throw new Error(`${name}.version invalid`);
  if (typeof result.scenario !== "object" || result.scenario === null)
    throw new Error(`${name}.scenario invalid`);
  if (
    typeof result.scenario.uncertainty !== "number" ||
    !Number.isFinite(result.scenario.uncertainty) ||
    result.scenario.uncertainty < 0 ||
    result.scenario.uncertainty > 1
  )
    throw new Error(`${name}.scenario.uncertainty invalid`);
  if (!Array.isArray(result.samples) || result.samples.length === 0)
    throw new Error(`${name}.samples invalid`);
  if (!Array.isArray(result.events)) throw new Error(`${name}.events invalid`);
  if (typeof result.kpis !== "object" || result.kpis === null)
    throw new Error(`${name}.kpis invalid`);
  if (typeof result.kpis.quality !== "object" || result.kpis.quality === null)
    throw new Error(`${name}.kpis.quality invalid`);
  if (
    typeof result.kpis.conditions !== "object" ||
    result.kpis.conditions === null
  )
    throw new Error(`${name}.kpis.conditions invalid`);
  assertMotorUncertaintyBudget(
    result.kpis.quality.uncertaintyBudget,
    `${name}.kpis.quality.uncertaintyBudget`,
  );
  if (!Array.isArray(result.assumptions))
    throw new Error(`${name}.assumptions invalid`);
  if (!Array.isArray(result.limitations))
    throw new Error(`${name}.limitations invalid`);
  assertMotorCalibration(result.calibration, `${name}.calibration`);
  if (
    result.calibrationStatus !== "uncalibrated" &&
    result.calibrationStatus !== "calibrated" &&
    result.calibrationStatus !== "validated"
  )
    throw new Error(`${name}.calibrationStatus invalid`);
  if (result.physicalValidation !== false)
    throw new Error(`${name}.physicalValidation must be false`);
}

// CRC: crc-MotorParity.md | Seq: seq-motor-safe-stop.md#3.5 | R37
export function checkMotorParity(
  left: MotorResult,
  right: MotorResult,
  tolerance = 1e-9,
): MotorParityDiff[] {
  if (
    typeof tolerance !== "number" ||
    !Number.isFinite(tolerance) ||
    tolerance < 0
  )
    throw new Error("tolerance must be finite non-negative number");
  assertMotorResult(left, "left");
  assertMotorResult(right, "right");
  const diffs: MotorParityDiff[] = [];
  compare(left, right, "", tolerance, diffs);
  return diffs;
}
