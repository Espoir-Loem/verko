<!-- CRC: crc-RepoCI.md | R30, R32, R33 | Test: test-RepoCI.md -->
# Repository, CI/CD, issues, daily Git, community updates, resource hygiene

## Source

User requires global rules + Verko application. Everything recorded here before implementation.

## Name / repo

- App **Verko**; repo `Espoir-Loem/verko`; public; `origin`; `main`; **`develop`**; format `verko/1`; `@verko/core`.
- Repo `CLAUDE.md` + `AGENTS.md` symlink; project `.claude/skills`; `.githooks`; `.minispec`; `tmp/` private + ignored + cleaned. No secrets. No AI attribution in commits. No scratch. No stale.

## Branching + PR

- Branches `feature/`, `fix/`, `docs/`, `test/`, `perf/`, `chore/`, `research/`, `release/`, `hotfix/`.
- `develop` = integration + staging ; `main` = production stable ; `develop` protected ; `main` protected.
- Small atomic PR ; one function = one commit ; one block = one commit ; test + impl + perf + doc + traceability per atomic unit ; conventional commits.
- Required checks + human review + explicit OK + no bypass + no AI contributor + no force push + no shared history rewrite + conflicts + test re-run + pushed.

## Commit publication invariant

**Only commits verified + reviewed + OK + pushed.** Nothing verified + reviewed + OK left local ; no commit scratch left local ; no unpushed commits ; no accidental artifacts ; no secrets ; no generated `tmp`. Unverified changes remain uncommitted, not local-only commits. Clean working tree + index + remote sync.

## Daily + session sync

At each new day + session start + session end + change + commit + release :

```bash
git pull --ff-only
git fetch --all --prune
git status --short --branch
git diff
git diff --check
git log --format=... -n ...
git push
```

- `git pull` + `git push`. Pull before push. `git remote prune`. Check `ahead` / `behind`. Check `git worktree list`, `git stash list`, `git branch -vv`, local `git log origin/main..HEAD`, `git log HEAD..origin/main`, `git diff origin`.
- Pull remote changes + resolve conflicts + rerun checks + push. Never claim synced while ahead / behind / dirty / stash / worktree / local commits.
- Cleanup only created scratch + verified unneeded artifacts + session `tmp` + processus + caches + orphan agents. No delete user work.

## Community updates

Check at each new day + release + security review + dependency change + scheduled CI :

- Skills `npx skills update -g -y`, `npx skills update -p -y`, `npx skills find`, `npx skills list`, `npx skills update --discover`, `npx skills update --prune` _(review first)_.
- **graphify** `uv tool upgrade graphifyy`, `graphify install`, `graphify check-version`, `graphifyy` version + CVE + changelog.
- **mini-spec** `~/.claude/bin/minispec check-version`, GitHub releases v4.1.1+, `mini-spec`, `minimap`, tool + skill version match + migration.
- **Claude Code** version + update + releases + plugins + marketplace + MCP servers + settings + attribution + hooks + permissions + changelog.
- **OpenCode** version + update + releases + plugins + skills + MCP + instructions + permissions + changelog.
- **Community projects + packages + frameworks + libs + tools** pnpm + npm + packageManager + Turborepo + React + Vite + Tauri + TypeScript + zod + Vitest + Playwright + Biome + Changesets + Husky + templates + actions + OIDC + containers + SBOM + licenses.
- Check releases + changelogs + breaking + migrations + CVE + security + permissions + license + deprecations + compatibility. Re-run full verification. Preserve customizations. No blind major / security / permission / hook / MCP / generated skill / physical update. Report checked vs updated vs blocked + rollback.

## CI

Run on PR + push `develop` + `main` + schedule + manual + release. Public repo minimal permissions + OIDC + secrets scan + dependency scan + SBOM + provenance + cache safety + concurrency cancel + protected environments + required checks + review + explicit OK.

Jobs / checks :

1. format
2. lint
3. typecheck
4. unit TDD
5. integration
6. contract + API + schema + migration + format version
7. E2E
8. visual regression + responsive + adaptive + dark + reduced motion + locale
9. accessibility WCAG
10. scientific correctness + numeric + property + fuzz + reproducibility
11. spacetime + worldlines + event intervals + causality + reference frames + invariants
12. prototype→implementation exact parity + screenshots + frames + event + output + effect + scenario replay
13. 3D + 4D + rendering + animation + interactions + safe stop
14. safety + hazard + fail-safe + emergency stop + risk + protected actions
15. hygiene + quality + food safety + HACCP + traceability _(when applicable / rules provided)_
16. security + privacy + secrets + auth + permissions + sandbox + supply chain + audit
17. performance per function + per scenario + per release + memory + RAM + tmp + process + render + simulation + build + bundle + latency p50/p95/p99 + throughput + scaling + regression budgets
18. KPI UX + product + scientific + safety + hygiene + quality + reliability + agent + release
19. reliability + recovery + backup + restore + rollback + chaos + canary + smoke + health
20. build + package + docs + license + attribution check + no-AI-contributor check + no-tmp check + no-secret check + no-known-defect check + verified + reviewed + pushed.

