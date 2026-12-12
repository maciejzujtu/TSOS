# committees endpoint expansion

Scope: 4 methods added to `CommitteesService`, including documented beta and deprecated contracts. Owner: lead agent. Checked: 2026-12-01 against live UJ `apiref/method` metadata and the [official reference](https://apps.usos.uj.edu.pl/developers/api/services/committees/).

Public attachment: BaseClient.committees. Existing signatures are preserved. Types, endpoint definitions, mapping methods, and tests are module-local. Root/client integration and final validation are performed by the lead.

## API reference rows

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `committees.getCommittee()` | [committees/committee](https://apps.usos.uj.edu.pl/developers/api/services/committees/#committee) | GET | Consumer: optional; Token: optional | fields: name\|id\|faculty\|end_date\|start_date\|functions; json; beta |
| `committees.getCommitteesIndex()` | [committees/committees_index](https://apps.usos.uj.edu.pl/developers/api/services/committees/#committees_index) | GET | Consumer: optional; Token: optional | fields: name\|id\|faculty\|end_date\|start_date; json; beta |
| `committees.getFunction()` | [committees/function](https://apps.usos.uj.edu.pl/developers/api/services/committees/#function) | GET | Consumer: optional; Token: optional | fields: id\|name; json; beta |
| `committees.getMember()` | [committees/member](https://apps.usos.uj.edu.pl/developers/api/services/committees/#member) | GET | Admin; Token: ignored; HTTPS | fields: user\|committee_id\|function_id\|start_date\|end_date\|comment; json; beta |

## Validation

Integrated and verified. Typecheck, the full 127-test suite, build, package dry run, and installed-package smoke test pass. No live mutations or credentials used.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
