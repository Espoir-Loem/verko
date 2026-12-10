# Test Design: MotorParity

**Requirements:** R37

**Source:** crc-MotorParity.md

## Test: exact tested parity + no silent divergence

**Purpose:** `R18`, `R19`, `R30`.
**Input:** two identical `MotorResult`, `tolerance`, `left`, `right`.
**Expected:** `checkMotorParity(left,right,tolerance?)` returns `[]` ; identical numeric + event + output + render + effect + safe-stop + scientific + conditions + tolerance ; `blocking`, `path`, `left`, `right`, `message`, `absoluteDiff`.
**Refs:** `crc-MotorParity.md`, `seq-motor-safe-stop.md`, `test-App.md`
**Code:** `packages/core/src/parity.test.ts`
**Alarm:** 1
**Fire alarm:** remove comparison branch, return `[]` always, hide diff, no output + render + effect + safe-stop checks ; test red.
**Inject:** packages/core/src/parity.ts:checkMotorParity

## Test: numeric tolerance + reject invalid

**Purpose:** `R18`, `R19`.
**Input:** numeric difference within + outside `tolerance`, negative + `NaN` + `Infinity` tolerance, invalid result shape.
**Expected:** within tolerance `[]`, outside `MotorParityDiff[]` + `absoluteDiff`, reject invalid `tolerance` + invalid result, no silent divergence, explicit tolerance.
**Refs:** `crc-MotorParity.md`
**Code:** `packages/core/src/parity.test.ts`
**Alarm:** 2
**Fire alarm:** treat all numbers equal, invert tolerance, accept invalid tolerance, suppress diff ; test red.
**Inject:** packages/core/src/parity.ts:checkMotorParity

## Test: event + order + timing + value + threshold + safe-stop

**Purpose:** `R10`, `R13`, `R15`, `R18`.
**Input:** `overcurrent`, `overheat`, `safe-stop`, `safeStopReason`, event order, event time, event value, event threshold, safeStopActive + stopped.
**Expected:** exact event diffs + order diffs + timing + value + threshold + `safe-stop` + `safeStopReason`, no silent divergence.
**Refs:** `crc-MotorParity.md`, `seq-motor-safe-stop.md`
**Code:** `packages/core/src/parity.test.ts`
**Alarm:** 3
**Fire alarm:** sort events, drop event, wrong `safeStopReason`, omit `safe-stop`, change time + value + threshold ; test red.
**Inject:** packages/core/src/parity.ts:checkMotorParity

## Test: render + output + effect + conditions + scientific + implementation

**Purpose:** `R18`, `R24`, `R26`, `R28`, `R29`.
**Input:** same `MotorPrototype` + `MotorImplemented`, render + output + effect + safe-stop + scientific + conditions + version + tolerances + assumptions + limitations + calibration + physicalValidation.
**Expected:** render + output + effect + numeric + event + scientific + safe-stop + tested scenario + conditions match ; `MotorView variant="prototype"` + `variant="implemented"`.
**Refs:** `crc-MotorView.md`, `crc-App.md`, `ui-motor.md`
**Code:** `apps/web/src/App.test.tsx`, `apps/web/e2e/motor.spec.ts`
**Alarm:** 4
**Fire alarm:** render different value + event + style + disabled + safe-stop + output + effect + screenshot + frame + ordering ; test red.
**Inject:** `apps/web/src/MotorView.tsx:MotorView`

## Test: calibration + `uncertaintyBudget` + conditions + tolerances + scientific + reproducible + invalid + recover

