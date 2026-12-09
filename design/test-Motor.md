# Test Design: MotorCore

**Source:** crc-MotorCore.md

## Test: scenario validation + safe defaults + invalid rejection

**Purpose:** `R1`, `R2`, `R3`, `R4`.
**Input:** valid `verko/1` `motor`, `dc`, params, unknown, invalid type, invalid unit, invalid bound, non-finite, invalid duration, invalid timestep, invalid temperature, invalid current, invalid voltage, invalid load.
**Expected:** `createMotorScenario` safe defaults + overrides ; `parseMotorScenario` accepts valid + rejects invalid ; no physical + no claim.
**Refs:** `crc-MotorCore.md`, `specs/mvp-motor-safe-stop.md`
**Code:** `packages/core/src/motor.test.ts`
**Fire alarm:** remove `format` validation + non-finite checks + bound checks ; invalid accepted + test red.
**Inject:** `packages/core/src/motor.ts:parseMotorScenario`

## Test: simplified DC model + reproducibility + limits

**Purpose:** `R5`, `R6`, `R7`, `R8`, `R9`, `R29`, `R30`.
**Input:** `overheatOvercurrentSafeStopScenario` + same params + `dtS`.
**Expected:** finite outputs + output fields + event fields + assumptions + limitations + `physicalValidation=false` + `calibrationStatus` + `uncertainty` + reproducible + version + ordered samples.
**Refs:** `crc-MotorCore.md`, `seq-motor-safe-stop.md`
**Code:** `packages/core/src/motor.test.ts`
**Fire alarm:** inject `NaN`, skip finite guard, shuffle output order, omit `physicalValidation`, or alter `version`; test red.
**Inject:** `packages/core/src/motor.ts:simulateMotor`

## Test: `stepMotor`

**Purpose:** `R7`, `R8`, `R10`, `R14`, `R15`.
**Input:** valid `MotorState`, `MotorParams`, `dtS`, safeStop.
**Expected:** advances `timeS`, `speedRpm`, `currentA`, `temperatureC`, `powerW`, `efficiency`, `rotorAngleDeg`, `stopped`, `safeStopActive`, `overcurrent`, `overheat`, `safeStopReason`, emitted events ; reject invalid dt ; no repeated safe-stop ; no physical.
**Refs:** `crc-MotorCore.md`
**Code:** `packages/core/src/motor.test.ts`
**Fire alarm:** disable threshold checks, emit `safe-stop` repeatedly, mutate input state, omit event ; test red.
**Inject:** `packages/core/src/motor.ts:stepMotor`

## Test: `overcurrent`

**Purpose:** `R10`, `R11`.
**Input:** current just below + just above `maxCurrentA`.
**Expected:** `overcurrent=true`, `overcurrent` event `value=currentA`, `threshold=maxCurrentA`, ordered `overcurrent` before `safe-stop` ; no event below.
**Refs:** `crc-MotorCore.md`, `seq-motor-safe-stop.md`
**Code:** `packages/core/src/motor.test.ts`
**Fire alarm:** invert `>` to `>=`, remove `overcurrent`, wrong threshold ; test red.
**Inject:** `packages/core/src/motor.ts:stepMotor`

## Test: `overheat`

**Purpose:** `R10`, `R12`.
**Input:** temperature just below + just above `maxTemperatureC`.
**Expected:** `overheat=true`, `overheat` event `value=temperatureC`, `threshold=maxTemperatureC`, ordered `overheat` before `safe-stop` ; no event below.
**Refs:** `crc-MotorCore.md`, `seq-motor-safe-stop.md`
**Code:** `packages/core/src/motor.test.ts`
**Fire alarm:** remove `overheat`, wrong value + threshold, order `safe-stop` first ; test red.
**Inject:** `packages/core/src/motor.ts:stepMotor`

## Test: `safe-stop`

**Purpose:** `R13`, `R14`, `R15`.
**Input:** `safeStop=true`, `overcurrent`, `overheat`, `safeStop=false`, already stopped.
**Expected:** `safe-stop` event once + after trigger + `safeStopReason`, `safeStopActive=true`, `stopped=true`, `safeStop` ; no `safe-stop` if safeStop=false ; no real physical + no dangerous + no regulated.
**Refs:** `crc-MotorCore.md`, `seq-motor-safe-stop.md`
**Code:** `packages/core/src/motor.test.ts`
**Fire alarm:** remove safe-stop, keep drive active, emit repeated safe-stop, claim physical validation ; test red.
**Inject:** `packages/core/src/motor.ts:stepMotor`

## Test: `snapshotAt` + replay + 4D

**Purpose:** `R16`, `R17`.
**Input:** result + `timeS` `0`, mid, `duration`, before start, after end, invalid + `NaN`.
**Expected:** nearest sample at or before `timeS`, clamp `[0,durationS]`, initial + final, `snapshotAt` + `snapshotAt(result,timeS)`, replay + timeline + snapshot + event + space + time + output + effect + safe-stop ; reject invalid `timeS`.
**Refs:** `crc-MotorCore.md`, `seq-motor-safe-stop.md`, `ui-motor.md`
**Code:** `packages/core/src/motor.test.ts`
**Fire alarm:** return next sample instead of at-or-before, no clamp, no invalid check, mutate result ; test red.
**Inject:** `packages/core/src/motor.ts:snapshotAt`

## Test: `motorKpis`

**Purpose:** `R20`, `R32`.
**Input:** `overheatOvercurrentSafeStopScenario` result + no events + invalid.
**Expected:** `peakCurrentA`, `peakTemperatureC`, `peakSpeedRpm`, `peakPowerW`, `peakEfficiency`, `overcurrentCount`, `overheatCount`, `safeStopCount`, `safeStopTimeS`, `scenarioSuccess`, `scenarioDurationS`, `reproducible`, `physicalValidation=false`, `quality`, `safety`, no invented KPI.
**Refs:** `crc-MotorKpi.md`
**Code:** `packages/core/src/kpi.test.ts`
**Fire alarm:** inflate peaks, count events wrong, `scenarioSuccess=true` without safe-stop, `physicalValidation=true`, invent KPI ; test red.
**Inject:** `packages/core/src/kpi.ts:motorKpis`

## Test: `formatMotorReport`

**Purpose:** `R22`, `R29`.
**Input:** result + events + KPI + conditions + assumptions + limitations.
**Expected:** reproducible French + English-safe report + scenario + outputs + events + KPI + checks + safe + `physicalValidation=false` + calibration + validation + version + tolerance + `format`, `projectType`, `render`, `effect`, `result`, `conditions`, `assumptions`, `limitations`, no secrets.
**Refs:** `crc-MotorCore.md`
**Code:** `packages/core/src/motor.test.ts`
**Fire alarm:** omit fields, claim `not certified` removed, leak secret, alter reproducibility ; test red.
**Inject:** `packages/core/src/motor.ts:formatMotorReport`
