# Fileshare endpoint implementation

Scope: all 3 published missing methods in `services/fileshare`. Contracts checked 2026-12-01 against live public `apiref/method` metadata and the linked official UJ reference.

## Integration

`FileshareService` is attached as `BaseClient.fileshare`; its module index is exported through the package root. The implementation uses the existing requester and preserves API defaults by omitting unspecified options. Model and options folders are separate; root endpoint definitions remain discoverable by the coverage audit.

## Method reference

| Service method | Official USOS method | HTTP | Auth | Notes |
| --- | --- | --- | --- | --- |
| `fileshare.createLink()` | [`fileshare/create_link`](https://apps.usos.uj.edu.pl/developers/api/services/fileshare/#create_link) | POST | Consumer required; Token ignored; Admin | JSON result |
| `fileshare.parseLink()` | [`fileshare/parse_link`](https://apps.usos.uj.edu.pl/developers/api/services/fileshare/#parse_link) | GET | Consumer ignored; Token ignored | JSON result |
| `fileshare.setNotFoundUrl()` | [`fileshare/set_404`](https://apps.usos.uj.edu.pl/developers/api/services/fileshare/#set_404) | POST | Consumer required; Token ignored; Admin | JSON result |

## Validation

Focused validation passed: 18 messaging-stream tests covering all 77 paths, contract metadata, parameter mapping, binary/multipart transport, JSON batches, auth rejection, null/falsy values, and retry behavior. `npm run typecheck` passed. Shared client/root integration and final package checks belong to the lead agent.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
