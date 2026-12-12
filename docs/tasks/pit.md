# PitService implementation handoff

Implemented 3 endpoint wrappers from the [UJ pit reference](https://apps.usos.uj.edu.pl/developers/api/services/pit/), checked 2026-12-01. Public contracts were reviewed using full `apiref/method` metadata for every path. No live mutations or credentials were used.

## Scope and integration

- Class: `PitService`, imported from `@/services/pit/index`. Other module exports: `pitEndpoints`, `PitEndpoints`, and public types.
- Proposed client property: `AdminClient.pit`. Initialize with the client requester.
- All assigned paths are implemented; no deprecated paths occur in this workstream.
- Owned files: `src/services/pit/**`, `tests/services/pit*.test.ts`, and this note. Shared client/root integration remains the lead agent's responsibility.

## Contract details

`getPit` and `getUser` require nonempty selector arrays, including typed nested user/PIT selectors. Selected result fields remain optional. All operations require an administrative context and a user Access Token override. `fetchPdf` returns unchanged binary bytes as an `ArrayBuffer`.

## Public method reference

| TSOS method                  | USOS endpoint                                                                         | HTTP | Auth                                            | Important contract                               |
| ---------------------------- | ------------------------------------------------------------------------------------- | ---- | ----------------------------------------------- | ------------------------------------------------ |
| `AdminClient.pit.fetchPdf()` | [`pit/fetch_pdf`](https://apps.usos.uj.edu.pl/developers/api/services/pit/#fetch_pdf) | GET  | Consumer required, Token required, Admin, HTTPS | id (required); response: arrayBuffer             |
| `AdminClient.pit.getPit()`   | [`pit/pit`](https://apps.usos.uj.edu.pl/developers/api/services/pit/#pit)             | GET  | Consumer required, Token required, Admin, HTTPS | id (required); fields (required); response: json |
| `AdminClient.pit.getUser()`  | [`pit/user`](https://apps.usos.uj.edu.pl/developers/api/services/pit/#user)           | GET  | Consumer required, Token required, Admin, HTTPS | fields (required); response: json                |

## Verification

- Focused module tests and behavioral transport/auth tests pass.
- Global typecheck passed after implementation; unrelated concurrent changes are checked separately by the lead.
- Status: ready for shared client/root integration. Full build/package/audit checks remain with the lead.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
