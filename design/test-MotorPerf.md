# Test Design: MotorPerf

**Requirements:** R34-38

**Source:** crc-MotorCore.md, crc-MotorParity.md, crc-MotorKpi.md

## Test: execution + memory + output + correctness per exported function

**Purpose:** `R31`.
**Input:** `createMotorScenario`, `parseMotorScenario`, `overheatOvercurrentSafeStopScenario`, `stepMotor`, `simulateMotor`, `snapshotAt`, `checkMotorParity`, `motorKpis`, `formatMotorReport`; representative + worst-case + scaling + concurrent? KISS no concurrent in pure core.
**Expected:** `benchmark` per function ; wall + CPU + memory + allocations + p50 + p95 + p99 + max + throughput + scaling + baseline + budget + regression + correctness + output + render? render perf in `test-App`.
**Refs:** `crc-MotorCore.md`, `crc-MotorParity.md`, `crc-MotorKpi.md`
**Code:** `packages/core/bench/motor.bench.ts`
**Alarm:** 1
**Fire alarm:** remove benchmark, measure without correctness, no memory + allocation + p99, no baseline + budget + regression, optimize breaking outputs ; test red.
**Inject:** `packages/core/src/motor.ts:simulateMotor`

## Test: render + scenario + process + tmp + disk + cleanup + leaks

**Purpose:** `R30`, `R31`, `R32`, `R33`.
**Input:** repeated `simulateMotor`, `checkMotorParity`, render + replay + snapshot + repeated project + session + tmp + process + disk + cache + output.
**Expected:** bounded memory + output + render + scenario + time + resources + no leaks + `memory_leak`, `peak_rss`, `tmp_leak`, `orphan_process`, `cleanup_rate`, `disk_usage`, `cache_usage`, `render_fps`, `frame_drop`, `render_memory`, `render`, `scenario`, `cleanup_verified`.
**Refs:** `crc-RepoCI.md`
**Code:** `packages/core/bench/motor.bench.ts`, `apps/web/src/App.test.tsx`
**Alarm:** 2
**Fire alarm:** skip `GC` baseline, retain snapshots, create tmp + process, output unbounded, claim cleanup unmeasured ; test red.
**Inject:** `packages/core/src/motor.ts:simulateMotor`

## Test: calibration + uncertainty output bounded + reproducible + correctness + cleanup

**Purpose:** `R34`, `R35`, `R36`, `R37`, `R38`.
**Input:** `MotorResult`, `calibration`, `uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `format`, `projectType`, `motorType`, `scenario`, `kpis`, `samples`, `events`, `render`, `effect`, `output`, `event`, `KPI`, `safe-stop`, `scientific`, `reproducible`, `physicalValidation=false`, `notCertified`, `calibrationRequired`, `validationRequired`, `hygiene N/A`.
**Expected:** `calibration.measured=false`, `calibration.independent=false`, `calibration.expertReview=false`, `calibration.notCertified=true`, `calibration.physicalValidation=false`, `motorKpis.quality.uncertaintyBudget.components` bounded `calibration`, `measurement`, `model`, `numerical`, `statistical`, `value=null`, `source="not_provided"`, `measured=false`, `reason`, `conditions`, `relative`, `source`, `method`, `kind="user_supplied_relative"`, `calibrationRequired`, `validationRequired`, `physicalValidation=false`, `notCertified`, `checkMotorParity` `[]`, reproducible + correctness + no invented + no physical + no certified + no real measurement + no independent + no expert + no dangerous + no regulated + no tmp + no process + no output unbounded + no leaks + cleanup.
**Refs:** `crc-MotorCore.md`, `crc-MotorKpi.md`, `crc-MotorParity.md`
**Code:** `packages/core/bench/motor.perf.test.ts`
**Alarm:** 3
**Fire alarm:** `uncertaintyBudget.components` emptied, `measured=true`, `source`, `reason`, `conditions`, `version`, output + render + effect + event + KPI + safe-stop + scientific omitted, `checkMotorParity` returns `[]`, retained outputs, tmp + process + disk + cache + leaks + cleanup claimed unmeasured ; test red.
**Inject:** packages/core/src/kpi.ts:motorKpisFromPartial
@alarm-hash: 4f4b44d74061b1bc
**Pulled:** 2026-12-10 — 2026-12-10 — rang; injection `motorKpis.quality.uncertaintyBudget.components=[]`; `test-perf` red; restored byte-for-byte; `calibration`, `uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `render`, `effect`, `output`, `event`, `KPI`, `safe-stop`, `scientific`, `reproducible`, `format`, `projectType`, `motorType`, `scenario`, `kpis`, `samples`, `events`, `physicalValidation`, `notCertified`, `calibrationRequired`, `validationRequired`, `hygiene N/A`, `leaks`, `cleanup`.
