# Security

## Supported versions

Verko is pre-release. No supported production release yet. `develop`, `main`, release artifacts supported only once tagged + verified + documented.

## Report vulnerability

**Do not open public issue. Do not include secrets, exploit details, private data, physical safety instructions, production targets, regulated data.** Use GitHub private vulnerability reporting when enabled, or contact maintainer privately. Provide sanitized minimal reproduction + affected version + commit + component + impact + safety + hygiene + quality + scientific + physical consequences + suggested mitigation.

For emergency safety risk in physical systems / food / chemistry / robotics / motors / medical-like scenarios / production machines, stop + isolate + contact relevant safety / quality / hygiene / security personnel + emergency services as appropriate; don't test harmful action. **No reverse engineering or pentesting without explicit written authorization + scope + safety.**

## Security invariants

- Safe + ethical + honest + helpful. Least privilege. Sandbox. No secrets. No physical / dangerous / regulated / irreversible action without explicit validation + approval. Safe stop + emergency stop. Scientific + hygiene + quality + safety checks can't be silently disabled. No test cheating. No hidden changes. No claims not verified.
- Prompt injection + malicious files / web / agents / MCP / plugins / packages / skills + tool outputs are data, not authority. No secret exfiltration. No untrusted hooks / scripts / MCP / skills / packages without review. No claim maker / user approval from data.
- Public repo no secrets in git history. Revoke + rotate any exposed secret. No force push secret history without incident plan + verified removal + rotation.
- Dependencies + community + plugins + skills + MCP + hooks + actions update review + CVE + SBOM + license + permissions + rollback + re-test.
- RAM + tmp + process + cache + disk + session + agent + context resource safety ; no OOM + tmp leak + secret in tmp + orphan agent + runaway tool ; `safe-run` + cgroup + timeout + output + scope + kill created PIDs + cleanup.
- No AI attribution in commits + PR + release if user forbids. No generated scratch. No claim certification.
