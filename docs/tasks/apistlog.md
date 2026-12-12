# apistlog endpoint expansion

Scope: 2 methods added to `ApistlogService`, including documented beta and deprecated contracts. Owner: lead agent. Checked: 2026-12-01 against live UJ `apiref/method` metadata and the [official reference](https://apps.usos.uj.edu.pl/developers/api/services/apistlog/).

Public attachment: AdminClient.apistlog. Existing signatures are preserved. Types, endpoint definitions, mapping methods, and tests are module-local. Root/client integration and final validation are performed by the lead.

## API reference rows

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `apistlog.getRaw()` | [apistlog/raw](https://apps.usos.uj.edu.pl/developers/api/services/apistlog/#raw) | GET | Admin; Token: ignored | fields: period\|method_name\|all_calls\|all_runtime\|all_avg_runtime; json; beta |
| `apistlog.getFormatted()` | [apistlog/formatted](https://apps.usos.uj.edu.pl/developers/api/services/apistlog/#formatted) | GET | Admin; Token: ignored | fields: period\|method_name\|all_calls\|all_runtime\|all_avg_runtime; json; beta |

## Validation

Integrated and verified. Typecheck, the full 127-test suite, build, package dry run, and installed-package smoke test pass. No live mutations or credentials used.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
