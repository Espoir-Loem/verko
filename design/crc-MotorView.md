# MotorView

**Requirements:** R24, R25, R26, R27, R28, R29, R30

## Knows

- `MotorSnapshot`, `MotorResult`, `MotorEvent`, `MotorKpis`, `scenario`, `checks`, `safe`, `status`, `render`, `effect`, `output`, `conditions`, `tolerances`, `assumptions`, `limitations`.
- `timeS`, `speedRpm`, `currentA`, `temperatureC`, `powerW`, `efficiency`, `rotorAngleDeg`, `safeStopActive`, `stopped`, `overcurrent`, `overheat`, `safeStopReason`.
- `variant="prototype"` + `variant="implemented"`.
- `format="verko/1"`, `projectType="motor"`, `physicalValidation=false`, `calibrationRequired`, `validationRequired`, `not certified`, `no physical action`, `hygiene N/A`.

## Does

- Render outputs + events + KPI + checks + safe + status + report + safe-stop + conditions + result + effect + render + output.
- Render **3D** motor scene + rotor + frame + casing + shaft + load + supply + safe-stop + temperature + current + speed + rotorAngle + state.
- Render **4D** replay timeline + scrub `timeS` + snapshot + events + keyframes + replay + space + time + output + effect + safe-stop.
- Adaptive responsive + safe area + keyboard + focus + labels + contrast + reduced motion + loading + error + invalid + disabled + safe + recovery + empty + dark.
- No AI slop + no AI-looking character/effect + no generated placeholder + no faux result + no invented data + no misleading realism.

## Collaborators

- `App`, `MotorPrototype`, `MotorImplemented`, `MotorParity`, Playwright + testing-library + Vitest + visual + screenshot + frame + render + effect + scenario tests.
