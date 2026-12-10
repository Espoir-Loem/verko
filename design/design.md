# MVP Motor Safe Stop

**Requirements:** R1, R2, R3, R4, R5, R6, R7, R8, R9, R10, R11, R12, R13, R14, R15, R16, R17, R18, R19, R20, R21, R22, R23, R24, R25, R26, R27, R28, R29, R30, R31, R32, R33, R34, R35, R36, R37, R38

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

- [x] crc-MotorCore.md → `packages/core/src/motor.ts`
- [x] crc-MotorParity.md → `packages/core/src/parity.ts`
- [x] crc-MotorKpi.md → `packages/core/src/kpi.ts`
- [ ] crc-MotorView.md → `apps/web/src/MotorView.tsx`
- [ ] crc-App.md → `apps/web/src/App.tsx`, `apps/web/src/main.tsx`, `apps/web/src/styles.css`
- [ ] crc-RepoCI.md → `.github/workflows/ci.yml`, `.github/workflows/cd.yml`, `.github/CODEOWNERS`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/bug_report.md`, `.githooks/commit-msg`, `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `biome.json`, `tsconfig.json`, `vitest.config.ts`, `packages/core/package.json`, `apps/web/package.json`, `specs/repository-management.md`, `CONTRIBUTING.md`

### Sequences

- [x] seq-motor-safe-stop.md → `packages/core/src/motor.ts`, `apps/web/src/App.tsx`, `apps/web/src/MotorView.tsx`

### UI Layouts

- [ ] ui-motor.md → `apps/web/src/MotorView.tsx`, `apps/web/src/App.tsx`, `apps/web/src/styles.css`, `apps/web/index.html`

### Test Designs

- [x] test-Motor.md → `packages/core/src/motor.test.ts`
- [x] test-MotorParity.md → `packages/core/src/parity.test.ts`
- [x] test-MotorKpi.md → `packages/core/src/kpi.test.ts`
- [ ] test-App.md → `apps/web/src/App.test.tsx`, `apps/web/e2e/motor.spec.ts`
- [x] test-MotorPerf.md → `packages/core/bench/motor.perf.test.ts`
- [ ] test-RepoCI.md → `.github/workflows/ci.yml`, `.github/workflows/cd.yml`, `.githooks/commit-msg`

### Manifest

- [ ] manifest-ui.md

## Gaps

- [ ] O1: 28 Biome recommended warnings remain, chiefly test-only noNonNullAssertion; pnpm lint verified with diagnostic-level=error, but full warning-level Biome is not clean.
- [ ] O2: Scientific DC model is simplified + uncalibrated; additive `MotorResult.calibration`, `motorKpis.quality.uncertaintyBudget`, `calibrationStatus`, `uncertainty`, `source`, `method`, `conditions`, `assumptions`, `limitations`, `version`, `reproducible`, `scientific`, `safe`, `quality`, `render`, `effect`, `output`, `event`, `KPI`, `safe-stop`, `render`, `effect`, `output`, `event`, `formatMotorReport`, `checkMotorParity`, `motorKpis`, `simulateMotor`, `stepMotor`, `snapshotAt`, `parseMotorScenario`, `createMotorScenario`, `format`, `projectType`, `motorType`, `scenario`, `samples`, `events`, `kpis`, `safeStop`, `overcurrent`, `overheat`, `safeStopReason`, `safeStopActive`, `stopped`, `safe-stop`, `maxCurrentA`, `maxTemperatureC`, `ambientTemperatureC`, `supplyVoltageV`, `loadTorqueNm`, `durationS`, `dtS`, `tolerances`, `numeric`, `event-order`, `event-time`, `event-value`, `event-threshold`, `render`, `effect`, `output`, `event`, `KPI`, `scientific`, `safe`, `recover`, `invalid`, `injection`, `perf`, `leaks`, `cleanup`, `hygiene N/A`, `calibrationRequired`, `validationRequired`, `notCertified`, `physicalValidation=false`; user-supplied `scenario.uncertainty` only, `measured=false`, `independent=false`, `expertReview=false`, `calibration.measured=false`, `calibration.independent=false`, `calibration.expertReview=false`, `uncertaintyBudget.components` `value=null`, `source="not_provided"`, `measured=false`, `reason`, no invented + no real measurement + no calibration data + no physical validation. Missing independent measurement + expert validation + physical validation + real-world accuracy + calibration + uncertainty verification + certification + external validation + safe + quality + hygiene + scientific + physical + regulated approval remain; no claim `calibrationStatus="validated"`, `calibrationRequired=false`, `validationRequired=false`, `notCertified=false`, `physicalValidation=true`, `measured`, `independent`, `expertReview`, `source`, `method`, `conditions`, `version`. `O5` no certification + independent reproduction. `format="verko/1"`. No expansion.
- [ ] O3: No physical action or physical safety validation; real motor stop + emergency-stop + overcurrent + overheat + safe thresholds require hardware + safety + expert + measurement validation.
- [ ] O4: No hygiene checks because hygiene N/A for motor MVP; no food / chemical / biological hygiene or HACCP claim.
- [ ] O5: No certification + no real-world accuracy claim + no independent reproduction + no known P0/P1 release claim; verification-level checks + review + OK are not external validation.
- [ ] O6: CD scaffold only; actual deployment targets + secrets + environments + approvals + artifacts + rollback + canary + monitoring + release pipeline remain unconfigured + unverified.
- [ ] O7: CI verified locally + scaffold; PR + remote CI run + protected review + code-owner approval + branch sync + issue hygiene + community update re-test remain to verify after push.
- [ ] O8: No LICENSE chosen; no CODE_OF_CONDUCT + CHANGELOG + SUPPORT + SBOM + backup + retention + release verification + external legal review yet.
- [ ] O9: Full Verko scope in core + prototyping + repository specs remains future; MVP is restricted to motor overcurrent + overheat + safe-stop + prototype→implementation parity + 3D + 4D replay.
