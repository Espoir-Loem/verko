# Manifest UI

**Requirements:** R24, R25, R26, R27, R28, R29

## Routes

- `/` — Verko MVP `motor` project launcher + dashboard `ui-motor`.
- `/motor/overheat-safe-stop` — `overheatOvercurrentSafeStopScenario`.
- `/motor/:id` — adaptive `motor` project + `verko/1`.
- `/motor/:id/replay` — **4D replay** + timeline + snapshots + event + output + effect + safe-stop.
- `/motor/:id/report` — `formatMotorReport` + parity + KPI + checks + safe + conditions + assumptions + limitations.
- `/motor/:id/compare` — `MotorPrototype` + `MotorImplemented` + `checkMotorParity`.

## Theme

- French UI + docs ; English code ids + format + API.
- Simple craft, calm scientific instrument, no AI effect + no AI slop + no generated + no faux + no template + no misleading realism.
- Adaptive responsive + safe + dark + reduced motion + contrast + keyboard + screen reader + reduced motion + French accents.
- Tokens primitives + semantic + component + space + type + color + elevation + motion + 3D material + focus + danger + safe + overheat + overcurrent + temperature + current + speed.
- Safe-stop color + danger color + status + warning + OK + invalid + disabled + loading + empty + recovery.
- Slim DOM.

## Global components

- `MotorView`, `MotorPrototype`, `MotorImplemented`.
- `ScenarioForm`, `MotorScene3D`, `Timeline4D`, `EventList`, `KpiGrid`, `ChecksPanel`, `SafetyPanel`, `QualityPanel`, `HygienePanel`, `ScientificPanel`, `ReportPanel`, `ParityPanel`.
- `ProjectLauncher`, `StatusBar`, `ErrorPanel`, `RecoveryButton`, `SafeStopBadge`, `CalibrationNotice`, `PhysicalValidationNotice`.
- `AdaptiveLayout`, `SkipLink`, `VisuallyHidden`, `Field`, `NumberInput`, `Toggle`, `Button`, `Slider`.

## Implementation mapping

- `apps/web/src/App.tsx`, `apps/web/src/MotorView.tsx`, `apps/web/src/MotorPrototype.tsx`, `apps/web/src/MotorImplemented.tsx`, `apps/web/src/main.tsx`, `apps/web/src/styles.css`, `apps/web/index.html`.
- Core outputs + event + KPI + scenario + render + effect + parity maps `@verko/core`.
- Playwright screenshots + screenshot + frame + render + responsive + scenario + test outputs in `apps/web/e2e/motor.spec.ts`.
- Conditions + tolerances + assumptions + limitations + calibration + `physicalValidation=false`.
