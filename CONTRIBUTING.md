# Contributing to TSOS

TSOS is a typed USOS API wrapper for Node.js 20 and later. Keep each addition small enough to review as one service or one behavior change. Start with the [documentation map](docs/index.md). The original endpoint expansion is complete.

For expansion work, use the [agent task template](docs/agent-task-template.md), the service structure below, and existing client constructors. Keep one owner per module and coordinate shared client, root-export, common-type, and documentation edits through an integration owner when working concurrently.

Use the [research policy](docs/research-policy.md) and [reviewed USOS sources](docs/references/usos.md) for upstream contracts. The project is UJ-focused today, with future expansion across USOS universities; preserve configurable installation URLs and verify other deployments before claiming support. [Toolchain references](docs/references/toolchain.md) record configured versions and verification boundaries.

## Code style

`.editorconfig` defines whitespace; `.prettierrc.json` defines formatting for editors with Prettier support. The repository does not currently install a formatter or enforce formatting in CI. Apply the style to new and edited code; keep unrelated formatting changes out of feature changes.

- Use four spaces in TypeScript and JavaScript, two in JSON, YAML, and Markdown; use LF and a final newline.
- Use double quotes, omit semicolons, and keep trailing commas in multiline lists. Aim for 100 columns; a clearer type signature can be longer.
- Use `camelCase` for functions, methods, variables, endpoint keys, and public options; `PascalCase` for classes, interfaces, and type aliases; `UPPER_SNAKE_CASE` for exported constants.
- Preserve USOS names such as `user_id` in wire parameters and response types. Map public options such as `userId` explicitly in the service method.
- Use `import type` for type-only imports. In `src`, use the existing `@/` aliases without extensions; in tests, import the public API from `@` and relative helpers with `.js` extensions. Build tooling resolves aliases in the published ESM output.
- Give exported functions and service methods explicit parameter and return types. Use `readonly` for injected dependencies and input arrays that are not mutated.
- Use braces for control flow. Explain non-obvious API constraints in comments; add JSDoc for deprecated methods, beta contracts, or behavior callers need to know.

## Service structure

Each service lives in `src/services/<usos-module>/`:

| File | Responsibility |
| --- | --- |
| `types.ts` | Public options, wire parameters, response models, identifiers, and field-selector unions. |
| `endpoints.ts` | Typed `EndpointDefinition<Params, Result>` values, paths, HTTP methods, response formats, and authentication requirements. |
| `service.ts` | Public methods, local argument validation, option mapping, and calls to `RequestExecutor`. |
| `index.ts` | Public service, endpoint, and type exports. |

Use `PaymentsService` as a simple mapping example and `PhotosService` or `Events2Service` for binary, multipart, and JSON bodies. Follow the existing service's signatures when extending it. For a new endpoint with several arguments, prefer a named options interface over a long positional argument list. Do not rename existing public methods or change their defaults as a side effect of adding an endpoint.

## Endpoint contracts

1. Read the target installation's [official reference](https://apps.usos.uj.edu.pl/developers/api/) and `apiref/method` metadata. Check required arguments, defaults, field selectors, return format, HTTP method, Consumer and Token requirements, administrative access, HTTPS, scopes, beta status, and deprecation.
2. Define precise response types. Reuse identifiers and language dictionaries from `src/types/common.ts`. Preserve documented nulls, missing fields, maps, and list shapes. Model selector-dependent fields as optional or partial where appropriate. Use literal unions for documented finite choices and `unknown` for genuinely unspecified data; avoid `any` and casts that hide contract gaps.
3. Add a typed endpoint definition. Shared auth objects are fine when all requirements match. Do not infer permissions or HTTP verbs from a method's name. Scopes are descriptive metadata; USOS enforces them.
4. Implement a thin service method. Pass arrays directly for USOS pipe serialization, and map options explicitly. JSON encode only parameters documented as JSON strings; use `body` and headers for raw JSON or `FormData` for multipart uploads. Decode binary responses through the requester.
5. Validate constraints the wrapper can check reliably, such as a required nonempty selector, mutually exclusive IDs, or a documented numeric range. Preserve valid `0`, `false`, and empty strings. Use `TypeError` for invalid argument combinations and `RangeError` for range violations, following existing services.
6. Let the requester enforce credentials and HTTPS, sign requests, serialize parameters, and surface structured errors. Forward explicit Access Token overrides through `token` when supported. Keep token-ignored endpoints token-free. Never retry mutations automatically.

Prefer supported replacements over deprecated endpoints. Keep existing deprecated methods working and mark them with `@deprecated` and the replacement. Treat beta methods as documented, potentially changing contracts; keep internal methods out of the normal public backlog.

## Integration and tests

- Export the service, endpoints, and public types through its `index.ts` and `src/index.ts`.
- Attach new services to the appropriate client and initialize them with its requester. New modules with only administrative endpoints belong on `AdminClient`; mixed and ordinary modules belong on `BaseClient`. Preserve existing placements, including `attendance` on `UserClient`. Keep method-level authentication requirements in endpoint definitions, including for services shared by all clients.
- Add focused tests under `tests/services/<module>.test.ts` using `node:test`, `node:assert/strict`, and `MockRequestExecutor`. Check observable behavior: exact endpoint and wire parameters, defaults, meaningful validation, and token forwarding. Test bodies, headers, serialization, or auth rejection with an injected `fetch` when a recorder alone cannot verify them. No live accounts or network calls in the test suite.
- For a new service, verify client exposure and root exports. Reuse existing transport tests unless the addition needs a new transport behavior.
- Document every new public method in `docs/api.md` with its official reference link, HTTP method, auth requirements, important selectors, and unusual response behavior. Update the client service list when adding a service. Refresh the endpoint inventory after implementation.

## Checks

Run `npm ci` when setting up a checkout. For code changes, run:

```sh
npm run typecheck
npm test
npm run build
```

For exports, dependencies, build configuration, or release changes, also run:

```sh
npm run pack:check
npm run test:package
```

For endpoint coverage changes, run `npm run audit:endpoints` and review its output. Use `npm run audit:endpoints -- --write` to save the generated report privately in `.agent-cache/docs/endpoint-audit.md` (ignored by Git and excluded from the package). The audit reads public metadata from UJ; it is separate from offline CI tests. Documentation-only changes need link and content checks. Never edit `dist` manually, commit credentials, or publish a package as part of routine implementation.
