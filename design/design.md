# MVP Motor Safe Stop

**Requirements:** R1, R2, R3, R4, R5, R6, R7, R8, R9, R10, R11, R12, R13, R14, R15, R16, R17, R18, R19, R20, R21, R22, R23, R24, R25, R26, R27, R28, R29, R30, R31, R32, R33

## Intent

Premier release restreint Verko `motor`. Un scénario `overcurrent + overheat + safe-stop`, modèle DC simplifié, **prototype + implémentation + exact tested parity**, outputs + events + KPI + replay + adaptive + 3D + 4D + safe + scientific honesty.

Aucune validation physique + certification + action réelle + hygiène pertinente pour moteur. **Safety + quality + hygiene** transverses : safe-stop + hazard + checks + traçabilité ; **hygiene N/A honnêtement**.

## Components

- `MotorCore` — pure scenario + validation + simulation + event + output + snapshot + report.
- `MotorParity` — compare `MotorResult`, numeric + event + render + effect + conditions + tolerance + mismatch.
- `MotorKpi` — scenario KPI + UX/product/safe/reliability/perf aggregation when provided + no invented KPI.
- `MotorView` — render outputs + events + KPI + checks + **3D rotor** + **4D replay** + adaptive + a11y + safe + honesty.
- `App` — project creation + params + run + reset + replay + scenario + results + status + safe-stop + KPI + report + errors + recovery.
- `RepoCI` — atomic + verified + reviewed + OK + pushed + pull + `develop`, `main`, `feature`, CI + CD scaffold + issues + repo + no AI + tmp + secrets + process + scratch + memory + community + no scope creep.

## Cross-cutting concerns

- **Scientific honesty** : `physicalValidation=false`, calibration + measurement + uncertainty + conditions + assumptions + limits + `not certified`.
- **Safety** : safe-stop + no physical + hazard + risk + safe state + e-stop + `safeStopReason` + `overcurrent` + `overheat`.
- **Quality** : test + reproducibility + render + scientific + numeric + event + output + effect + KPI + review + no known defects.
- **Hygiene** : N/A `motor`, no invented HACCP / food / hygiene claim.
- **Errors** : invalid + recover + disabled + loading + empty + safe + no silent divergence + no uncaught.
- **Performance** : per function + per scenario + per render + per release + memory + disk + tmp + process + context + output + timeout + cancellation + streaming + bounded + leaks + baseline + regression + no unmeasured claim.
- **KPI** : UX + product + scientific + safe + quality + reliability + agent + perf + repo + issue + CI/CD + community + memory + tmp + process + cache + disk.
- **Security** : no secrets + no untrusted action + sandbox + permissions + prompt injection + output encoding + safe + no AI attribution + no leak.
- **Accessibility** : keyboard + focus + label + contrast + reduced motion + responsive + screen reader + dark + locale + safe.
- **Repo** : no scratch + tmp + process + cache + leftovers + conflicts + stale + pushed + pulled + review + OK + test + CI.
- **No AI** : no AI slop + no AI-looking character/effect + no generated placeholder + no faux + no invented + no misleading realism.

## Artifacts

### CRC Cards
- [ ] crc-MotorCore.md → `packages/core/src/motor.ts`
- [ ] crc-MotorParity.md → `packages/core/src/parity.ts`
- [ ] crc-MotorKpi.md → `packages/core/src/kpi.ts`
- [ ] crc-MotorView.md → `apps/web/src/MotorView.tsx`, `apps/web/src/MotorPrototype.tsx`, `apps/web/src/MotorImplemented.tsx`
- [ ] crc-App.md → `apps/web/src/App.tsx`, `apps/web/src/main.tsx`, `apps/web/src/styles.css`
- [ ] crc-RepoCI.md → `.github/workflows/ci.yml`, `.github/workflows/cd.yml`, `.github`, `.githooks`, `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `biome.json`, `tsconfig.json`, `vitest.config.ts`, `packages/core/package.json`, `apps/web/package.json`, `specs/repository-management.md`, `CONTRIBUTING.md`

### Sequences
- [ ] seq-motor-safe-stop.md → `packages/core/src/motor.ts`, `apps/web/src/App.tsx`, `apps/web/src/MotorView.tsx`

### UI Layouts
- [ ] ui-motor.md → `apps/web/src/MotorView.tsx`, `apps/web/src/App.tsx`, `apps/web/src/styles.css`, `apps/web/index.html`

### Test Designs
- [ ] test-Motor.md → `packages/core/src/motor.test.ts`
- [ ] test-MotorParity.md → `packages/core/src/parity.test.ts`
- [ ] test-MotorKpi.md → `packages/core/src/kpi.test.ts`
- [ ] test-App.md → `apps/web/src/App.test.tsx`, `apps/web/e2e/motor.spec.ts`
- [ ] test-MotorPerf.md → `packages/core/bench/motor.bench.ts`
- [ ] test-RepoCI.md → `.github/workflows/ci.yml`, `.github/workflows/cd.yml`, `.githooks/commit-msg`

### Manifest
- [ ] manifest-ui.md

## Gaps

*(pas encore évalués Gaps Phase)*
