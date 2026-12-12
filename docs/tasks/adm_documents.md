# adm_documents endpoint expansion

Scope: 6 methods added to `AdmDocumentsService`, including documented beta and deprecated contracts. Owner: lead agent. Checked: 2026-12-01 against live UJ `apiref/method` metadata and the [official reference](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/).

Public attachment: BaseClient.admDocuments. Existing signatures are preserved. Types, endpoint definitions, mapping methods, and tests are module-local. Root/client integration and final validation are performed by the lead.

## API reference rows

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `admDocuments.getDocument()` | [adm_documents/document](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#document) | GET | Consumer: required; Token: optional; HTTPS; scopes: adm_documents | fields: id\|published_date\|delivered_date\|id_blobbox\|actions\|name\|status\|type\|type_name; json |
| `admDocuments.generateCode()` | [adm_documents/generate_code](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#generate_code) | POST | Consumer: required; Token: optional; HTTPS; scopes: adm_documents | no field selector; json |
| `admDocuments.getUpd()` | [adm_documents/get_upd](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#get_upd) | GET | Consumer: required; Token: required; HTTPS; scopes: adm_documents | no field selector; text |
| `admDocuments.getUpo()` | [adm_documents/get_upo](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#get_upo) | GET | Consumer: required; Token: required; HTTPS; scopes: adm_documents | no field selector; text |
| `admDocuments.receive()` | [adm_documents/receive](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#receive) | POST | Consumer: required; Token: optional; HTTPS; scopes: adm_documents | no field selector; json |
| `admDocuments.getUserDocuments()` | [adm_documents/user_documents](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#user_documents) | GET | Consumer: required; Token: optional; HTTPS; scopes: adm_documents | fields: id\|published_date\|delivered_date\|id_blobbox\|actions\|name\|status\|type\|type_name; json |

## Validation

Integrated and verified. Typecheck, the full 127-test suite, build, package dry run, and installed-package smoke test pass. No live mutations or credentials used.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
