# Test Design: RepoCI

**Source:** crc-RepoCI.md

## Test: commit-msg rejects AI attribution + accepts feature mention

**Purpose:** `R33`.
**Input:** `Co-Authored-By`, `Co-authored-by`, `Assisted-by`, `Generated-with`, `Generated-by`, Claude Code, OpenCode, Claude, ChatGPT, Copilot, Cursor, Codex, Gemini, Aider, Assistant, Bot, AI trailers/footers; `feat(agents): support Claude Code and OpenCode`.
**Expected:** reject AI contributor attribution + generated-by + assisted-by + coauthor trailers ; allow explicit product feature mention `Claude Code` + `OpenCode` without attribution ; human author + committer only ; no AI contributor.
**Refs:** `.gitignore`, `CONTRIBUTING.md`, `specs/repository-management.md`
**Code:** `.githooks/commit-msg`, `.github/workflows/ci.yml`
**Fire alarm:** remove `Co-Authored-By` check, reject product mention, accept generated-by, `includeCoAuthoredBy=true` ; test red.
**Inject:** `.githooks/commit-msg`

## Test: CI invariants + verified checks + conditional app checks

**Purpose:** `R30`, `R31`, `R33`.
**Input:** `tmp`, `.tmp`, scratch, secrets, trailing whitespace, committed tmp, AI attribution, `package.json`, scripts `format`, `lint`, `typecheck`, `test`, `test:scientific`, `test:parity`, `test:safety`, `test:perf`, `test:kpi`, `build`, `test:e2e`.
**Expected:** repo invariants ; `git diff --check` + `git diff-tree` ; secrets + tmp + attribution + community + review + OK + pushed + verified + reviewed + format + lint + typecheck + tests + perf + KPI + scientific + safe + quality + repo + CI + CD + issue + no scratch + no secret + no process + no memory + no disk + no known P0/P1 + no AI + no scope creep.
**Refs:** `.github/workflows/ci.yml`, `specs/repository-management.md`
**Code:** `.github/workflows/ci.yml`
**Fire alarm:** skip check, allow failure `|| true`, commit tmp, secret, print secret matching content, disable hook ; test red.
**Inject:** `.github/workflows/ci.yml`

## Test: `develop` + `main` + `CD` + issues + repo + protection + community + verified synced delivery

**Purpose:** `R32`, `R33`.
**Input:** `develop`, `main`, `feature`, PR, CODEOWNERS, protections `Verify`, staging + production `vars.VERKO_*`, issues + templates + SECURITY + CONTRIBUTING + README + `.gitignore`, community updates.
**Expected:** `develop` staging + `main` production + `develop` + `main` protected + verified + reviewed + OK + pushed + pulled + no local + no remote + no stale + no scratch + no secrets + no force + no shared rewrite + no AI attribution + `npx skills` + `graphify` + `mini-spec` + Claude Code + OpenCode + MCP + plugins + pnpm + Actions + community check + changelog + breaking + CVE + license + migration + permissions + rollback + re-test + preserve customizations + verified + reviewed + OK + pushed + `git pull` + `git push`.
**Refs:** `specs/repository-management.md`, `.github/workflows/cd.yml`, `.github/CODEOWNERS`, `.github/ISSUE_TEMPLATE`
**Code:** `.github`, `.githooks`, `CONTRIBUTING.md`, `SECURITY.md`, `README.md`
**Fire alarm:** claim CD deployed, enable `VERKO_*`, add no-op + print instead of deploy, remove protection + review + checks + no-force + no-delete + CODEOWNERS + issues ; test red.
**Inject:** `.github/workflows/cd.yml`
