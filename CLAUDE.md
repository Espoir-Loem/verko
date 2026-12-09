# Verko

## Projet

Verko : scientific prototyping + simulation + spacetime + exact prototype→implementation parity. **UI/docs français ; code + format + API anglais.** TypeScript strict ; pnpm + Turborepo ; Node 22 LTS ; no DOM in `@verko/core` ; format `verko/1` ; mini-spec `specs/` + `design/` ; quality + safety + hygiene + scientific correctness.

## Temporaires

- **Global + projet** : jamais `/tmp`, `/tmp/opencode`, `/var/tmp`, `/dev/shm`, `mktemp`, `os.tmpdir`, `mkdtemp`, `mkstemp`, `tempfile`, `mkstemps`. Temporaires = `tmp/` privé projet ; sous-dossiers `tmp/<task>/` ; `.gitignore` `tmp/`.
- `TMPDIR`, `TEMP`, `TMP` outils = `tmp/<task>` ; pas `/tmp`. `mktemp` seulement avec template `mktemp -d "tmp/<task>.XXXXXX"` si autorisé ; sinon `mkdir`.
- **Cleanup** tout ce qui n'est plus nécessaire, ne pas supprimer l'existant ; pas `rm -rf` large ; vérifier `realpath` sous `tmp`. Pas secrets.

## RAM + tmp + resources

- Apply global rules: no OOM, no tmp leftovers, no orphan processes, no unbounded reads/scans/outputs, no secret leaks, no unnecessary caches. `tmp/` project-private + `.gitignore` + per-task subdirs + cleanup + verify. `safe-run`. Check `free`, `df`, `ulimit`, `du`, `ps`, `git status`, `tmp`.
- **Memory per function** : peak RSS + allocations + leak check + bounded scaling + output + cleanup ; no claim without measurement. Streaming + chunks + backpressure + timeout + cancellation + cleanup. Close renderer + simulator + agent + MCP + browser + workers. Limits `ulimit` + cgroup `MemoryMax` + `MemorySwapMax` + `CPUQuota` + `TasksMax` + `Node --max-old-space-size` + render + simulation + agent + session + cache + disk.
- **Claude Code + OpenCode + community** : context + agents + tokens bounded ; compact ; no full repo ; graphify ; no unnecessary plugins / MCP / skills / hooks ; no AI attribution in commits. Skills + plugins + packages + community repos check updates + changelogs + security + license + breaking + tests + rollback. Preserve customizations.

## Git + CI/CD + repo + issues + delivery

- **GitHub flow** : repo `Espoir-Loem/verko`, public, `main` + **`develop`**, `origin`, `scratch` no. Branches `feature/`, `fix/`, `docs/`, `test/`, `perf/`, `chore/`, `release/`, `hotfix/`. PR small atomic ; protected `develop` + `main` ; `develop` staging ; `main` production. CODEOWNERS + review + required checks + no bypass + no AI attribution + no force push + no secrets. Conventional Commits.
- **Every commit verified + reviewed + OK + pushed.** Nothing local only, nothing scratch, nothing unpushed. One function = one commit ; one block = one commit. `git pull --ff-only` + `git fetch` + `git push` + pull/push each new day + session + change. `git status`, `git diff`, `git log`, ahead/behind, worktrees, stash, stale, cleanup. Check community updates.
- **CI** : format + lint + typecheck + unit + integration + e2e + visual + scientific + spacetime + parity + safety + hygiene + quality + accessibility + security + secrets + SBOM + license + perf per function + KPI + build + docs + migration + reliability + reproducibility + cross-platform + Node + browser + Tauri + mobile + web + MCP + agent + 3D / 4D + render + safe stop. `pnpm install --frozen-lockfile`, cache, `pnpm`, Turborepo, matrix, Playwright, Cargo, OIDC. Required checks + review + OK.
- **CD** : `develop` staging + `main` production ; verified + reviewed + OK ; release automation + changesets + semver + migration + backup + rollback + canary + blue-green + health + smoke + monitoring + SLO + incident + runbook ; web + Tauri + mobile + MCP + plugins + docs ; signing + notarization + checksums + provenance + SBOM + GitHub releases + auto-updater ; protected environments + secrets + least privilege + approvals ; **no physical / dangerous / regulated action**.
- **Repo** : LICENSE + README + CONTRIBUTING + CHANGELOG + SECURITY + CODE_OF_CONDUCT + CODEOWNERS + templates + `.gitignore` + `.gitattributes` + `.editorconfig` + `.nvmrc` + `packageManager` + `skills-lock` + `.minispec` + `.claude` + `.githooks` + tmp + artifacts ; protect secrets ; no generated scratch ; no stale ; backup + restore + retention.
- **Issues** : issue + PR templates ; labels ; `bug`, `feature`, `research`, `design`, `scientific`, `spacetime`, `safety`, `quality`, `hygiene`, `security`, `perf`, `a11y`, `docs`, `infra`, `agent`, `P0`, `P1`, `P2`, `P3`, `blocked`, `needs-repro`, `needs-validation`, `good first issue` ; triage ; owner ; milestone ; project ; reproduction + expected + actual + environment + evidence + acceptance + risk + checks ; links `Rn` + CRC + Seq + tests + commits + PR ; security private ; close only verified + reviewed + OK + pushed + checks + KPI + docs + cleanup ; no secrets.

