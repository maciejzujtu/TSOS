# Modular endpoint implementation plan

Status: the original endpoint expansion was completed on 2026-12-01. This document preserves module boundaries and the original delivery design. Use the [current inventory](remaining-endpoints.md) and [documentation map](index.md) for new work.

Implement one upstream module at a time using the [architecture](architecture.md) and [agent task template](agent-task-template.md). The [endpoint inventory](remaining-endpoints.md) defines the exact missing paths and authentication metadata; the table below assigns their module boundaries, public names, and delivery slices.

This design uses the 2026-11-30 inventory: **298 missing paths in 28 modules**, comprising **289 nondeprecated paths** and **9 deprecated paths**. Counts below describe that baseline, rather than task completion. The delivery order is a default; a concrete consumer need can move an independent module earlier.

The [2026-12-01 execution](tasks/endpoint-expansion.md) includes all nine compatibility wrappers and completes the baseline below. Use the refreshed inventory for newly added upstream methods.

## Work packages

`BaseClient` means the property is inherited by `UsosClient`, `UserClient`, and `AdminClient`; individual operations still enforce their own authentication requirements. `AdminClient` means the new service is attached only there. For existing modules, keep current public names.

### Wave 1 Complete existing services

| Module | Current missing | Legacy missing | Public surface | Delivery slices |
| --- | ---: | ---: | --- | --- |
| `attendance` | 11 | 0 | `UserClient.attendance` / `AttendanceService` | Version 2 list, group, and user lookups; summaries and student attendance; creation, deletion, and batch updates. Preserve all existing methods. |
| `crstests` | 1 | 0 | `BaseClient.crstests` / `CrstestsService` | Add `test_algorithm` with its verified algorithm input/result contract and validation. |

These tasks have no new-service integration dependency. Review attendance selectors and versioned response models rather than assuming the old and new endpoints have identical contracts. Keep `test_algorithm` inside the course-test module rather than introducing a generic algorithm executor.

### Wave 2 Student and campus information

| Module | Current missing | Legacy missing | Public surface | Delivery slices |
| --- | ---: | ---: | --- | --- |
| `cards` | 10 | 2 | `BaseClient.cards` / `CardsService` | Card and user data; current mobile-card/order models; order, revocation, and prolongation operations. |
| `credits` | 2 | 0 | `BaseClient.credits` / `CreditsService` | Programme credits and used-credit totals; keep their different auth requirements explicit. |
| `geo` | 6 | 2 | `BaseClient.geo` / `GeoService` | Current building and room models; indexes and batch lookup; verified static-map representation. |
| `guide` | 7 | 0 | `BaseClient.guide` / `GuideService` | Guide and chapter hierarchy; entries and pages with batch variants. |
| `surveys` | 5 | 5 | `BaseClient.surveys` / `SurveysService` | Current survey models and listing; reports and completion. Resolve the upstream replacement-name inconsistency recorded in the backlog. |

### Wave 3 User and staff workflows

| Module | Current missing | Legacy missing | Public surface | Delivery slices |
| --- | ---: | ---: | --- | --- |
| `adm_documents` | 6 | 0 | `BaseClient.admDocuments` / `AdmDocumentsService` | Document and user lookup; UPD/UPO representation; receiving-code and receipt workflow. |
| `csgroups` | 6 | 0 | `BaseClient.csgroups` / `CsgroupsService` | Custom-group models and lookup; creation, update, and deletion. |
| `housing` | 24 | 0 | `BaseClient.housing` / `HousingService` | Dormitory, room, and resident catalogs; allocation periods; assignments; residence and check-in/out operations. |
| `mailclient` | 22 | 0 | `BaseClient.mailclient` / `MailclientService` | Messages and drafts; recipients and recipient groups; attachments; explicit delivery and retry operations. |
| `meetings` | 31 | 0 | `BaseClient.meetings` / `MeetingsService` | Meeting/date lookup and search; lecturer and user calendars; participation and sign-up flows; notes and substantiations. |
| `mobility` | 49 | 0 | `BaseClient.mobility` / `MobilityService` | Reference catalogs and identities; Learning Agreements and versions; components; decisions and points; external courses/units; approvals, status transitions, and PDF retrieval. |
| `slips` | 27 | 0 | `BaseClient.slips` / `SlipsService` | Templates and questions; slip lookup and issuance; answers and slip-question updates; role, trigger, and actor searches. |

### Wave 4 Specialized and administrative workflows

