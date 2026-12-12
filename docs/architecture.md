# TSOS architecture

Extend TSOS through independent service modules using the existing typed requester. Each module owns its contracts and mapping tests; client construction, transport, and package exports remain shared integration points. The original expansion is complete; the [UJ inventory](remaining-endpoints.md) tracks path coverage. Current focus is UJ, with future expansion to other USOS universities; keep installation URLs configurable and verify other deployments before claiming support.

Start with the [documentation map](index.md), choose one requested module or behavior, and use the [agent task template](agent-task-template.md). The [implementation plan](implementation-plan.md) retains the completed expansion design and module names. Formatting and endpoint contract rules remain in [CONTRIBUTING.md](../CONTRIBUTING.md).

## Runtime and source map

TSOS is an ESM library for Node.js >=20, not an application server. Strict TypeScript compiles to ES2022/NodeNext, then tsc-alias rewrites aliases to resolvable `.js` paths. Root exports and declarations come from `dist/index`; see [toolchain references](references/toolchain.md) for locked versions, scripts, and CI.

`src/client` constructs services with one requester per client. `UsosClient` creates user/admin contexts without mutating itself, preserving installation, injected fetch, and timeout. `attendance` remains user-only. `apistlog`, `emrex`, `internships`, `oauth2`, `pit`, and `statements` are attached to AdminClient; ordinary and mixed modules live on BaseClient. OAuth service is constructed on each concrete client. See the constructors for authoritative current exposure.

`src/config/installations.ts` exports URL conveniences; `src/index.ts` is the package export surface. There is no runtime dependency, persistence layer, server, or UI. Services and types define the public contract; [API documentation](api.md) owns the method tables.

## Architecture and dependency direction

```mermaid
flowchart TD
    App[Application] --> Clients[UsosClient / UserClient / AdminClient]
    Clients --> Services[Independent service classes]
    Services --> Definitions[Typed endpoint definitions]
    Services --> Executor[RequestExecutor interface]
    Definitions --> Contract[EndpointDefinition / AuthRequirements]
    Executor -. implemented by .-> HTTP[HttpRequester]
    HTTP --> Serialization[Parameter serialization]
    HTTP --> Signing[OAuth1Signer]
    HTTP --> Errors[Structured errors]
    HTTP --> Fetch[Injected fetch]
    Fetch --> USOS[Target USOS installation]
```

The diagram shows the request path and its contracts. Source dependencies follow these boundaries:

| Layer | Owns | Allowed dependencies |
| --- | --- | --- |
| `src/client` | Client context, construction, service exposure, and credential transitions. | Services and core. |
| `src/services/<module>` | Endpoint metadata, API models, argument validation, and explicit option mapping. | Its own files, core contracts, shared types. |
| `src/core` | HTTP dispatch, OAuth signing, credential checks, serialization, decoding, cancellation, timeouts, and errors. | Other core files and platform APIs. |
| `src/types/common.ts` | Established identifiers, language dictionaries, and genuinely shared response shapes. | Type definitions only. |
| `src/config` | Installation URLs and their exported identifiers. | Platform APIs and types as needed. |

Core must not import clients or services. Services must not instantiate clients, call another service to fulfill an endpoint, or use `fetch` directly. A response containing another module's identifier does not create an implementation dependency on that module. Keep endpoint wrappers independently usable with an injected `RequestExecutor`.

Cross-service type reuse is appropriate only for an identical documented contract. Prefer a shared existing identifier or a local reference shape over importing a large response model. Any necessary cross-service import must be type-only and must not introduce a cycle. Do not add a universal service base class, dynamic registry, dependency injection framework, or generated catch-all response model for this expansion.

## Module layout

Keep the current four entry files for every service:

```text
src/services/<module>/
  types.ts             public options, wire parameters, responses, selectors
  endpoints.ts         all literal endpoint definitions for this module
  service.ts           public service class and thin request methods
  index.ts             curated public exports
tests/services/
  <module>.test.ts
  <module>-<feature>.test.ts   optional additional feature tests
```

For larger domains such as `mobility`, `meetings`, `housing`, `mailclient`, and `slips`, split models into `types/<feature>.ts` when that makes the contracts easier to review. Keep `types.ts` as their curated type export facade. Organize the service and endpoint files into matching resource sections. Feature slices in the implementation plan describe delivery batches within one service, rather than separate public client properties.

Keep endpoint declarations in the root `endpoints.ts`: the coverage audit currently scans `src/services/*/endpoints.ts` for literal paths. Keep service tests directly in `tests/services`: the test command currently matches `tests/services/*.test.ts`. A future change to either discovery mechanism must update its tooling and checks before files move. Avoid empty directories, placeholder implementations, and methods that throw an unfinished-feature error.

## Public API contracts

| Element | Rule |
| --- | --- |
| Service directory and endpoint path | Preserve the upstream module name, including underscores in directories. |
| Client property and exported class | Use the names assigned in the implementation plan. Existing names remain unchanged. |
| Endpoint map | `<moduleCamelCase>Endpoints` with a corresponding `<ModuleName>Endpoints` interface. |
| Public options | Named interfaces with camelCase properties; optional `accessToken` only where the contract accepts a Token. |
| Wire parameters and response fields | Preserve upstream names and nullability; map options explicitly in the service. |
| Exported type names | Use domain-specific names. Qualify ambiguous names such as `User`, `Options`, `Result`, `Message`, and `Params` to avoid collisions at `src/index.ts`. |
| Public methods | Explicit signatures returning typed promises. Follow existing service naming when extending it; retain upstream numeric suffixes when separate API versions coexist. |
| Default and selector behavior | Preserve documented defaults and requested-field optionality. Do not claim a complete response for a partial selection. |

