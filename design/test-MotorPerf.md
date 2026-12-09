# Test Design: MotorPerf

**Source:** crc-MotorCore.md, crc-MotorParity.md, crc-MotorKpi.md

## Test: execution + memory + output + correctness per exported function

**Purpose:** `R31`.
**Input:** `createMotorScenario`, `parseMotorScenario`, `overheatOvercurrentSafeStopScenario`, `stepMotor`, `simulateMotor`, `snapshotAt`, `checkMotorParity`, `motorKpis`, `formatMotorReport`; representative + worst-case + scaling + concurrent? KISS no concurrent in pure core.
**Expected:** `benchmark` per function ; wall + CPU + memory + allocations + p50 + p95 + p99 + max + throughput + scaling + baseline + budget + regression + correctness + output + render? render perf in `test-App`.
**Refs:** `crc-MotorCore.md`, `crc-MotorParity.md`, `crc-MotorKpi.md`
**Code:** `packages/core/bench/motor.bench.ts`
**Fire alarm:** remove benchmark, measure without correctness, no memory + allocation + p99, no baseline + budget + regression, optimize breaking outputs ; test red.
**Inject:** `packages/core/src/motor.ts:simulateMotor`

## Test: render + scenario + process + tmp + disk + cleanup + leaks

**Purpose:** `R30`, `R31`, `R32`, `R33`.
**Input:** repeated `simulateMotor`, `checkMotorParity`, render + replay + snapshot + repeated project + session + tmp + process + disk + cache + output.
**Expected:** bounded memory + output + render + scenario + time + resources + no leaks + `memory_leak`, `peak_rss`, `tmp_leak`, `orphan_process`, `cleanup_rate`, `disk_usage`, `cache_usage`, `render_fps`, `frame_drop`, `render_memory`, `render`, `scenario`, `cleanup_verified`.
**Refs:** `crc-RepoCI.md`
**Code:** `packages/core/bench/motor.bench.ts`, `apps/web/src/App.test.tsx`
**Fire alarm:** skip `GC` baseline, retain snapshots, create tmp + process, output unbounded, claim cleanup unmeasured ; test red.
**Inject:** `packages/core/src/motor.ts:simulateMotor`