| Module | Current missing | Legacy missing | Public surface | Delivery slices |
| --- | ---: | ---: | --- | --- |
| `apistlog` | 2 | 0 | `AdminClient.apistlog` / `ApistlogService` | Raw and formatted call statistics, with independently verified output representations. |
| `blobbox` | 15 | 0 | `BaseClient.blobbox` / `BlobboxService` | Blob descriptors and lookup; content retrieval; upload variants; ownership and access operations. Preserve the mixed admin/non-admin surface. |
| `committees` | 4 | 0 | `BaseClient.committees` / `CommitteesService` | Committee indexes and models; functions and membership. |
| `emrex` | 4 | 0 | `AdminClient.emrex` / `EmrexService` | ELMO retrieval/storage, deletion, and document conversion; inspect the exact payload representation. |
| `facperms` | 8 | 0 | `BaseClient.facperms` / `FacpermsService` | Permission-class catalogs and effective access; permission selection and administrative changes. |
| `fileshare` | 3 | 0 | `BaseClient.fileshare` / `FileshareService` | Link parsing; link creation and invalidation behavior. |
| `instaddr` | 8 | 0 | `BaseClient.instaddr` / `InstaddrService` | Address and user lookups; administrative creation, update, and deletion. |
| `internships` | 2 | 0 | `AdminClient.internships` / `InternshipsService` | Company creation and update; keep company models local to this module. |
| `mailing` | 6 | 0 | `BaseClient.mailing` / `MailingService` | System/message status; explicit message, batch, and template delivery. Keep separate from mailclient drafts. |
| `oauth2` | 1 | 0 | `AdminClient.oauth2` / `OAuth2Service` | `impersonated_token` issuance only; no change to existing request authentication. |
| `pit` | 3 | 0 | `AdminClient.pit` / `PitService` | Declaration/user metadata and verified PDF retrieval. |
| `plctests` | 6 | 0 | `BaseClient.plctests` / `PlctestsService` | Placement-test definitions, user results, and administrative result updates. |
| `prgroups` | 13 | 0 | `BaseClient.prgroups` / `PrgroupsService` | Primary-group/schema lookup; descriptors; assignment and user changes. |
| `statements` | 7 | 0 | `AdminClient.statements` / `StatementsService` | Statement catalogs, declarations, awaiting/user statements, and user status. Implement the actual methods rather than inferring a new signing operation. |

Use the module directory name as the endpoint-map prefix, except `adm_documents`, which uses `admDocumentsEndpoints`. Match class prefixes for endpoint interface names, such as `CardsEndpoints`, `AdmDocumentsEndpoints`, and `OAuth2Endpoints`.

## Boundaries between related domains

| Related modules | Boundary |
| --- | --- |
| `cards`, `users`, `photos` | Cards owns card/order contracts. User profiles and profile photographs remain in their existing services. |
| `credits`, `progs`, `courses` | Credits owns credit accounting; programmes and courses retain their own data contracts. Reuse identifiers rather than chaining requests. |
| `geo`, `housing`, `instaddr` | Geo owns buildings/rooms, housing owns accommodation workflows, and instaddr owns institutional address records. |
| `csgroups`, `prgroups`, `groups` | Custom groups, primary groups, and teaching groups remain three separate upstream modules. |
| `mailclient`, `mailing`, `events`, `events2` | Draft/recipient workflows, direct delivery, and notifications/subscriptions keep their existing domain boundaries. |
| `mobility`, `emrex`, `adm_documents`, `pit` | Learning Agreements, ELMO exchange, administration documents, and tax declarations own separate models even when each can expose document content. |
| `facperms`, `committees`, `statements` | Permissions, organizational membership, and declarations do not become a generic authorization service. |

## Delivery dependencies

There are no required module-to-module implementation dependencies. Each module depends on the existing core contracts and its own verified upstream documentation. Shared identifiers may be reused without waiting for a related service to exist.

Within a large module, agree its models and endpoint interface first, then implement the listed resource slices sequentially under one owner. Every slice must add working methods and tests, rather than empty scaffolding. Split further when a slice has several distinct payload contracts; do not split ownership of the same module across concurrent tasks.

A needed core capability is a separate prerequisite with its own contract and tests. Complete that prerequisite before the dependent endpoint slice. Changes to OAuth models, automatic retries, service discovery, packaging, or test discovery are separate architecture decisions; they are not implicit dependencies of every new service.

## Agent workflow and integration

1. **Select and scope.** Choose one table row. Read the repository instructions, architecture, contribution rules, and current inventory. Create `docs/tasks/<module>.md` from the task template and record the exact endpoint paths for this change. A coordinator should assign ownership explicitly when work is concurrent; do not treat a local note as a distributed lock.
2. **Review contracts.** Record official links and checked date, method and response format, parameter/default/selector behavior, auth/HTTPS/scopes, beta status, and replacements. If an upstream ambiguity affects a public signature, isolate that endpoint while progressing on independent contracts.
3. **Implement and verify.** Own `src/services/<module>/**`, `tests/services/<module>*.test.ts`, and the module's task note. Run typecheck, focused tests, and build. Existing-service extensions normally need no client wiring.
4. **Integrate.** In solo work, complete this step yourself. In concurrent work, hand shared-file changes to the integration owner: exact imports/exports, client attachment, public-name collision review, client tests, and final method documentation. Internal module tests may import the module's local index before root wiring is merged; integrated consumer tests must use root exports.
5. **Close.** Run the full checks required by CONTRIBUTING. Refresh the shared endpoint inventory after the integration changes. Verify the expected paths disappeared from the missing list and that no unrelated path changed unexpectedly. Replace draft handoff notes with the final outcome, validation, and any deferred paths.

Do not regenerate the implementation-plan baseline counts after each feature. They identify the original scope; use the refreshed endpoint inventory and completed task notes to determine what remains. Revisit this plan when upstream changes alter module boundaries, service exposure, or transport needs.

## Completion criteria

A module or feature slice is complete when each assigned, nondeferred path has a verified typed definition, a callable typed service method, meaningful mapping/behavior tests, and public documentation. New services must also have correct client exposure and package-root exports. Required typecheck, test, build, and packaging checks must pass, and the refreshed audit must show the expected coverage change.

Deprecated paths require an explicit compatibility scope; this expansion includes and marks all nine baseline methods. Beta paths remain eligible for implementation with their contract status documented. Do not report full module coverage when a feature slice or known contract ambiguity remains.
