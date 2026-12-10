# Test Design: MotorKpi

**Requirements:** R35, R38

**Source:** crc-MotorKpi.md

## Test: scenario KPI accuracy + no invented values

**Purpose:** `R20`, `R21`, `R32`.
**Input:** samples + events + `MotorResult`, no event + invalid + `overcurrent`, `overheat`, `safe-stop`, `safeStopReason`.
**Expected:** `peakCurrentA`, `peakTemperatureC`, `peakSpeedRpm`, `peakPowerW`, `peakEfficiency`, `overcurrentCount`, `overheatCount`, `safeStopCount`, `safeStopTimeS`, `scenarioSuccess`, `scenarioDurationS`, `reproducible`, `physicalValidation`, `quality`, `safety`, `hygiene N/A`, optional `measured=false`, `source`, `baseline`, `target`, `unit`, `owner`, `review`, `timestamp`, `version`, `conditions`, `notApplicable`.
**Refs:** `crc-MotorKpi.md`, `design/requirements.md`
**Code:** `packages/core/src/kpi.test.ts`
**Alarm:** 1
**Fire alarm:** invent KPI, skip `notApplicable`, inflate `scenarioSuccess`, conflate `physicalValidation`, omit source + unit + owner + baseline + target + conditions ; test red.
**Inject:** packages/core/src/kpi.ts:motorKpis

## Test: session + product + UX + safety + quality + perf + repo KPI tracking

**Purpose:** `R32`, `R33`.
**Input:** session events + test + perf + render + KPI + repo + CI + issue + community + agent + memory + tmp + process + disk + cache + release + safe + hygiene.
**Expected:** `time_to_first_project`, `time_to_first_successful_simulation`, `time_to_implemented_parity`, `task_success_rate`, `error_rate`, `scenario_runs`, `safe_stop_triggered`, `overheat_detected`, `overcurrent_detected`, `parity_pass_rate`, `render_fps`, `frame_drop`, `memory_leak`, `peak_rss`, `tmp_leak`, `orphan_process`, `cleanup_rate`, `user_satisfaction`, `quality`, `safety`, `hygiene`, `reliability`, `agent`, `perf`, `repo`, `issue`, `CI/CD`, `community`, `render`, `scenario`, `release`.
**Refs:** `crc-App.md`, `crc-RepoCI.md`
**Code:** `apps/web/src/App.test.tsx`
**Alarm:** 2
**Fire alarm:** invent metrics, hide failed checks, `cleanup_rate=1` without check, `memory_leak=0` without measure, `parity_pass_rate` inflated ; test red.
**Inject:** `apps/web/src/App.tsx:App`

## Test: `uncertaintyBudget` + calibration + uncertainty + honesty

