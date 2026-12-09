# Test Design: MotorParity

**Source:** crc-MotorParity.md

## Test: exact tested parity + no silent divergence

**Purpose:** `R18`, `R19`, `R30`.
**Input:** two identical `MotorResult`, `tolerance`, `left`, `right`.
**Expected:** `checkMotorParity(left,right,tolerance?)` returns `[]` ; identical numeric + event + output + render + effect + safe-stop + scientific + conditions + tolerance ; `blocking`, `path`, `left`, `right`, `message`, `absoluteDiff`.
**Refs:** `crc-MotorParity.md`, `seq-motor-safe-stop.md`, `test-App.md`
**Code:** `packages/core/src/parity.test.ts`
**Fire alarm:** remove comparison branch, return `[]` always, hide diff, no output + render + effect + safe-stop checks ; test red.
**Inject:** `packages/core/src/parity.ts:checkMotorParity`

## Test: numeric tolerance + reject invalid

**Purpose:** `R18`, `R19`.
**Input:** numeric difference within + outside `tolerance`, negative + `NaN` + `Infinity` tolerance, invalid result shape.
**Expected:** within tolerance `[]`, outside `MotorParityDiff[]` + `absoluteDiff`, reject invalid `tolerance` + invalid result, no silent divergence, explicit tolerance.
**Refs:** `crc-MotorParity.md`
**Code:** `packages/core/src/parity.test.ts`
**Fire alarm:** treat all numbers equal, invert tolerance, accept invalid tolerance, suppress diff ; test red.
**Inject:** `packages/core/src/parity.ts:checkMotorParity`

## Test: event + order + timing + value + threshold + safe-stop

**Purpose:** `R10`, `R13`, `R15`, `R18`.
**Input:** `overcurrent`, `overheat`, `safe-stop`, `safeStopReason`, event order, event time, event value, event threshold, safeStopActive + stopped.
**Expected:** exact event diffs + order diffs + timing + value + threshold + `safe-stop` + `safeStopReason`, no silent divergence.
**Refs:** `crc-MotorParity.md`, `seq-motor-safe-stop.md`
**Code:** `packages/core/src/parity.test.ts`
**Fire alarm:** sort events, drop event, wrong `safeStopReason`, omit `safe-stop`, change time + value + threshold ; test red.
**Inject:** `packages/core/src/parity.ts:checkMotorParity`

## Test: render + output + effect + conditions + scientific + implementation

**Purpose:** `R18`, `R24`, `R26`, `R28`, `R29`.
**Input:** same `MotorPrototype` + `MotorImplemented`, render + output + effect + safe-stop + scientific + conditions + version + tolerances + assumptions + limitations + calibration + physicalValidation.
**Expected:** render + output + effect + numeric + event + scientific + safe-stop + tested scenario + conditions match ; `MotorView variant="prototype"` + `variant="implemented"`.
**Refs:** `crc-MotorView.md`, `crc-App.md`, `ui-motor.md`
**Code:** `apps/web/src/App.test.tsx`, `apps/web/e2e/motor.spec.ts`
**Fire alarm:** render different value + event + style + disabled + safe-stop + output + effect + screenshot + frame + ordering ; test red.
**Inject:** `apps/web/src/MotorView.tsx:MotorView`
