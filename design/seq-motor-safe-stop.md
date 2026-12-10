# Seq: motor `overcurrent + overheat + safe-stop`, prototype→implementation parity

**Requirements:** R6-18, R20, R24, R29, R34-38

## 1. Create + run prototype

```text
1.   User opens Verko.
1.1. User creates `motor` project from `overheatOvercurrentSafeStopScenario`.
1.2. User sets `supplyVoltageV`.
1.3. User sets `loadTorqueNm`.
1.4. User sets `maxCurrentA`.
1.5. User sets `maxTemperatureC`.
1.6. User sets `safeStop=true`.
1.7. User sets `durationS`.
1.8. App `parseMotorScenario`.
1.9. App `simulateMotor(scenario)`.
1.10. MotorCore emits ordered `samples`.
1.11. MotorCore emits `overcurrent` if current > max.
1.12. MotorCore emits `overheat` if temperature > max.
1.13. MotorCore emits `safe-stop` if safeStop + (overcurrent || overheat).
1.14. MotorCore sets `safeStopActive=true`, `stopped=true`, `safeStopReason`.
1.15. MotorView renders snapshot + event + KPI + checks + safe + status + output + render + effect + **3D rotor** + **4D timeline**.
```

## 2. Replay + compare implementation

```text
2.   User scrubs `timeS`.
2.1. App `snapshotAt(result,timeS)`.
2.2. MotorView renders outputs + `rotorAngleDeg` + `safeStopActive` + `safeStopReason`.
2.3. App runs prototype scenario.
2.4. App runs implemented scenario.
2.5. `checkMotorParity(prototype, implemented, tolerance)`.
2.6. MotorParity compares numeric + event + order + time + value + threshold + output + render + effect + safe-stop + scientific + conditions + tolerance.
2.7. If diffs return `MotorParityDiff[]`, block + report + no silent divergence.
2.8. If `[]`, mark tested scenario prototype→implementation parity OK.
2.9. `motorKpis` renders KPI.
2.10. `formatMotorReport` renders + exports reproducible report.
```

## 3. Safety + verification

```text
3.   `physicalValidation=false`, no real motor command, no physical + dangerous + regulated + irreversible action.
3.1. `overcurrent` + `overheat` + `safe-stop` are simulated checks.
3.2. Real physical validation requires measurements + calibration + uncertainty + safe + safety + hygiene + quality + expert + approval + limits + stop + recovery + verification.
3.3. Real motor `safe-stop` cannot be tested automatically here.
3.4. `MotorResult.calibration` + `motorKpis.quality.uncertaintyBudget` preserve `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `reproducible`, `scientific`, `safe`, `quality`, `render`, `effect`, `output`, `event`, `KPI`, `safe-stop`, `format`, `projectType`, `motorType`, `scenario`, `kpis`, `samples`, `events`, `overcurrent`, `overheat`, `safeStopReason`, `safeStopActive`, `stopped`, `safeStop`, `render`, `effect`, `output`, `event`, `conditions`, `tolerances`, `calibrationRequired`, `validationRequired`, `notCertified`, `physicalValidation=false`, `hygiene N/A`.
3.5. `formatMotorReport` renders `calibration` + `uncertaintyBudget`; `checkMotorParity` compares them with explicit `tolerance`, no silent divergence, `MotorParityDiff[]`, `blocking`, `mismatch`, no invented + no physical + no certified + no real measurement + no independent + no expert + no dangerous + no regulated + no certification.
```