**Purpose:** `R35`, `R38`.
**Input:** `MotorResult`, `scenario.uncertainty`, `result.calibrationStatus`, `conditions`, `calibrationRequired`, `validationRequired`, `notCertified`, `physicalValidation=false`, `calibration`, `measured`, `motorKpis.measured`, `motorKpis.source`, `motorKpis.quality.measured`, `motorKpis.quality.calibrationStatus`, `motorKpis.quality.uncertainty`, `motorKpis.quality.uncertaintyBudget`.
**Expected:** `quality.uncertaintyBudget.kind="user_supplied_relative"`, `quality.uncertaintyBudget.relative=scenario.uncertainty`, `quality.uncertaintyBudget.source="scenario.uncertainty"`, `quality.uncertaintyBudget.method`, `quality.uncertaintyBudget.components`, `quality.uncertaintyBudget.conditions`, `quality.uncertaintyBudget.calibrationRequired`, `quality.uncertaintyBudget.validationRequired`, `quality.uncertaintyBudget.physicalValidation=false`, `quality.uncertaintyBudget.notCertified=true`, `quality.uncertainty`, `quality.calibrationRequired`, `quality.validationRequired`, `quality.notCertified`, `quality.measured=false`, `quality.calibrationStatus`, `physicalValidation=false`, `reproducible`, `scientific`, `safe`, `render`, `effect`, `output`, `event`, `KPI`, `safe-stop`, `conditions`, `tolerances`, `assumptions`, `limitations`, `version`. Components `calibration`, `measurement`, `model`, `numerical`, `statistical`, `name`, `value`, `source`, `measured`, `reason`, `value=null`, `source="not_provided"`, `measured=false`, `reason`, unless verified evidence explicitly attached. `motorKpis.measured`, `motorKpis.source`, `motorKpis.quality.measured`, `calibration.measured`, `calibration.source`, `uncertaintyBudget.source` not conflated.
**Refs:** `crc-MotorKpi.md`, `specs/motor-calibration-uncertainty.md`
**Code:** `packages/core/src/kpi.test.ts`
**Alarm:** 3
**Fire alarm:** invent `measured`, `independent`, `expertReview`, `calibrationRequired=false`, `validationRequired=false`, `notCertified=false`, `physicalValidation=true`, `calibrationStatus="validated"`, `value`, `source`, `reason`, `conditions`, conflate `motorKpis.measured`, `motorKpis.quality.measured`, `calibration.measured`, `uncertaintyBudget.source`, claim statistical confidence + numeric error bound + physical accuracy + certification ; test red.
**Inject:** packages/core/src/kpi.ts:motorKpisFromPartial
@alarm-hash: 4f4b44d74061b1bc
**Pulled:** 2026-12-10 — 2026-12-10 — rang; injection `motorKpis.quality.calibrationRequired=false`; `kpi.test` red; restored byte-for-byte; `calibrationRequired`, `validationRequired`, `notCertified`, `physicalValidation=false`, `measured`, `independent`, `expertReview`, `calibrationStatus`, `uncertainty`, `uncertaintyBudget`, `conditions`, `version`, `scenario`, `kpis`, `render`, `effect`, `output`, `event`, `KPI`, `safe-stop`, `scientific`, `reproducible`, `format`, `projectType`, `motorType`, `assumptions`, `limitations`.

## Test: invalid calibration + uncertainty + result shape + recover

**Purpose:** `R38`.
**Input:** invalid `calibrationStatus`, invalid `uncertainty`, invalid `calibration`, invalid `uncertaintyBudget`, invalid result shape, invalid units, invalid bounds, non-finite numbers, unknown fields, `format`, `projectType`, `motorType`, `version`, `scenario`, `safeStop`, `overcurrent`, `overheat`, `safe-stop`, `safeStopReason`, `safeStopActive`, `stopped`, `maxCurrentA`, `maxTemperatureC`, `ambientTemperatureC`, `supplyVoltageV`, `loadTorqueNm`, `durationS`, `dtS`, `render`, `effect`, `output`, `event`, `KPI`, `conditions`, `tolerances`, `assumptions`, `limitations`, `reproducible`, `scientific`, `safe`, `quality`, `hygiene N/A`, `calibrationStatus`, `uncertainty`.
**Expected:** reject safely, invalid + recover + disabled + error + safe + reproducible + no silent divergence + no physical + no dangerous + no regulated + no invented + no certified + no real measurement + no independent + no expert + no physical validation + no certification. `calibrationStatus="uncalibrated"`, `scenario.uncertainty`, `format="verko/1"`, `projectType="motor"`, `motorType="dc"`, `physicalValidation=false`, `notCertified`, `calibrationRequired`, `validationRequired`, `hygiene N/A`. No claim `calibrationStatus="validated"`, `calibrationRequired=false`, `validationRequired=false`, `measured`, `independent`, `expertReview`, `notCertified=false`, `physicalValidation=true`.
**Refs:** `crc-MotorKpi.md`
**Code:** `packages/core/src/kpi.test.ts`
**Alarm:** 4
**Fire alarm:** accept invalid `calibrationStatus`, `uncertainty`, `calibration`, `uncertaintyBudget`, result shape, units, bounds, non-finite, unknown, `physicalValidation`, `format`, `projectType`, `motorType`, `calibrationStatus`, invalid recover ; test red.
**Inject:** packages/core/src/kpi.ts:motorKpisFromPartial
