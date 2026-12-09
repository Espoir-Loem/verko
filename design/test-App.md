# Test Design: App + MotorView + render + implementation

**Source:** `crc-App.md`, `crc-MotorView.md`

## Test: create + run + adjust + reset + replay + safe-stop

**Purpose:** `R24`.
**Input:** `motor`, `overheatOvercurrentSafeStopScenario`, params `supplyVoltageV`, `loadTorqueNm`, `maxCurrentA`, `maxTemperatureC`, `safeStop`, `durationS`, run + reset + replay + scrub.
**Expected:** create project + set params + run `overcurrent + overheat + safe-stop` + reset + replay + inspect outputs + events + KPI + checks + status + safe-stop + report.
**Refs:** `seq-motor-safe-stop.md`, `ui-motor.md`
**Code:** `apps/web/src/App.test.tsx`, `apps/web/e2e/motor.spec.ts`
**Fire alarm:** remove run + reset + replay + scrub + safe-stop + inspect + report + event + output + KPI + checks + status ; test red.
**Inject:** `apps/web/src/App.tsx:App`

## Test: adaptive + keyboard + screen reader + reduced motion + contrast + responsive + recovery

**Purpose:** `R25`.
**Input:** mobile + tablet + desktop + keyboard + reduced motion + invalid + disabled + loading + error + empty + safe + recovery + dark + locale + focus + label + contrast + screen reader.
**Expected:** adaptive responsive + safe area + keyboard + focus + labels + contrast + reduced motion + screen reader + loading + error + invalid + disabled + safe + recovery + empty + no overflow + no shift + responsive + render.
**Refs:** `ui-motor.md`, `design-system`, `accessibility`
**Code:** `apps/web/src/App.test.tsx`, `apps/web/e2e/motor.spec.ts`
**Fire alarm:** break responsive, remove keyboard, hide focus, no reduced motion, contrast failure, unlabeled controls, no recovery ; test red.
**Inject:** `apps/web/src/MotorView.tsx:MotorView`

## Test: **3D** + **4D** + output + effect + render + event + conditions + tolerance + scientific + safe

**Purpose:** `R26`, `R29`.
**Input:** `rotorAngleDeg`, `speedRpm`, `currentA`, `temperatureC`, `powerW`, `efficiency`, `safeStopActive`, `stopped`, `overcurrent`, `overheat`, `safeStopReason`, `timeS`.
**Expected:** **3D rotor** + scene + **4D replay** + timeline + `snapshotAt` + keyframes + event + snapshot + output + effect + render + screenshot + frame + safe-stop + space + time + conditions + tolerance + result + checks + KPI + status + format + projectType + scenario + version + assumptions + limitations + `physicalValidation=false`.
**Refs:** `crc-MotorView.md`, `seq-motor-safe-stop.md`, `ui-motor.md`
**Code:** `apps/web/src/App.test.tsx`, `apps/web/e2e/motor.spec.ts`
**Fire alarm:** flatten 3D, remove 4D scrub, wrong rotorAngle, no event replay, omit output + effect + render + safe-stop + conditions + tolerance ; test red.
**Inject:** `apps/web/src/MotorView.tsx:MotorView`

## Test: scientific honesty + safe + hygiene + quality + no AI + no physical

**Purpose:** `R27`, `R28`, `R30`.
**Input:** `calibrationRequired`, `validationRequired`, `not certified`, `physicalValidation=false`, `safeStop`, `overcurrent`, `overheat`, `quality`, `safety`, `hygiene N/A`.
**Expected:** simulation vs physical + `physicalValidation=false` + `calibrationRequired` + `validationRequired` + `not certified` + no physical action + no dangerous + no regulated + no invented + no faux + no misleading + no certification + no AI slop + no AI-looking character/effect + no generated placeholder + no fake result.
**Refs:** `specs/mvp-motor-safe-stop.md`, `specs/quality-standards.md`
**Code:** `apps/web/src/App.test.tsx`
**Fire alarm:** claim physical validation, certification, real measurement, generated placeholder, AI effect, hide limits ; test red.
**Inject:** `apps/web/src/MotorView.tsx:MotorView`

## Test: prototype + implemented + exact tested parity

**Purpose:** `R18`, `R19`, `R24`.
**Input:** `MotorPrototype`, `MotorImplemented`, same scenario + version + conditions + tolerance.
**Expected:** `checkMotorParity` `[]` iff match + mismatch + diff + no silent divergence + block + report + tested scenario + render + effect + output + event + numeric + safe-stop + conditions + tolerance.
**Refs:** `crc-MotorParity.md`, `seq-motor-safe-stop.md`
**Code:** `apps/web/src/App.test.tsx`, `apps/web/e2e/motor.spec.ts`
**Fire alarm:** only test one implementation, always return `[]`, hide diffs, compare to itself ; test red.
**Inject:** `apps/web/src/App.tsx:App`
