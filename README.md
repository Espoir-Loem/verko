# Verko

**Simulation scientifique + prototypage Figma-like + espace + temps + validation sécurité / hygiène / qualité, multi-projets, exact prototype→implementation parity.** Application UI + docs **français** ; code + format + API **anglais**.

**État : MVP `motor`, implementation + checks verified local.** Scénario `overcurrent + overheat + safe-stop`, `@verko/core`, `verko/1`, prototype→implementation parity + adaptive + **3D + 4D replay** + safe + KPI + responsive + accessibility + reduced-motion + scientific honesty. **Checks verts locaux** : format + lint(diagnostic-level=error) + typecheck + test + scientific + parity + safety + KPI + perf + E2E + build + `pnpm audit`. **Full Biome warnings** restants + Gaps + remote CI/PR + revue + release + physical + certification pending. **No known P0/P1** est affirmé sans review + external validation. Nom **Verko**; repo `Espoir-Loem/verko`, public ; `develop` + `main` ; branche `feature/motor-safe-stop-mvp` ; `origin`.

## Ce que Verko vise

- **Prototypage avancé** Figma + adaptive responsive + components + variants + tokens + interactions + animations + states + data + scenario testing + exact parity.
- **Screens** 2D + adaptive + **3D** + **4D** + **spacetime**.
- **4D** = 3D + temps. **Spacetime** = espace + temps dans le même monde canonique ; worldlines ; event intervals ; causalité ; reference frames ; replay + recompute ; classical / SR / GR / numerical relativity / custom selon module + validation.
- **Scientific simulation** reproductible ; hypothèses + unités + provenance + calibration + incertitude + limites + tests ; simulation vs mesure vs validation vs certification.
- **Project types** `mechatronic`, `robot`, `motor`, `electronic`, `food-chemistry`, `food-processing`, `chemistry`, `fluid-thermal`, `structural`, `scientific`, `spacetime`, `custom`.
- **Safety + quality + hygiene** checks transverses ; hazards ; risk ; safe stop + emergency stop + traceability + quality + hygiene + HACCP + regulated + expert validation.
- **Virtual-first** : scénarios dangereux / coûteux / interdits en logiciel + analyse risque avant validation physique contrôlée. **Aucune action physique / dangereuse / réglementée / irréversible** en étape 1.
- **AI agents** Claude + Claude Code + OpenCode + MCP + plugins etc. explicites + permissions + sandbox + audit + verified + reviewed + OK + pushed + no AI attribution in Git commits + no AI slop.
- **Product dashboard** ; multi-projet launcher + templates + scenarios + results + tests + KPI + issues + reports + history + recovery ; responsive + accessible + reduced motion + safe.

## Architecture prévue

```text
packages/core        @verko/core, pure TS, no DOM, format verko/1, schema + migration + validation + simulation + tests + exports
packages/render      adaptive 2D / 3D / 4D / spacetime renderer, not core DOM
packages/prototype   screens + scenes + interactions + timeline + design + scenario + implementation parity
packages/scientific  units + models + solvers + calibration + uncertainty + reproducibility
packages/safety      hazards + checks + hygiene + quality + safe stop + audit + regulatory
packages/mcp         MCP server + agent tools + permissions
apps/web             React + Vite + TypeScript
apps/desktop         Tauri 2
apps/mobile          adaptive mobile
apps/dashboard       project + KPI + issues + repo + safety + quality + hygiene
plugins/             domain modules + renderers + solvers + exporters + project types
```

No packages built in current repo. Mini-spec + repository infrastructure scaffold only.

## First deliverable

**Étape 1 `@verko/core`.** Shared scientific core + `verko/1` schema + migration + validation + registry + units + scientific scenario + test rules + prototype metadata + safety + quality + hygiene + exports + Node + browser conformance ; no DOM. Full app + render + MCP + CI/CD + physical + regulatory + certification + real-world validation by later phases.

**Exports** `verko/1`, JSON, CSV, SPICE, BOM, screenshots, video, scientific reports, prototype scenario + implementation test artifacts, SBOM when built. No unverified claims.

## Contribute + verify

Read [CONTRIBUTING](CONTRIBUTING.md), [specs](specs/index.md), [design](design) once requirements + design are created, [security](SECURITY.md). Mini-spec + TDD + SOLID + KISS. One function = one commit ; one block = one commit ; every verified + reviewed + OK change committed + pushed ; no local scratch ; no AI attribution. `tmp/`. No secrets.

```bash
git pull --ff-only
git checkout develop
git pull --ff-only
# feature + verified + reviewed + OK + pushed
git push -u origin feature/...
gh pr create
```

CI scaffold `.github/workflows/ci.yml`. CD scaffold `.github/workflows/cd.yml`. `develop` staging + `main` production + protected + verified + reviewed + OK + explicit approval. **Actual checks / CD not claimed** until `package.json`, checks, build artifacts, targets, secrets, environments, runs + rollback verified.

**Community** : check updates + changelog + breaking + CVE + license + migration + permission + test + rollback + push. **Resources** : no OOM + tmp + process + cache + memory + disk + context + secret leaks ; `safe-run` ; bounded streaming + timeout + cancellation + cleanup.

## Repo + issues

Templates `.github/ISSUE_TEMPLATE`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/CODEOWNERS`, `CONTRIBUTING`, `SECURITY`, `CODE_OF_CONDUCT` when created. Labels + triage + owner + milestone + project + priority + links `Rn` + CRC + Seq + test + PR + commit. No secrets.
