# Project instructions

Keep updates short, concrete, and organized around the next useful action.

TSOS is part of USiOS: it produces the `tsos-sdk` seam that the Maius engine consumes. Follow [docs/agent/ORG_RULES.md](docs/agent/ORG_RULES.md) for the rules every USiOS agent shares and [docs/agent/WORKFLOW.md](docs/agent/WORKFLOW.md) for contracts, the gate and delegation. Both are kit copies from `autismllc/.github`: never edit them here.

- Run `node scripts/agent/agent-context.mjs` to list areas, or pass an area for its entry points, rules and checks.
- Delegated work runs under a contract (`node scripts/agent/agent-verify.mjs create ...`) and is done only when `node scripts/agent/agent-verify.mjs verify` passes. Run `npm ci` first.
- A change to the public exports is a `tsos-sdk` seam change: breaking ones need Maciej's approval and a semver major.

- Start with [docs/index.md](docs/index.md); load the row relevant to the task. TSOS focuses on UJ now and plans to expand to other USOS universities.
- Follow [docs/research-policy.md](docs/research-policy.md) for documentation lookup, version checks, and the ignored source cache. Verified UJ sources are in [docs/references/usos.md](docs/references/usos.md).
- Follow [CONTRIBUTING.md](CONTRIBUTING.md) for code style, endpoint implementation, and checks.
- Select one requested module or behavior slice. Use [docs/agent-task-template.md](docs/agent-task-template.md) for scope and handoff notes; existing client constructors define service placement.
- Keep one owner per module. When work is concurrent, coordinate shared client, root-export, common-type, and documentation edits through an integration owner; finish those changes yourself when working alone.
- Check endpoint coverage with `npm run audit:endpoints`. Add `-- --write` to save a report in the ignored `.agent-cache/docs/endpoint-audit.md`.
- Verify endpoint contracts against the target installation's official USOS documentation. Endpoint names alone do not establish HTTP methods, response shapes, or permissions.
- Preserve public API compatibility. Keep changes focused on the requested service or behavior.
- Keep HTTP, OAuth, serialization, and error handling in `src/core`; service classes use `RequestExecutor`.
- Never use real credentials or live mutations in tests. Do not read `.env` for routine development or audits.
- Run the checks appropriate to the change listed in `CONTRIBUTING.md` before declaring it complete.
