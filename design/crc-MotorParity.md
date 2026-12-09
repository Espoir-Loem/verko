# MotorParity

**Requirements:** R18, R19, R30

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
- Provide test injection proving `brokenRunner` / `brokenRenderer` / `brokenEffect` mismatches are detected.

## Collaborators

- `MotorCore`, `MotorView`, `MotorPrototype`, `MotorImplemented`, Playwright + Vitest, `MotorKpi`.
