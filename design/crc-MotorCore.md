# MotorCore

**Requirements:** R1-17, R19, R20, R22, R23, R29, R30, R34, R36, R38

## Knows

- `MotorScenario`, `MotorParams`, `MotorState`, `MotorSnapshot`, `MotorSample`, `MotorEvent`, `MotorResult`, `MotorKpis`, `MotorStep`.
- `MotorCalibration`, `MotorUncertaintyBudget`, `MotorUncertaintyComponent`, `MotorUncertaintyComponentName`, `MotorUncertaintyBudgetKind`.
- `MotorResult.calibration`, `MotorResult.calibrationStatus`, `scenario.uncertainty`, `scenario`, `kpis`, `samples`, `events`, `conditions`, `tolerances`, `assumptions`, `limitations`, `version`, `render`, `effect`, `output`, `event`, `KPI`, `safe-stop`, `overcurrent`, `overheat`.
- `MotorCalibration` fields `status`, `source`, `method`, `measured`, `independent`, `expertReview`, `calibrationRequired`, `validationRequired`, `notCertified`, `physicalValidation`, `conditions`, `uncertainty`, `version`.
- `MotorCalibration.status` equals `result.calibrationStatus`. `source` defaults `not_provided`. `method` does not claim measured calibration. `measured=false`, `independent=false`, `expertReview=false`, `notCertified=true`, `physicalValidation=false`, `calibrationRequired`, `validationRequired`, `conditions`, `uncertainty`, `version`.
- `format="verko/1"`, `projectType="motor"`, `motorType="dc"`, version + name.
- SI units + bounds + safe defaults + `calibrationStatus`, `uncertainty`.
- DC electrical + mechanical + thermal parameters + equations + discrete Euler timestep + event thresholds + safeStop.
- `overcurrent`, `overheat`, `safe-stop`, `safeStopReason`, `overcurrent + overheat`, safe state + `stopped` + `safeStopActive`.
- `overheatOvercurrentSafeStopScenario`.
- Assumptions + limitations + `physicalValidation=false` + no real-world certification.
- Reproducibility + deterministic order + version + scenario + `dtS`.

## Does

- `createMotorScenario(overrides?)`, `parseMotorScenario(unknown)`.
- `stepMotor(state, params, dtS, safeStop?)`, `simulateMotor(scenario)`.
- `snapshotAt(result, timeS)`, `motorKpis(result)`, `formatMotorReport(result)`.
- `formatMotorReport` includes `calibration`, `uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `reproducible`, `scientific`, `safe`, `quality`, `hygiene N/A`, `physicalValidation=false`, `not certified`, `calibrationRequired`, `validationRequired`, no physical + no dangerous + no regulated + no secrets + no invented + no certified + `traceability`, `tolerances`, `render`, `effect`, `output`, `event`, `KPI`, `safe-stop`, `format`, `projectType`, `motorType`, `scenario`, `samples`, `events`, `kpis`.
- Validate + reject invalid inputs + invalid `calibrationStatus`, invalid `uncertainty`, invalid `calibration`, invalid `uncertaintyBudget`, invalid result shape + invalid units + invalid bounds + non-finite + unknown + unit + bound + duration + timestep + temperature + current + voltage + load.
- Emit ordered events once + safe-stop event + `overcurrent` / `overheat`, outputs `speedRpm`, `currentA`, `temperatureC`, `powerW`, `efficiency`, `rotorAngleDeg`.
- Return pure data + no DOM + no Node + no physical output + no unbounded work + no secrets.

## Collaborators

- `MotorParity` compares `MotorResult`.
- `MotorKpi` summarizes.
- `App` + `MotorView`.
- `@verko/core` consumers Claude Code + OpenCode + MCP + web + Tauri + mobile + tests.
