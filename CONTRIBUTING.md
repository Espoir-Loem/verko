<!-- CRC: crc-RepoCI.md | R30, R33 | Test: test-RepoCI.md -->
# Contribuer à Verko

## Langue + noms

- UI + docs **français** ; identifiants code + format + API **anglais**.
- Projet **Verko**; repo `Espoir-Loem/verko`; paquet `@verko/core`; format `verko/1`; noyau `verko-core`.
- Stack prévue TypeScript strict ; Node 22 LTS ; pnpm + Turborepo ; zod ; Vitest ; Playwright ; Tauri 2 ; React ; Node + browser ; renderer adaptatif 3D / 4D / spacetime + scientific ; MCP + agents.

## Avant code

1. **mini-spec + minimap** mandatoires.
2. Spec `specs/` → `design/requirements.md` `Rn` → CRC + Seq + test + implémentation + traceability. **No unanchored feature.**
3. Spec item = exactly one requirement. `Rn` numéros permanents ; jamais renuméroter ; retire + replace.
4. Spec + design + requirements + code supersede ; pas de contradiction stale.

## TDD + qualité

```text
test rouge → minimal vert → refactor → simplification → re-test → checks
```

- **SOLID + KISS**. Petites unités ; responsabilité unique ; extensions ; interfaces minimales ; dépendances inversées ; pas complexité inutile.
- **Atomic commits** : one function = one commit ; one block = one commit. **Tout changement verified + reviewed + OK + pushed.** Pas local-only. Pas scratch. Pas commit rouge. No known defects.
- **Perf per function** + per scenario + per release : wall + CPU + memory + allocations + p50/p95/p99 + throughput + scaling + baseline + budget + regression + correctness. No claim sans mesure.
- **KPI UX + produit + scientific + safety + hygiene + quality + reliability + agent + perf + release.**
- **Prototype→implementation parity** : scenario replay + screenshots + frames + event + numeric + effect + adaptive + 3D + 4D + spacetime + safe stop + accessibility + tests + tolerances.
- **Scientific honesty** : assumptions + units + provenance + calibration + uncertainty + reproducibility + limits + validation. No invented data. No conflation simulation / measurement / validation / certification.
- **Safety + hygiene + quality** : no dangerous action + no regulated claim + no physical test without safety + quality + hygiene + scientific + legal + human validation.
- **Design** flawless + responsive + adaptive + keyboard + screen reader + contrast + reduced motion + dark + locale + empty + loading + error + invalid + disabled + recovery + no known defect + **no AI slop / no AI-looking character/effect**. AI agents allowed explicit verified feature.
- **No AI attribution** in commits : no `Co-Authored-By`, `Co-authored-by`, `Assisted-by`, `Generated-with`, `Generated-by`, Claude Code, OpenCode, Claude, ChatGPT, Copilot, Cursor, Codex, Gemini, Aider, AI, Bot, Assistant. Human author + committer. `.githooks/commit-msg`.
- **No secrets.** No secrets in logs + tmp + tests + docs + commits + messages + PR + issues + generated scratch. Public repo.

## RAM + tmp + ressources

- No `/tmp`, `/tmp/opencode`, `/var/tmp`, `/dev/shm`, `mktemp`, `mkdtemp`, `mkstemp`, `os.tmpdir`, `mkdtemp`, `mkstemps`, `tempfile`, `mkstemps`, system scratch. **Project-private `tmp/<task>/`.** `.gitignore` `tmp/`. `TMPDIR`, `TEMP`, `TMP`. Cleanup + verify. `safe-run`.
- No OOM + tmp leftovers + orphan processes + unbounded reads + output + scans + memory + disk + caches + agents + context + token. Streaming + chunks + backpressure + timeout + cancellation + limits + `ulimit`, `timeout`, cgroup `MemoryMax`, `MemorySwapMax`, `CPUQuota`, `TasksMax`, `LimitNOFILE`, `NODE_OPTIONS`, `GOMEMLIMIT`, render + simulation + session + agent + cache + disk + RAM + process. Kill only created PIDs. No `pkill`. No `killall`. No claim cleanup unmeasured.
- Check `free`, `df`, `ulimit`, `du`, `ps`, `git status`, `tmp`. No caches / downloads / processes / stashes / worktrees / scratch. Release when no longer needed.

## Git + GitHub + community + issues

```bash
git pull --ff-only
git fetch --all --prune
git checkout develop
git pull --ff-only origin develop
git checkout -b feature/...
# verified + reviewed + OK atomic commits
git pull --ff-only origin develop
git push -u origin feature/...
gh pr create ...
```

- Branches `feature/`, `fix/`, `docs/`, `test/`, `perf/`, `chore/`, `research/`. PR into **`develop`** ; releases **`develop` → `main`**. `main` production. Protected + CODEOWNERS + review + CI + explicit OK + no bypass.
- Conventional Commits. No force push. No shared history rewrite. No rewriting published history. No accidental artifacts.
- **Every new day** + session + change : `git pull`, `git push`, check ahead / behind + local + remote + branch + worktree + stash + tmp + process + cache + PR + issues + CI/CD.
- **Check community updates** : `npx skills update -g -y`, `npx skills update -p -y`, graphify, mini-spec, Claude Code, OpenCode, plugins, MCP, pnpm packages, Actions, community repos. Read changelog + breaking + CVE + license + migration + permissions + test + rollback. No blind updates. Preserve customizations + backups + rollback. Re-test + pushed.
- **CI** + **CD** required checks + review + verified + OK ; `develop` staging + `main` production ; no claim configured until actual files + remote + checks + targets + secrets + approvals verified.
- **Issues** : use templates ; triage + severity + priority + owner + milestone + project + reproduction + acceptance + links `Rn` + CRC + Seq + tests + PR + commits ; no secrets ; security private ; close only verified + reviewed + OK + pushed + checks + KPI + docs + cleanup.
- **Repo hygiene** : LICENSE when chosen + README + SECURITY + CODE_OF_CONDUCT + CHANGELOG + SUPPORT + SBOM + releases + backup + restore + retention. No stale + scratch + generated + secrets + tmp.

## Agents Claude Code + OpenCode + Claude + MCP

Agents allowed only within granted scope + checks + permissions + verified + reviewed + OK + pushed + cleanup. Mini-spec + TDD + SOLID + KISS + perf + KPI + no known defects + no AI slop + no AI attribution. No physical / dangerous / regulated / irreversible action without validation + approval. No test cheating. No claims not verified. No hidden changes. No scope creep. No secrets.

## Verification

```bash
pnpm format
pnpm lint
pnpm typecheck
pnpm test
pnpm test:integration
pnpm test:e2e
pnpm test:visual
pnpm test:a11y
pnpm test:scientific
pnpm test:spacetime
pnpm test:parity
pnpm test:safety
pnpm test:hygiene
pnpm test:quality
pnpm test:security
pnpm test:perf
pnpm test:kpi
pnpm build
~/.claude/bin/minispec validate
```

_Commands are contracts; don't claim green unrun. In current repo no app package checks are configured yet._