**Purpose:** `R34`, `R35`, `R36`, `R37`, `R38`.
**Input:** identical + mutated `MotorResult`, `calibration`, `uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `scenario`, `samples`, `events`, `kpis`, `safe-stop`, `render`, `effect`, `output`, `event`, `scientific`, `numeric`, `event-order`, `event-time`, `event-value`, `event-threshold`, `tolerances`, `reproducible`, `format`, `projectType`, `motorType`, `safeStopReason`, `safeStopActive`, `stopped`, `overcurrent`, `overheat`, `physicalValidation=false`, explicit `tolerance`, `MotorParityDiff[]`, `blocking`, `mismatch`.
**Expected:** `checkMotorParity(left,right,tolerance?)` returns `[]` only match. Compare `calibration`, `kpis.quality.uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `scenario`, `samples`, `events`, `kpis`, `safe-stop`, `render`, `effect`, `output`, `event`, `scientific`, `numeric`, `event-order`, `event-time`, `event-value`, `event-threshold`, `tolerances`, `reproducible`, `format`, `projectType`, `motorType`, `safeStopReason`, `safeStopActive`, `stopped`, `overcurrent`, `overheat`, `physicalValidation`. `calibration` covers `status`, `source`, `method`, `measured`, `independent`, `expertReview`, `calibrationRequired`, `validationRequired`, `notCertified`, `physicalValidation`, `conditions`, `uncertainty`, `version`. `uncertaintyBudget` covers `kind`, `relative`, `source`, `method`, `components`, `conditions`, `calibrationRequired`, `validationRequired`, `physicalValidation`, `notCertified`. Diffs `MotorParityDiff[]`, `path`, `left`, `right`, `leftValue`, `rightValue`, `absoluteDiff`, `message`, `blocking`, no silent divergence. Reject invalid `calibration`, `uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `scenario`, `samples`, `events`, `kpis`, `safe-stop`, `render`, `effect`, `output`, `event`, `scientific`, `numeric`, `event-order`, `event-time`, `event-value`, `event-threshold`, `tolerances`, `reproducible`, `format`, `projectType`, `motorType`, `physicalValidation`, invalid result shape + invalid `tolerance` + invalid recover. No claim `calibrationRequired=false`, `validationRequired=false`, `calibrationStatus="validated"`, `measured`, `independent`, `expertReview`, `notCertified=false`, `physicalValidation=true`, no real measurement + no independent + no expert + no physical + no certification + no dangerous + no regulated + no invented + no certified. `hygiene N/A`. `calibrationStatus="uncalibrated"`, `scenario.uncertainty`, `safeStop`, `overcurrent`, `overheat`, `safe-stop`, `render`, `effect`, `output`, `event`, `KPI`, `conditions`, `tolerances`, `version`, `reproducible`, `scientific`, `safe`, `quality`, `format="verko/1"`, `projectType="motor"`, `motorType="dc"`.
**Refs:** `crc-MotorParity.md`, `specs/motor-calibration-uncertainty.md`, `test-MotorKpi.md`, `test-Motor.md`
**Code:** `packages/core/src/parity.test.ts`
**Alarm:** 5
**Fire alarm:** remove `calibration`, `uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `render`, `effect`, `output`, `event`, `KPI`, `safe-stop`, `scientific`, `numeric`, `event-order`, `event-time`, `event-value`, `event-threshold`, `tolerances`, `reproducible`, `format`, `projectType`, `motorType`, `safeStopReason`, `safeStopActive`, `stopped`, `overcurrent`, `overheat`, `physicalValidation`, return `[]` always, hide diff, omit `path`, `left`, `right`, `leftValue`, `rightValue`, `absoluteDiff`, `message`, `blocking`, claim `measured`, `independent`, `expertReview`, `calibrationRequired=false`, `validationRequired=false`, `notCertified=false`, `physicalValidation=true`, `calibrationStatus="validated"`, hide diff + no silent divergence violation ; test red.
**Inject:** packages/core/src/parity.ts:checkMotorParity
@alarm-hash: 13b0ae437493a783
**Pulled:** 2026-12-10 — 2026-12-10 — rang; injection `checkMotorParity` returns `[]`; `parity.test` red; restored byte-for-byte; `calibration`, `uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `scenario`, `samples`, `events`, `kpis`, `safe-stop`, `render`, `effect`, `output`, `event`, `scientific`, `numeric`, `event-order`, `event-time`, `event-value`, `event-threshold`, `tolerances`, `reproducible`, `format`, `projectType`, `motorType`, `safeStopReason`, `safeStopActive`, `stopped`, `overcurrent`, `overheat`, `physicalValidation`, `MotorParityDiff`, `blocking`, `mismatch`, `invalid`, `recover`.