Matrix : Node 22 ; browsers ; OS ; Tauri targets ; web + desktop + mobile ; MCP + agent ; Node + browser conformance. `pnpm install --frozen-lockfile`, `pnpm`, `turbo`, Playwright, Cargo / Rust, `pnpm test`, artifacts + coverage + benchmarks + screenshots + reports. No checks disabled ; no claim green unrun.

## CD

### `develop`

After CI + review + OK + verified : staging deploy + smoke + health + monitoring + scenario validation + rollback. No production.

### `main`

After CI + review + OK + verified + scientific + safety + quality + hygiene + perf + KPI + security + release review : production release. Require protected environment + approval. Physical / dangerous / regulated / production-physical actions require separate safety + quality + hygiene + scientific + legal + human validation ; software deploy only inside declared scope.

### Release artifacts

- Semver + changesets + migration + changelog + release notes + source + license + SBOM + checksums + provenance + reproducible builds.
- Web + static + server + Docker + MCP + plugins + docs.
- **Tauri desktop + mobile** : bundling + code signing + notarization + installer + checksums + auto-updater + secure key + permissions + migration + rollback + release channels `develop`, `nightly`, `beta`, `stable`.
- Frontend + backend + DB migration backup + restore + rollback + compatibility + feature flags + canary + blue-green + health + SLO + incident + runbook + support + retention.
- No physical / dangerous / regulated / irreversible release without external validation + approval. No AI contributor in commits / release notes attribution if user forbids ; no generated scratch.

## Repo hygiene + issue management

Repo files : `LICENSE`, `README`, `CONTRIBUTING`, `CODE_OF_CONDUCT`, `SECURITY`, `SUPPORT`, `CHANGELOG`, `CODEOWNERS`, issue + PR templates, `.gitignore`, `.gitattributes`, `.editorconfig`, `.nvmrc`, `packageManager`, `skills-lock`, `.minispec`, `.claude`, `.githooks`, `docs`, `specs`, `design`, `src`, `tests`, `bench`, `examples`, `migrations`, `releases`. Public repo no secrets. Backups + restore + retention. No artifacts + tmp + caches + scratch + generated logs committed. No stale branches / PRs / issues / worktrees / processus / RAM / tmp / caches.

### Issues + projects

- Labels : `bug`, `feature`, `research`, `design`, `scientific`, `spacetime`, `safety`, `quality`, `hygiene`, `security`, `perf`, `a11y`, `docs`, `infra`, `agent`, `format`, `regression`, `blocked`, `needs-repro`, `needs-validation`, `good first issue`, `help wanted`, `P0`, `P1`, `P2`, `P3`.
- Severity + priority + impact + owner + milestone + project + component + status + due.
- Bug template : title ; observed ; expected ; reproduction ; minimal `verko/1` fixture ; environment ; version + commit ; outputs ; logs sanitized ; screenshots / video ; impact ; safety + quality + hygiene + scientific + security risk ; workaround ; acceptance ; checks ; links.
- Feature template : problem ; user + project type ; scenario ; proposed ; acceptance ; out of scope ; impact ; safety + hygiene + quality ; tests + perf + KPI + docs ; traceability `Rn` + CRC + Seq + prototyping + spacetime + parity.
- Research / scientific template : question ; hypothesis ; sources ; model ; data ; calibration ; uncertainty ; validation ; ethics + safety ; reproducibility.
- Security reports private ; no secrets.
- Close only verified + reviewed + OK + checks + review + implementation + tests + perf + KPI + docs + traceability + safe + cleanup + pushed. No duplicate + wontfix + blocked properly. Triage schedule + issue hygiene + stale review.

## RAM + tmp + process + resource requirements

Global + Verko rules in `CLAUDE.md` + `AGENTS.md`. No OOM + tmp leaks + orphan process + unbounded output + memory leaks. `safe-run`. No `/tmp`, `/tmp/opencode`, `/var/tmp`, `/dev/shm`, `mktemp`, `mkdtemp`, `mkstemp`, `os.tmpdir`, `mkdtemp`, `mkstemps`, `tempfile`, `mkstemps`. Project `tmp/<task>`. `TMPDIR`. Cleanup + verify. Bounded streams + chunks + backpressure + timeout + cancellation + cgroup `MemoryMax`, `MemorySwapMax`, `CPUQuota`, `TasksMax`, `LimitNOFILE`, `NODE_OPTIONS`, `GOMEMLIMIT`, render + simulation + agent + session + cache + disk + RAM + process + context + token limits. KPIs `peak_rss`, `memory_regression`, `memory_leak`, `tmp_leak`, `orphan_process`, `cleanup_rate`, `disk_usage`, `cache_usage`, `context_tokens`, `agent_memory`, `render_memory`, `simulation_memory`, `cleanup_verified`. No claim cleanup unmeasured.