## Mandatory workflow

1. Invoke **mini-spec** then **minimap** before any code.
2. Spec → Requirements → Design → Implementation → Simplification → Gaps → optional docs. No unanchored feature.
3. **TDD** : test rouge → minimal green → refactor → simplify → re-test → verify. No test cheating.
4. **SOLID + KISS**. Simplest correct. Dependency inversion for `Simulator`, `Renderer`, `Storage`, `Exporter`, `Agent`, `Validator`.
5. **Atomic delivery** : every change = atomic commit + push GitHub. One function = one commit ; one block = one commit. No red commits. Conventional Commits.
6. **Verification** : format + lint + typecheck + unit + integration + e2e + visual + scientific + accessibility + security + perf + KPI + build. Never claim unrun checks.
7. **Performance per function** : benchmark wall + CPU + memory + allocations + p50/p95/p99 + throughput + scaling + baseline + budget + regression + correctness ; no unmeasured perf claim.
8. **KPIs** : UX + product + scientific + quality + safety + hygiene + reliability + agent + performance + release ; privacy + provenance + baseline + target + owner + dashboard.
9. **Quality** : flawless design + no known defects + responsive + adaptive + 3D / 4D / spacetime + accessibility + reduced motion + keyboard + screen reader + safe states + error + empty + loading + recovery ; scientific honesty + calibration + uncertainty + reproducibility + safety + hygiene.
10. **No AI slop / no AI-looking character/effect**. No generated placeholder, faux result, mascot, gimmick, slop, invented data. AI agents (Claude, Claude Code, OpenCode, MCP…) allowed only explicit verified integrations.
11. **Git attribution** : human commits only. No `Co-Authored-By`, `Co-authored-by`, `Assisted-by`, `Generated-with`, `Generated-by`, Claude, Claude Code, OpenCode, ChatGPT, Copilot, Cursor, Codex, Gemini, Aider, AI, Bot, Assistant trailers or footers. No secrets. `.githooks/commit-msg`.
12. **Repo** : `Espoir-Loem/verko`, `origin`, `main`, `develop`, `feature/*`, protected + public. No force push. No unrelated change. No physical / dangerous / regulated action without validation + approval.

## Agents

Claude Code + OpenCode + Claude + MCP agents may work only within granted scope + checks + permissions. Skills in `.claude/skills`. Shared global skills `~/.claude/skills`. `AGENTS.md` + `CLAUDE.md` parity. No hidden changes. No claims not verified. No physical actions.

## Commands

```bash
pnpm format
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm test:a11y
pnpm test:scientific
pnpm test:parity
pnpm test:safety
pnpm test:perf
pnpm test:kpi
pnpm test:render
pnpm test:reliability
pnpm test:reproducibility
pnpm test:migration
pnpm test:security
pnpm build
pnpm audit --audit-level=high
```

**Verified local** `format`, `lint`, `typecheck`, `test`, `scientific`, `parity`, `safety`, `kpi`, `perf`, `e2e`, `build`, `audit`. **Not claimed** separate `test:integration`, `test:visual`, full warning-level Biome clean, remote CI + review + release + physical + certification. **No checks unrun + claimed.**
