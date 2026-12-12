# EmrexService implementation handoff

Implemented 4 endpoint wrappers from the [UJ emrex reference](https://apps.usos.uj.edu.pl/developers/api/services/emrex/), checked 2026-12-01. Public contracts were reviewed using full `apiref/method` metadata for every path. No live mutations or credentials were used.

## Scope and integration

- Class: `EmrexService`, imported from `@/services/emrex/index`. Other module exports: `emrexEndpoints`, `EmrexEndpoints`, and public types.
- Proposed client property: `AdminClient.emrex`. Initialize with the client requester.
- All assigned paths are implemented; no deprecated paths occur in this workstream.
- Owned files: `src/services/emrex/**`, `tests/services/emrex*.test.ts`, and this note. Shared client/root integration remains the lead agent's responsibility.

## Contract details

`getElmo` returns raw XML text; `putElmo` sends the XML as the documented `elmo` parameter and returns `{ blob_id }`. Deletion returns `{ matched }`, and document conversion returns `{ document_id }`.

Upstream inconsistency: `get_elmo` explicitly downloads an ELMO file and has no format/callback parameters, but its returns section links `blobbox/put_text`. The wrapper follows the explicit raw-download contract and does not JSON parse XML. `saveAsDocument` requires both an administrative context and an explicit user Access Token override.

## Public method reference

| TSOS method                          | USOS endpoint                                                                                           | HTTP | Auth                                            | Important contract                                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------- | ---- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `AdminClient.emrex.deleteElmo()`     | [`emrex/delete_elmo`](https://apps.usos.uj.edu.pl/developers/api/services/emrex/#delete_elmo)           | POST | Consumer required, Token ignored, Admin, HTTPS  | blob_id (required); response: json                                                                        |
| `AdminClient.emrex.getElmo()`        | [`emrex/get_elmo`](https://apps.usos.uj.edu.pl/developers/api/services/emrex/#get_elmo)                 | GET  | Consumer required, Token ignored, Admin, HTTPS  | blob_id (required); response: text                                                                        |
| `AdminClient.emrex.putElmo()`        | [`emrex/put_elmo`](https://apps.usos.uj.edu.pl/developers/api/services/emrex/#put_elmo)                 | POST | Consumer required, Token ignored, Admin, HTTPS  | elmo (required); response: json                                                                           |
| `AdminClient.emrex.saveAsDocument()` | [`emrex/save_as_document`](https://apps.usos.uj.edu.pl/developers/api/services/emrex/#save_as_document) | POST | Consumer required, Token required, Admin, HTTPS | blob_id (required); signature (required); release_date (required); description (required); response: json |

## Verification

- Focused module tests and behavioral transport/auth tests pass.
- Global typecheck passed after implementation; unrelated concurrent changes are checked separately by the lead.
- Status: ready for shared client/root integration. Full build/package/audit checks remain with the lead.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
