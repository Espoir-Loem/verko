# App

**Requirements:** R24, R25, R26, R27, R28, R29, R30, R32

## Knows

- `MotorScenario`, `MotorResult`, `MotorSnapshot`, `MotorEvent`, `MotorKpis`, `MotorParityDiff`.
- `scenario`, `result`, `timeS`, `running`, `error`, `status`, `safe`, `checks`, `kpi`, `report`, `history`, `project`, `format`, `version`, `conditions`, `tolerances`.
- `createMotorScenario`, `overheatOvercurrentSafeStopScenario`, `parseMotorScenario`, `simulateMotor`, `snapshotAt`, `checkMotorParity`, `formatMotorReport`.

## Does

- Create `motor` project from template + name + params.
- Run scenario + `overcurrent + overheat + safe-stop`.
- Adjust `supplyVoltageV`, `loadTorqueNm`, `maxCurrentA`, `maxTemperatureC`, `safeStop`, `durationS`.
- Reset + replay + scrub `timeS` + snapshot + event + outputs + KPI + checks + status + safe-stop + report + history.
- Compare `MotorPrototype` + `MotorImplemented` + `checkMotorParity`.
- Validate invalid input + show error + recover + disabled + safe + loading + empty + safe-stop + no physical + calibration + validation + `physicalValidation=false`.
- Track session KPI + `time_to_first_project`, `time_to_first_successful_simulation`, `time_to_implemented_parity`, `task_success_rate`, `error_rate`, `scenario_runs`, `safe_stop_triggered`, `overheat_detected`, `overcurrent_detected`, `parity_pass_rate`, `render_fps`, `frame_drop`, `memory_leak`, `peak_rss`, `tmp_leak`, `orphan_process`, `cleanup_rate`, `user_satisfaction`, `quality`, `safety`, `hygiene N/A`, `reliability`, `agent`, `perf`, `repo`, `issue`, `CI/CD`, `community`.
- Bound memory + output + render + scenario + time + resources + cleanup.

## Collaborators

- `MotorCore`, `MotorView`, `MotorPrototype`, `MotorImplemented`, `MotorParity`, `MotorKpi`, Vitest + Playwright.
