# csgroups endpoint expansion

Scope: 6 methods added to `CsgroupsService`, including documented beta and deprecated contracts. Owner: lead agent. Checked: 2026-12-01 against live UJ `apiref/method` metadata and the [official reference](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/).

Public attachment: BaseClient.csgroups. Existing signatures are preserved. Types, endpoint definitions, mapping methods, and tests are module-local. Root/client integration and final validation are performed by the lead.

## API reference rows

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `csgroups.create()` | [csgroups/create](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#create) | POST | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | no field selector; json; beta |
| `csgroups.getCustomGroup()` | [csgroups/custom_group](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#custom_group) | GET | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | fields: id\|name; json; beta |
| `csgroups.getCustomGroups()` | [csgroups/custom_groups](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#custom_groups) | GET | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | fields: id\|name; json; beta |
| `csgroups.delete()` | [csgroups/delete](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#delete) | POST | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | no field selector; json; beta |
| `csgroups.update()` | [csgroups/update](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#update) | POST | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | no field selector; json; beta |
| `csgroups.getUser()` | [csgroups/user](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#user) | GET | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | fields: id\|name; json; beta |

## Validation

Integrated and verified. Typecheck, the full 127-test suite, build, package dry run, and installed-package smoke test pass. No live mutations or credentials used.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