`index.ts` exports the service class, its endpoint map and interface, and intended public types. Implementation helpers remain private to their module. Root exports must build without ambiguous names. Module-specific models stay inside their service unless another implemented contract establishes a real need to share them.

## Client exposure and authentication

Keep the existing clients and constructor options. The proposed exposure policy for new modules is:

| Module category | Client attachment | Behavior |
| --- | --- | --- |
| Existing `attendance` | `UserClient` | Preserve its current placement and user context. |
| New module whose current endpoints are all administrative | `AdminClient` | Expose the service on the administrative context; retain endpoint-level admin checks. |
| Other new modules, including mixed administrative and ordinary methods | `BaseClient` | Available through all derived clients; endpoint metadata enforces each operation's requirements. |
| Existing modules | Current attachment | Add methods without relocating the service. |

The implementation plan assigns each new module using the dated backlog. Recheck metadata before implementing; revise the planned exposure if the module's contract changes. Do not split a mixed module into separate public user and admin service classes.

`asAdministrator()` selects the local administrative context; it does not grant upstream privileges. USOS validates the Consumer's actual permissions and scopes. `AdminClient` has no implicit user Token: methods requiring both administrative access and a Token must accept an explicit `accessToken` override and forward it as `RequestOptions.token`. `UserClient` supplies its context Token. Preserve the requester's behavior for optional and ignored credentials.

Adding `oauth2.impersonated_token` only adds administrative token issuance. Bearer authentication for other endpoints would require a separately designed auth context, signer strategy, and compatibility tests. It is outside the endpoint expansion contract.

## Transport boundaries

The requester already supports `GET` and `POST`, JSON/text/form/ArrayBuffer responses, arbitrary request bodies and headers, injected fetch, and per-call cancellation and timeout options. Reuse those capabilities before proposing a core change.

| Contract need | Service responsibility | Core responsibility |
| --- | --- | --- |
| Pipe-separated lists and selectors | Supply arrays and wire names. | Serialize parameters. |
| JSON stored in a query parameter | Explicitly encode the documented value. | Serialize the resulting string once. |
| Raw JSON body | Build the documented body and Content-Type. | Dispatch it with the declared method. |
| Multipart upload | Build `FormData`; let the platform set its multipart boundary. | Dispatch and sign the request. |
| Binary or textual downloads | Declare the verified response format and return type. | Decode without accidental JSON/text conversion. |
| OAuth, HTTPS, and admin restrictions | Declare accurate metadata and forward supported Token overrides. | Reject invalid contexts before dispatch; sign allowed requests. |

A method name, including `fetch_pdf`, `staticmap`, or `attachment`, is a research prompt rather than proof of its response format. Review binary, XML, redirect/link, upload, and request-body contracts in the relevant modules before choosing a representation. If a contract exceeds current transport capabilities, define a separate core task with a concrete request/response example and focused tests. Do not work around it with service-local HTTP code.

Mutations dispatch once. An explicit API operation such as `retry_send_message` may be wrapped when documented; it does not authorize automatic transport retries. Keep network and USOS errors observable through the current error model.

## Verification boundaries

- Contract tests verify endpoint paths, HTTP methods, formats, and auth metadata against reviewed documentation, rather than copying expectations from the endpoint map under test.
- Service tests use a recorder for option mapping, defaults, validation, and Token forwarding. Use injected fetch where actual serialization, headers, bytes, signing, or pre-dispatch rejection matter.
- Client tests verify service exposure and context preservation. Package smoke tests verify root imports and built ESM artifacts.
- Coverage reports count declared paths only. They do not establish response-type correctness, real permissions, or successful live mutations. Local HTTP success mocks do not prove compatibility with a real account.

## Shared integration ownership

One owner implements each module at a time, including its feature batches. When independent modules are worked on concurrently, reserve these files for the coordinating integration change: `src/client/*.ts`, `src/index.ts`, `src/types/common.ts`, `tests/client/clients.test.ts`, package/build configuration, and shared documentation.

The module change supplies its tested service, module exports, and an exact integration handoff. The integration owner adds client construction and root exports, checks exported-name collisions, updates API documentation, and refreshes the inventory after merging module changes. The module is complete only after integration and its required checks pass. A standalone module ready for integration must be reported with that narrower status.

Keep module-specific documentation and handoff drafts under `docs/tasks/<module>.md`, created only when the task starts, using the task template. Move the final method reference into `docs/api.md` during integration. Do not let concurrent tasks regenerate the shared endpoint inventory independently.

## Request lifecycle and limits

`HttpRequester.request()` checks endpoint auth and timeout configuration, resolves the service path against the installation, serializes parameters into the query, constructs headers and OAuth1 signing, then dispatches one injected/global fetch. Raw bodies are explicit. It decodes JSON/text/form/ArrayBuffer using endpoint metadata and cleans up cancellation listeners/timers.

`OAuth1Signer` implements PLAINTEXT signatures. Use HTTPS for signed traffic; the current requester enforces HTTPS through endpoint flags rather than a universal URL policy. See [USOS findings](references/usos.md#authentication-and-transport-in-tsos) before changing authentication. Issuing an OAuth2 token does not enable bearer dispatch.

Configuration/auth failures occur before dispatch. Non-success HTTP responses become `UsosApiError` with status, raw body, and parsed JSON when available. Fetch/timeout/cancellation failures become `UsosNetworkError`; malformed successful JSON can surface as `SyntaxError`. Do not replace these with service-local catch-all errors. There is no automatic retry, token renewal, response cache, or runtime response-schema validator; TypeScript types do not validate upstream payloads.
