# MotorParity

**Requirements:** R18, R19, R30, R37

## Knows

- `MotorResult`, `MotorSnapshot`, `MotorEvent`, `MotorParityDiff`, numeric + event + render + effect + output + conditions + tolerance + safe-stop + scientific outputs + version + reproducibility.
- `left`, `right`, `tolerance`, `path`, `leftValue`, `rightValue`, `absoluteDiff`, `message`, `blocking`.
- Explicit numeric tolerance ; event order + event time + event type + event value + event threshold + safeStopReason + event outputs + render + effect equality.

## Does

- `checkMotorParity(left, right, tolerance?)`.
- Return `[]` iff match within tolerance.
- Return `MotorParityDiff[]` with `path`, `left`, `right`, `tolerance`, `absoluteDiff`, `message`, `blocking`, no silent divergence.
- Reject invalid result + invalid tolerance + invalid shape.
- Compare `samples`, `events`, `kpis`, output + state + effect + safe-stop + scientific + render fields emitted by `MotorResult`; conditions + version + scenario + assumptions + limitations + calibration + physicalValidation.
- Compare `calibration`, `uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `scenario`, `samples`, `events`, `kpis`, `safe-stop`, `render`, `effect`, `output`, `event`, `scientific`, `numeric`, `event-order`, `event-time`, `event-value`, `event-threshold`, `tolerances`, `reproducible`, `format`, `projectType`, `motorType`, `safeStopReason`, `safeStopActive`, `stopped`, `overcurrent`, `overheat`, `physicalValidation=false`.
- `calibration` comparison covers `status`, `source`, `method`, `measured`, `independent`, `expertReview`, `calibrationRequired`, `validationRequired`, `notCertified`, `physicalValidation`, `conditions`, `uncertainty`, `version`.
- `uncertaintyBudget` comparison covers `kind`, `relative`, `source`, `method`, `components`, `conditions`, `calibrationRequired`, `validationRequired`, `physicalValidation`, `notCertified`.
- Reject invalid `calibration`, `uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `tolerances`, `render`, `effect`, `output`, `event`, `kpis`, `scenario`, `samples`, `events`, `version`, `format`, `projectType`, `motorType`, `physicalValidation`, invalid result shape + invalid `tolerance` + invalid `MotorParityDiff[]`.
- Provide test injection proving `brokenRunner` / `brokenRenderer` / `brokenEffect`, `calibration`, `uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `conditions`, `assumptions`, `limitations`, `version`, `safe-stop`, `render`, `effect`, `output`, `event`, `KPI`, `scientific`, `numeric`, `event-order`, `event-time`, `event-value`, `event-threshold`, `tolerances`, `reproducible`, `render`, `effect`, `output`, `event`, `KPI`, `safe-stop`, mismatches are detected.

## Collaborators

- `MotorCore`, `MotorView`, `MotorPrototype`, `MotorImplemented`, Playwright + Vitest, `MotorKpi`.
