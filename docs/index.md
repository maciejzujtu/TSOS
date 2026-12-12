# TSOS documentation map

TSOS is a Node.js TypeScript SDK focused on UJ today, with a plan to support other USOS universities. Keep installation URLs configurable and shared behavior portable; verify other deployments before claiming support. This repository contains the SDK, not a student application or hosted service.

Read the row relevant to the task, then load only the needed service and source sections.

| Task | Start here | Code and verification |
| --- | --- | --- |
| Use the SDK | [README](../README.md), [public API](api.md) | `src/index.ts`, `src/client`, examples in README |
| Add or correct an endpoint | [Contribution rules](../CONTRIBUTING.md), [architecture](architecture.md), [USOS sources](references/usos.md) | `src/services/<module>`, `tests/services/<module>*.test.ts` |
| Find uncovered paths | [Endpoint inventory](remaining-endpoints.md) | `scripts/audit-endpoints.mjs`; anonymous metadata requests |
| Change transport, auth, encoding, or errors | [Architecture](architecture.md), [USOS sources](references/usos.md) | `src/core`, `tests/core`; use injected fetch |
| Change service exposure or exports | [Architecture](architecture.md), [implementation plan](implementation-plan.md) | `src/client`, `src/index.ts`, `tests/client`, package smoke test |
| Research an upstream contract | [Research policy](research-policy.md), [USOS sources](references/usos.md) | Official UJ reference and `apiref/method`; ignored `.agent-cache/docs/` |
| Check dependencies, commands, or packaging | [Toolchain](references/toolchain.md), [contribution checks](../CONTRIBUTING.md#checks) | `package.json`, lockfile, TypeScript configs, CI workflows |
| Start or hand off a task | [Task template](agent-task-template.md) | Existing `docs/tasks/<module>.md`; create notes only for actual work |
| Understand prior expansion or known gaps | [Expansion record](tasks/endpoint-expansion.md), [contract corrections](tasks/contract-fixes.md), [contract gaps](api.md#contract-details-and-upstream-gaps) | Dated evidence; recheck the affected contract |

## Current scope and evidence

- UJ is the current implementation and contract reference. Other installation constants are conveniences, not evidence of tested compatibility.
- The 2026-12-01 expansion is complete. Its [implementation plan](implementation-plan.md) preserves module ownership and historical batches; it is not an outstanding feature list. Select a current requested behavior or new upstream gap before starting work.
- On 2026-12-12, anonymous UJ metadata still lists 593 methods and reports machine version `7.3.1.1-0`. A fresh comparison against local literal definitions found 593 matches, zero missing and zero local-only paths. This checks paths, not all response contracts or account permissions.
- Existing unresolved response shapes remain documented in the API reference. Do not silently turn an upstream ambiguity into a guessed model.

## Harness capabilities

Configured: short [agent entry point](../AGENTS.md), task routing, architecture and contributor rules, reviewed references, ignored raw documentation cache, endpoint audit, offline tests, and CI checks.

Manual: choosing relevant sections, retrieving documentation, updating the cache manifest, verifying served versions, and checking documentation links. No automatic documentation search router, cache refresher, freshness validator, or documentation-link CI job is installed. No documentation MCP is required or assumed available.
