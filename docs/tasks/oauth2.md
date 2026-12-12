# OAuth2Service implementation handoff

Implemented 1 endpoint wrappers from the [UJ oauth2 reference](https://apps.usos.uj.edu.pl/developers/api/services/oauth2/), checked 2026-12-01. Public contracts were reviewed using full `apiref/method` metadata for every path. No live mutations or credentials were used.

## Scope and integration

- Class: `OAuth2Service`, imported from `@/services/oauth2/index`. Other module exports: `oauth2Endpoints`, `OAuth2Endpoints`, and public types.
- Proposed client property: `AdminClient.oauth2`. Initialize with the client requester.
- All assigned paths are implemented; no deprecated paths occur in this workstream.
- Owned files: `src/services/oauth2/**`, `tests/services/oauth2*.test.ts`, and this note. Shared client/root integration remains the lead agent's responsibility.

## Contract details

`getImpersonatedToken` uses administrative OAuth 1 signing and forwards an optional user Access Token. Requested scopes use normal USOS pipe-list serialization. This operation only issues a token; it does not change request authentication elsewhere.

The official return description is only “newly created token”; no JSON properties or primitive type are specified. The exported `OAuth2IssuedToken = unknown` deliberately preserves the opaque response until USOS specifies its shape. Consumers must narrow it before use.

## Public method reference

| TSOS method                                 | USOS endpoint                                                                                                 | HTTP | Auth                                            | Important contract                         |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---- | ----------------------------------------------- | ------------------------------------------ |
| `AdminClient.oauth2.getImpersonatedToken()` | [`oauth2/impersonated_token`](https://apps.usos.uj.edu.pl/developers/api/services/oauth2/#impersonated_token) | POST | Consumer required, Token optional, Admin, HTTPS | scopes (required); user_id; response: json |

## Verification

- Focused module tests and behavioral transport/auth tests pass.
- Global typecheck passed after implementation; unrelated concurrent changes are checked separately by the lead.
- Status: ready for shared client/root integration. Full build/package/audit checks remain with the lead.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
