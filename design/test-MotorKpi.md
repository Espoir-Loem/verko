# Test Design: MotorKpi

**Source:** crc-MotorKpi.md

## Test: scenario KPI accuracy + no invented values

**Purpose:** `R20`, `R21`, `R32`.
**Input:** samples + events + `MotorResult`, no event + invalid + `overcurrent`, `overheat`, `safe-stop`, `safeStopReason`.
**Expected:** `peakCurrentA`, `peakTemperatureC`, `peakSpeedRpm`, `peakPowerW`, `peakEfficiency`, `overcurrentCount`, `overheatCount`, `safeStopCount`, `safeStopTimeS`, `scenarioSuccess`, `scenarioDurationS`, `reproducible`, `physicalValidation`, `quality`, `safety`, `hygiene N/A`, optional `measured=false`, `source`, `baseline`, `target`, `unit`, `owner`, `review`, `timestamp`, `version`, `conditions`, `notApplicable`.
**Refs:** `crc-MotorKpi.md`, `design/requirements.md`
**Code:** `packages/core/src/kpi.test.ts`
**Fire alarm:** invent KPI, skip `notApplicable`, inflate `scenarioSuccess`, conflate `physicalValidation`, omit source + unit + owner + baseline + target + conditions ; test red.
**Inject:** `packages/core/src/kpi.ts:motorKpis`

## Test: session + product + UX + safety + quality + perf + repo KPI tracking

**Purpose:** `R32`, `R33`.
**Input:** session events + test + perf + render + KPI + repo + CI + issue + community + agent + memory + tmp + process + disk + cache + release + safe + hygiene.
**Expected:** `time_to_first_project`, `time_to_first_successful_simulation`, `time_to_implemented_parity`, `task_success_rate`, `error_rate`, `scenario_runs`, `safe_stop_triggered`, `overheat_detected`, `overcurrent_detected`, `parity_pass_rate`, `render_fps`, `frame_drop`, `memory_leak`, `peak_rss`, `tmp_leak`, `orphan_process`, `cleanup_rate`, `user_satisfaction`, `quality`, `safety`, `hygiene`, `reliability`, `agent`, `perf`, `repo`, `issue`, `CI/CD`, `community`, `render`, `scenario`, `release`.
**Refs:** `crc-App.md`, `crc-RepoCI.md`
**Code:** `apps/web/src/App.test.tsx`
**Fire alarm:** invent metrics, hide failed checks, `cleanup_rate=1` without check, `memory_leak=0` without measure, `parity_pass_rate` inflated ; test red.
**Inject:** `apps/web/src/App.tsx:App`
