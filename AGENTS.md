# Project instructions

Keep updates short, concrete, and organized around the next useful action.

- Start with [docs/index.md](docs/index.md); load the row relevant to the task. TSOS focuses on UJ now and plans to expand to other USOS universities.
- Follow [docs/research-policy.md](docs/research-policy.md) for documentation lookup, version checks, and the ignored source cache. Verified UJ sources are in [docs/references/usos.md](docs/references/usos.md).
- Follow [CONTRIBUTING.md](CONTRIBUTING.md) for code style, endpoint implementation, and checks.
- Read [docs/architecture.md](docs/architecture.md) and select one requested module or behavior slice. [docs/implementation-plan.md](docs/implementation-plan.md) records the completed expansion and module boundaries. Use [docs/agent-task-template.md](docs/agent-task-template.md) for scope and handoff notes.
- Keep one owner per module. When work is concurrent, coordinate shared client, root-export, common-type, and documentation edits through an integration owner; finish those changes yourself when working alone.
- Use [docs/remaining-endpoints.md](docs/remaining-endpoints.md) as the endpoint backlog. Refresh its generated inventory with `npm run audit:endpoints -- --write` when coverage changes.
- Verify endpoint contracts against the target installation's official USOS documentation. Endpoint names alone do not establish HTTP methods, response shapes, or permissions.
- Preserve public API compatibility. Keep changes focused on the requested service or behavior.
- Keep HTTP, OAuth, serialization, and error handling in `src/core`; service classes use `RequestExecutor`.
- Never use real credentials or live mutations in tests. Do not read `.env` for routine development or audits.
- Run the checks appropriate to the change listed in `CONTRIBUTING.md` before declaring it complete.
