# Motor Dashboard

**Requirements:** R24, R25, R26, R27, R28, R29

**Sources:** `crc-App.md`, `crc-MotorView.md`, `crc-MotorKpi.md`, `seq-motor-safe-stop.md`

## 1. Project launcher

```text
+------------------------------------------------------+
| Verko / Moteur                                       |
| [+ Nouveau projet motor] [overheat + safe-stop]      |
+------------------------------------------------------+
```

- 1.1 `[+ Nouveau projet motor]` creates project from template.
- 1.2 `[overheat + safe-stop]` selects `overheatOvercurrentSafeStopScenario`.
- 1.3 Project name field + recent projects + status safe + quality + checks + safe-stop.

## 2. Scenario panel

```text
+------------------------------------------------------+
| Paramètres                                           |
| Alimentation V       [12]                            |
| Charge Nm            [0.5]                           |
| Courant max A        [3]                             |
| Température max C    [45]                            |
| Durée s              [10]                            |
| Safe-stop            [x]                             |
| [Lancer] [Reset] [Replay]                            |
+------------------------------------------------------+
```

- 2.1 supplyVoltageV control.
- 2.2 loadTorqueNm control.
- 2.3 maxCurrentA control.
- 2.4 maxTemperatureC control.
- 2.5 durationS control.
- 2.6 safeStop toggle.
- 2.7 run + reset + replay + invalid + disabled + loading + recovery.

## 3. 3D + 4D motor scene

```text
+------------------------------------------------------+
| 3D motor rotor + shaft + casing + load               |
| speed=... current=... temp=... safeStop=...          |
| [timeline scrub slider 0 ------------ duration]      |
| events: overcurrent, overheat, safe-stop             |
+------------------------------------------------------+
```

- 3.1 3D rotor render + animation + responsive.
- 3.2 rotorAngle + speed + current + temperature + power + efficiency.
- 3.3 safeStop + safe state + safeStopReason.
- 3.4 4D replay + time scrub + event + snapshot + keyframes + output + effect.
- 3.5 reduced motion + keyboard + focus + labels + contrast + screen reader.

## 4. Outputs + checks + KPI + report

```text
+------------------------------------------------------+
| Vitesse Courant Temp Puissance Efficacité            |
| Evenements Overcurrent Overheat SafeStop             |
| Checks scientific safety quality hygiene-N/A         |
| KPI peaks + event counts + safeStop + parity         |
| [Rapport] [Exporter JSON] [Copier]                   |
+------------------------------------------------------+
```

- 4.1 speedRpm output.
- 4.2 currentA output.
- 4.3 temperatureC output.
- 4.4 powerW output.
- 4.5 efficiency output.
- 4.6 event output + event order + event time + event threshold + event value.
- 4.7 checks + safe + status + render + effect + output + conditions + tolerance.
- 4.8 KPI + report + `physicalValidation=false`, `not certified`, `calibrationRequired`, `validationRequired`.
- 4.9 prototype + implemented + parity diffs + tested scenario.
- 4.10 no physical action + no AI slop + no AI-looking character/effect + no invented + no faux.

## 5. Responsive + accessibility

```text
desktop: 2 columns ; tablet: stacked ; mobile: accordion + sticky status + safe stop
```

- 5.1 responsive + adaptive + safe area + keyboard + screen reader + focus + contrast + reduced motion + dark + locale + error + empty + safe + recovery.
