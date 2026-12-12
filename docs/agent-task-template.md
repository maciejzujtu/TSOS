# Endpoint module task template

Copy this template to `docs/tasks/<module>.md` when starting a module or feature slice. Replace the placeholders, delete instructions that do not apply, and keep the note concise. Read [architecture](architecture.md), [implementation plan](implementation-plan.md), and [CONTRIBUTING](../CONTRIBUTING.md) first.

## Scope

- Module and feature slice:
- Owner and starting branch/commit:
- Planned class, client property, and client attachment:
- Exact endpoint paths included:
- Deferred paths and reason:

The current [endpoint inventory](remaining-endpoints.md) defines missing paths. Scope one module at a time and preserve its existing public methods. When copied under `docs/tasks`, update the relative documentation links for that location.

## Contract review

Follow the [research policy](research-policy.md). Record the requested and served installation/version, canonical section, checked date, a short supporting excerpt, interpretation, and unresolved limitations in reviewed references or this note. Link existing evidence instead of refetching unchanged sections.


| Endpoint | Official reference and checked date | HTTP and response format | Parameters, defaults, and selectors | Consumer, Token, admin, HTTPS, scopes | Beta, deprecation, and open questions |
| --- | --- | --- | --- | --- | --- |
| Replace with an exact path | Link and date | Verified contract | Required/optional fields and wire encoding | Explicit requirements | Replacement or unresolved detail |

Record request-body, download, upload, and unusual error contracts where relevant. Use synthetic examples without credentials or personal data. A declaration in the inventory is not sufficient evidence for a response model.

## Files owned

- `src/services/<module>/**`
- `tests/services/<module>*.test.ts`
- `docs/tasks/<module>.md`

For solo work, also perform the shared integration changes below. For concurrent work, agree shared-file ownership before editing clients, root exports, common types, package/build settings, client tests, or shared docs. Identify a separate prerequisite if the current requester cannot express a verified contract.

## Implementation checklist

- [ ] Model options, wire parameters, responses, and selectors; avoid ambiguous exported type names.
- [ ] Add typed endpoint definitions with literal paths and reviewed auth metadata.
- [ ] Add service methods using the injected requester and explicit parameter mapping.
- [ ] Verify defaults, valid falsy values, selector encoding, Token forwarding, and meaningful validation.
- [ ] Verify bodies, binary/text responses, or auth rejection with injected fetch where needed.
- [ ] Export intended public symbols through the module index.

## Integration handoff

- Exact service class and module-index import path:
- Exact endpoint map, endpoint interface, and public type exports:
- Client property and constructor initialization:
- Any new common-type proposal and why a local model is insufficient:
- Client-exposure test expectations:
- Ready-to-merge API reference rows with official links, HTTP methods, auth, and unusual contracts:
- Expected newly covered paths and remaining deferred paths:

## Validation and outcome

Record the actual commands and results; mark checks not yet run as pending. Use CONTRIBUTING to choose the required checks. Module verification and shared integration verification may happen in separate changes, but completion requires both.

- Focused tests:
- Typecheck and build:
- Full test suite:
- Packaging and installed-package smoke test, when required:
- Endpoint inventory refresh and observed coverage change:
- Final status: in progress / ready for integration / integrated / partially deferred.
- Remaining contract ambiguity or follow-up, if any:
