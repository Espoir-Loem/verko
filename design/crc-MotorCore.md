# MotorCore

**Requirements:** R1, R2, R3, R4, R5, R6, R7, R8, R9, R10, R11, R12, R13, R14, R15, R16, R17, R19, R20, R22, R23, R29, R30

## Knows

- `MotorScenario`, `MotorParams`, `MotorState`, `MotorSnapshot`, `MotorSample`, `MotorEvent`, `MotorResult`, `MotorKpis`, `MotorStep`.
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
- Validate + reject invalid inputs + non-finite + unknown + unit + bound + duration + timestep + temperature + current + voltage + load.
- Emit ordered events once + safe-stop event + `overcurrent` / `overheat`, outputs `speedRpm`, `currentA`, `temperatureC`, `powerW`, `efficiency`, `rotorAngleDeg`.
- Return pure data + no DOM + no Node + no physical output + no unbounded work + no secrets.

## Collaborators

- `MotorParity` compares `MotorResult`.
- `MotorKpi` summarizes.
- `App` + `MotorView`.
- `@verko/core` consumers Claude Code + OpenCode + MCP + web + Tauri + mobile + tests.
