# Endpoint expansion execution roadmap

## Scope and baseline

The 2026-12-01 live UJ audit confirms 593 published methods, 295 existing TSOS definitions, and **298 remaining methods across 28 modules**. Implement all 298, including the nine deprecated methods as explicitly marked compatibility wrappers. This task supersedes their earlier deferral in the design baseline. Preserve the existing 295 methods and client interfaces.

The [implementation plan](../implementation-plan.md) defines public names and client placement. The [architecture](../architecture.md) and [contribution rules](../../CONTRIBUTING.md) govern every addition. Endpoint definitions alone are insufficient: completion includes real methods, precise contracts, useful tests, client/root exports, and API documentation.

## Ownership and delivery order

| Workstream | Modules | Missing methods | Owner |
| --- | --- | ---: | --- |
| Core integration and student/catalog services | attendance, crstests, cards, credits, geo, guide, surveys, adm_documents, csgroups, committees, internships, apistlog, plctests | 77 | Lead agent |
| Mobility and administrative documents | mobility, emrex, pit, oauth2, statements | 64 | Mobility agent |
| Meetings and messaging | meetings, mailclient, mailing, fileshare, blobbox | 77 | Messaging agent |
| Housing and institutional workflows | housing, slips, prgroups, facperms, instaddr | 80 | Institutional agent |

Each worker owns one of its modules at a time: `src/services/<module>/**`, `tests/services/<module>*.test.ts`, optional module-specific fixtures, and `docs/tasks/<module>.md`. The lead owns shared core/client files, root exports, shared types, package configuration, client tests, API documentation, and the final coverage refresh. Workers must report transport gaps before inventing local HTTP workarounds.

## Execution gates

1. **Contract review:** inspect complete live `apiref/method` metadata and official reference for every assigned method. Record checked date and links. Review actual arguments, defaults, result fields, nullable/partial shapes, JSON-string parameters, bodies, uploads/downloads, authentication, and deprecation. General USOS rules permit GET and POST; choose POST for mutations and verify body-specific constraints.
2. **Module delivery:** implement the four established module entry files; use `types/` feature folders for large models. Keep literal definitions in root `endpoints.ts` and tests discoverable by the current flat glob. Add concise beta/deprecation comments and meaningful constraint comments, matching established style.
3. **Worker verification:** run focused tests and typecheck. Deliver an exact class/property/export handoff, contract issues, API method reference rows, and actual test results. A worker delivery is ready for integration, not yet complete.
4. **Lead review:** inspect parameter and result types, credential forwarding, serialization and binary/body contracts; resolve exported-name conflicts; wire BaseClient/AdminClient/UserClient as designed. Add cross-module client, authentication, and transport checks where needed.
5. **Final verification:** run typecheck, full tests, build, pack check, and installed-package smoke test. Refresh the live audit and independently verify every new endpoint is reachable through a typed public method. Coverage must account for all current methods or explicitly identify any externally blocked contract.

## Constraints

No live endpoint mutations, real credentials, `.env` reads, automatic mutation retries, source-wide formatting churn, publishing, or breaking signature changes. Do not inflate coverage with unused definitions, placeholders, invented return models, or generic unknown responses where upstream documents a concrete shape. Keep ambiguous upstream details visible in the affected module's handoff and progress on independent methods.

## Final status

Completed and integrated on 2026-12-01: all 298 baseline methods have definitions, callable public wrappers, reviewed contracts, module tests, API documentation, and client/root integration. Nine deprecated methods are retained and explicitly marked. Twenty-six new services join the existing attendance and course-test extensions; larger domains use model/request feature folders.

Independent cross-review verified wire arguments, auth metadata, body/download handling, result models, and shared integration. It found and corrected primary-only selector restrictions, missing custom-group reference fields, unsupported search fields, and undocumented response-shape assumptions. Typed selector regression checks preserve those corrections.

| Check | Result |
| --- | --- |
| `npm run typecheck` | Pass |
| `npm test` | 127 checks pass, zero failures |
| `npm run build` | Pass |
| `npm run pack:check` | Pass |
| `npm run test:package` | Installed-package smoke test passes, including new root exports and client methods |
| Project Prettier configuration | 211 touched code/test files pass formatting checks; no dependency added |
| `npm run audit:endpoints -- --write` | 593/593 published methods defined; zero missing and zero local-only paths |
| Independent index/contract checks | All 298 added methods have callable source mappings, documented references, and reviewed authentication metadata |

Tests use metadata snapshots, synthetic responses, and injected fetch. Live mutations and credentialed accounts were not used. The few unspecified upstream result representations remain explicitly unknown; see [contract details and upstream gaps](../api.md#contract-details-and-upstream-gaps). No package was published.
