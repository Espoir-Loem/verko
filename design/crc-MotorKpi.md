# MotorKpi

**Requirements:** R20, R21, R30, R32

## Knows

- `MotorResult`, `MotorSnapshot`, `MotorEvent`, `MotorKpis`, `ScenarioKpis`, `UxKpis`, `ProductKpis`, `SafetyKpis`, `QualityKpis`, `HygieneKpis`, `ReliabilityKpis`, `AgentKpis`, `PerformanceKpis`, `RepoKpis`, `ReleaseKpis`.
- `peakCurrentA`, `peakTemperatureC`, `peakSpeedRpm`, `peakPowerW`, `peakEfficiency`, `overcurrentCount`, `overheatCount`, `safeStopCount`, `safeStopTimeS`, `scenarioSuccess`, `scenarioDurationS`, `reproducible`, `physicalValidation`, `quality`, `safety`.
- UX + product + scientific + safe + hygiene `N/A` + reliability + agent + perf + repo + issue + CI/CD + community + memory + tmp + process + cache + disk + render + scenario + release KPI names from requirements.
- `time_to_first_project`, `time_to_first_successful_simulation`, `time_to_implemented_parity`, `task_success_rate`, `error_rate`, `scenario_runs`, `safe_stop_triggered`, `overheat_detected`, `overcurrent_detected`, `parity_pass_rate`, `render_fps`, `frame_drop`, `memory_leak`, `peak_rss`, `tmp_leak`, `orphan_process`, `cleanup_rate`, `user_satisfaction`.

## Does

- `motorKpis(result)`.
- Compute scenario KPI from `MotorResult` only; no invented values.
- Return optional `null` + `measured=false` + `source` + `baseline` + `target` + `unit` + `owner` + `review` + `timestamp` + `version` + `conditions` + `notApplicable` when no data.
- `kpiSummary` from verified inputs if provided + `kpiEvents` + `trackKpi` if implemented in MVP core `kpi.ts`.
- Never conflate simulation + measurement + validation + certification + physical.

## Collaborators

- `MotorCore`, `MotorView`, `App`, CI + KPI dashboard + issue + release + `MotorParity`.
