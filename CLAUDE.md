# Verko

## Projet

Verko : scientific prototyping + simulation + spacetime + exact prototype→implementation parity. **UI/docs français ; code + format + API anglais.** TypeScript strict ; pnpm + Turborepo ; Node 22 LTS ; no DOM in `@verko/core` ; format `verko/1` ; mini-spec `specs/` + `design/` ; quality + safety + hygiene + scientific correctness.

## Temporaires

- **Global + projet** : jamais `/tmp`, `/tmp/opencode`, `/var/tmp`, `/dev/shm`, `mktemp`, `os.tmpdir`, `mkdtemp`, `mkstemp`, `tempfile`, `mkstemps`. Temporaires = `tmp/` privé projet ; sous-dossiers `tmp/<task>/` ; `.gitignore` `tmp/`.
- `TMPDIR`, `TEMP`, `TMP` outils = `tmp/<task>` ; pas `/tmp`. `mktemp` seulement avec template `mktemp -d "tmp/<task>.XXXXXX"` si autorisé ; sinon `mkdir`.
- **Cleanup** tout ce qui n'est plus nécessaire, ne pas supprimer l'existant ; pas `rm -rf` large ; vérifier `realpath` sous `tmp`. Pas secrets.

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
12. **Repo** : `Espoir-Loem/verko`, `origin`, `main`, public. No force push. No unrelated change. No physical / dangerous / regulated action without validation + approval.

## Agents

Claude Code + OpenCode + Claude + MCP agents may work only within granted scope + checks + permissions. Skills in `.claude/skills`. Shared global skills `~/.claude/skills`. `AGENTS.md` + `CLAUDE.md` parity. No hidden changes. No claims not verified. No physical actions.

## Commands *(to create ; not claimed green)*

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
pnpm test:perf
pnpm test:kpi
pnpm build
```
