# Verko — index des specs

Racine de navigation. Chaque spec par feature pointe vers une capacité ; les summary specs miroitent sans porter de nouvelle exigence. La spec canonique prime.

## System: Verko Scientific Lab

- [MVP `motor` `overcurrent + overheat + safe-stop`, prototype→implementation parity](mvp-motor-safe-stop.md) — **premier release restreint** ; `@verko/core`, `verko/1`, `motorType="dc"`, scénario `overheatOvercurrentSafeStop`, outputs + events + KPI + replay + **3D + 4D** + safe-stop + exact tested parity + no physical validation ; pas food / robot / spacetime / GR / CD.
- [Calibration + incertitude `motor`](motor-calibration-uncertainty.md) — calibration provenance + `uncertaintyBudget`, scientific honesty, conditions + assumptions + limitations + reproducible + safe-stop + KPI + render + effect + output + event + parity ; no invented + no measured + no independent + no expert + no physical + no certified ; `physicalValidation=false`, `calibrationRequired`, `validationRequired`, `notCertified`, hygiene N/A.
- [Noyau + produit `verko/1`, simulation scientifique, sécurité/qualité/hygiène, dashboard, types de projets](core.md) — vision produit complète + premier livrable technique `@verko/core`, pure TS Node + browser ; périmètre construit par phases ; MVP `motor` canonique pour premier release.
- [Prototypage avancé adaptatif, 3D / 4D / spacetime, parité implémentation](prototyping.md) — screens adaptatifs ; scènes ; timelines ; worldlines ; event intervals ; causalité ; reference frames ; interactions ; scenario replay ; prototype `verko/1` source de vérité ; tests + tolérances + parité.
- [Delivery, Git + GitHub, TDD, atomic commits, SOLID/KISS, performance par fonction, KPI UX + produit](delivery.md) — tout changement commit + push ; une fonction = un commit ; un bloc = un commit ; aucun co-contributeur IA ; checks ; perf ; KPI.
- [Qualité Google + grands labs, scientific + safety + hygiene, design sans défaut, innovation vérifiée](quality-standards.md) — verification + validation + reproducibility + review + KPI ; no known defects ; no AI slop / no AI-looking character/effect ; calibration + uncertainty + physical + regulatory + human validation.
- [Agents IA intégrés Claude / Claude Code / OpenCode / MCP](ai-agents.md) — tools + permissions + sandbox + audit + verified parity + scientific + safety + KPI ; no AI attribution in Git commits.
- [Repo + GitHub + `develop` + CI/CD + issues + daily sync + community updates + resource hygiene](repository-management.md) — public repo `Espoir-Loem/verko` ; `main` + `develop` ; protected + reviewed + verified + OK + pushed + pull + cleanup ; global rules + Verko.

## Summary specs

_(aucune pour l'instant)_

## Cross-cutting themes

- **Traceability** — chaque design artifact pointe vers un item spec + `Rn` ; chaque code file porte un commentaire `CRC` / `Seq` / `Rn` quand le mapping existe ; résultats scientifiques relient hypothèses, données, modèle, version, scénario, checks.
- **No hidden scope** — rien n'est ajouté sans item spec puis requirement puis design. Scope plein vs périmètre étape 1 distingué.
- **Shared core** — noyau sans DOM, même logique Node + browser + futurs web/Tauri/mobile/MCP/plugins.
- **Format versioning** — `verko/1`, migrations explicites, tests fixtures.
- **Language** — UI/docs français ; code + format + API anglais.
- **Verification** — format, lint, typecheck, tests avant « fini ».
- **Scientific honesty** — simulation vs mesure réelle ; calibration ; incertitude ; limites ; reproductibilité ; pas de certification inventée.
- **Safety / Quality / Hygiene** — checks transverses ; risk analysis ; safe stop ; danger blocking ; HACCP / hygiene / regulatory checks quand les règles sont fournies.
- **Virtual first** — scénarios dangereux / coûteux / interdits en logiciel avant validation physique contrôlée ; aucun contrôle physique automatique en étape 1.
- **Project types** — `mechatronic`, `robot`, `motor`, `electronic`, `food-chemistry`, `food-processing`, `chemistry`, `fluid-thermal`, `structural`, `scientific`, `spacetime`, `custom`.
- **Multi-project dashboard** — launcher ; templates ; live simulation ; tests ; alertes ; rapports ; historique ; audit.

## In-flight migrations

_(aucune)_

## Deleted

_(aucune)_
