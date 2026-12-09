# MVP — Motor `overcurrent + overheat + safe-stop`, prototype→implementation parity

## Objectif + première release

Premier release **Verko MVP `motor`**, restreint. Full vision `specs/core.md` + `specs/prototyping.md` reste cible future, mais **ne conditionne pas ce MVP**.

Projet `motor`, scénario `overheatOvercurrentSafeStop`, **moteur DC simplifié calibrable**, **pas validation physique ni certification**.

**Utilisateur** : maker / ingénieur / étudiant / responsable qualité-sécurité qui veut tester un scénario de surcharge + surchauffe + arrêt sécurisé avant implémentation physique + comparer prototype + implémentation.

**Langage** : UI + docs français ; code + format + API anglais. TypeScript strict ; pnpm + Turborepo ; React + Vite ; Node 22 ; `@verko/core` pure no DOM ; zod ; Vitest ; Biome ; Playwright si runnable ; accessible + adaptive.

## Scénario + paramètres

- `format: "verko/1"` ; `projectType: "motor"` ; `motorType: "dc"`.
- `name`, `supplyVoltageV`, `loadTorqueNm`, `durationS`, `dtS`, `maxCurrentA`, `maxTemperatureC`, `ambientTemperatureC`, `safeStop`, `calibrationStatus`, `uncertainty`.
- Bounds + invalid input refusal + SI units + safe defaults + version + assumptions + limits.
- Safe stop **simulated only** ; `physicalValidation:false` ; no physical / dangerous / regulated action.

## Sorties + KPI + replay

- Snapshot outputs `timeS`, `speedRpm`, `currentA`, `temperatureC`, `powerW`, `efficiency`, `rotorAngleDeg`, `safeStopActive`, `stopped`, `overcurrent`, `overheat`.
- Events `overcurrent`, `overheat`, `safe-stop`, `safeStopReason`, event order + time + value + threshold.
- KPI `peakCurrentA`, `peakTemperatureC`, `peakSpeedRpm`, `peakPowerW`, `peakEfficiency`, `overcurrentCount`, `overheatCount`, `safeStopCount`, `safeStopTimeS`, `scenarioSuccess`, `scenarioDurationS`, `reproducible`, `physicalValidation`.
- Reproducible + seeded + versioned + snapshot + replay + snapshotAt + compare + report.
- UI adaptive dashboard ; **3D** rotor ; **4D** replay space + time ; controls ; outputs + events + checks + KPI + safe + status + report + history ; no known defects claim.

## Prototype→implementation exact parity

Same `verko/1` scenario + version + params + seed + dt + conditions + tolerance. Compare **state + output + event + order + timing + render + effect + safe-stop + scientific outputs**.

`checkMotorParity(left, right, tolerance?)`. Numeric tolerances explicit ; no silent divergence ; mismatch report + block. **Same tested result + effect prototype→implementation.** Real-world accuracy separate + calibration + measurement + uncertainty + expert + physical validation.

## Public API

```ts
export type MotorScenario
export type MotorSnapshot
export type MotorSample
export type MotorEvent
export type MotorResult
export type MotorKpis
export type MotorParityDiff
export function createMotorScenario(overrides?: Partial<MotorScenario>): MotorScenario
export function parseMotorScenario(input: unknown): MotorScenario
export const overheatOvercurrentSafeStopScenario: MotorScenario
export function simulateMotor(scenario: MotorScenario): MotorResult
export function stepMotor(state: MotorState, params: MotorParams, dtS: number, safeStop?: boolean): MotorStep
export function snapshotAt(result: MotorResult, timeS: number): MotorSnapshot
export function checkMotorParity(left: MotorResult, right: MotorResult, tolerance?: number): MotorParityDiff[]
export function motorKpis(result: MotorResult): MotorKpis
export function formatMotorReport(result: MotorResult): string
```
