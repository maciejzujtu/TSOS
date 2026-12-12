# plctests endpoint expansion

Scope: 6 methods added to `PlctestsService`, including documented beta and deprecated contracts. Owner: lead agent. Checked: 2026-12-01 against live UJ `apiref/method` metadata and the [official reference](https://apps.usos.uj.edu.pl/developers/api/services/plctests/).

Public attachment: BaseClient.plctests. Existing signatures are preserved. Types, endpoint definitions, mapping methods, and tests are module-local. Root/client integration and final validation are performed by the lead.

## API reference rows

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `plctests.getTest()` | [plctests/test](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#test) | GET | Consumer: ignored; Token: ignored | fields: id\|name; json; beta |
| `plctests.getTestResult()` | [plctests/test_result](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#test_result) | GET | Consumer: required; Token: required; scopes: placement_tests | fields: user_id\|test\|value; json; beta |
| `plctests.getTestsIndex()` | [plctests/tests_index](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#tests_index) | GET | Consumer: ignored; Token: ignored | no field selector; json; beta |
| `plctests.updateResult()` | [plctests/update_result](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#update_result) | POST | Admin; Token: ignored | no field selector; json; beta |
| `plctests.updateResults()` | [plctests/update_results](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#update_results) | POST | Admin; Token: ignored | no field selector; json; beta |
| `plctests.getUser()` | [plctests/user](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#user) | GET | Consumer: required; Token: required; scopes: placement_tests | fields: user_id\|test\|value; json; beta |

## Validation

Integrated and verified. Typecheck, the full 127-test suite, build, package dry run, and installed-package smoke test pass. No live mutations or credentials used.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
