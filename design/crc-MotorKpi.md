# MotorKpi

**Requirements:** R20, R21, R30, R32, R35, R38

## Knows

- `MotorResult`, `MotorSnapshot`, `MotorEvent`, `MotorKpis`, `ScenarioKpis`, `UxKpis`, `ProductKpis`, `SafetyKpis`, `QualityKpis`, `HygieneKpis`, `ReliabilityKpis`, `AgentKpis`, `PerformanceKpis`, `RepoKpis`, `ReleaseKpis`.
- `peakCurrentA`, `peakTemperatureC`, `peakSpeedRpm`, `peakPowerW`, `peakEfficiency`, `overcurrentCount`, `overheatCount`, `safeStopCount`, `safeStopTimeS`, `scenarioSuccess`, `scenarioDurationS`, `reproducible`, `physicalValidation`, `quality`, `safety`.
- `MotorUncertaintyBudget`, `MotorUncertaintyComponent`, `MotorUncertaintyComponentName`, `MotorUncertaintyBudgetKind`, `quality.uncertainty`, `quality.calibrationStatus`, `quality.calibrationRequired`, `quality.validationRequired`, `quality.notCertified`, `quality.measured`, `quality.uncertaintyBudget`.
- `uncertaintyBudget.kind="user_supplied_relative"`, `uncertaintyBudget.relative=scenario.uncertainty`, `uncertaintyBudget.source`, `uncertaintyBudget.method`, `uncertaintyBudget.components`, `uncertaintyBudget.conditions`, `uncertaintyBudget.calibrationRequired`, `uncertaintyBudget.validationRequired`, `uncertaintyBudget.physicalValidation=false`, `uncertaintyBudget.notCertified=true`.
- `uncertaintyBudget.components` names `calibration`, `measurement`, `model`, `numerical`, `statistical`, with `name`, `value`, `source`, `measured`, `reason`, `value=null`, `source="not_provided"`, `measured=false`, `reason`, unless verified evidence explicitly attached.
- `scenario.uncertainty` is finite relative scenario-level uncertainty `[0,1]`, user-declared, not measured + not distribution + not confidence + not calibration + no physical accuracy.
- `motorKpis.measured`, `motorKpis.source`, `motorKpis.quality.measured`, `calibration.measured`, `calibration.source`, `uncertaintyBudget.source` remain separate + honest.
- UX + product + scientific + safe + hygiene `N/A` + reliability + agent + perf + repo + issue + CI/CD + community + memory + tmp + process + cache + disk + render + scenario + release KPI names from requirements.
- `time_to_first_project`, `time_to_first_successful_simulation`, `time_to_implemented_parity`, `task_success_rate`, `error_rate`, `scenario_runs`, `safe_stop_triggered`, `overheat_detected`, `overcurrent_detected`, `parity_pass_rate`, `render_fps`, `frame_drop`, `memory_leak`, `peak_rss`, `tmp_leak`, `orphan_process`, `cleanup_rate`, `user_satisfaction`.

## Does

- `motorKpis(result)`.
- Compute scenario KPI from `MotorResult` only; no invented values.
- Derive `uncertaintyBudget` only from `scenario.uncertainty`, `result.calibrationStatus`, `conditions`, `calibrationRequired`, `validationRequired`, `notCertified`, `physicalValidation=false`.
- No claim `calibrationRequired=false`, `validationRequired=false`, `calibrationStatus="validated"`, `measured`, `independent`, `expertReview`, `notCertified=false`, `physicalValidation=true`, statistical confidence + numeric error bound + physical accuracy + certification.
- Reject invalid `calibrationStatus`, invalid `uncertainty`, invalid `calibration`, invalid `uncertaintyBudget`, invalid result shape safely.
- Return optional `null` + `measured=false` + `source` + `baseline` + `target` + `unit` + `owner` + `review` + `timestamp` + `version` + `conditions` + `notApplicable` when no data.
- `kpiSummary` from verified inputs if provided + `kpiEvents` + `trackKpi` if implemented in MVP core `kpi.ts`.
- Never conflate simulation + measurement + validation + certification + physical.

## Collaborators

- `MotorCore`, `MotorView`, `App`, CI + KPI dashboard + issue + release + `MotorParity`.
