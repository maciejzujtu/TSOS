# Slips endpoint implementation

Status: integrated and verified; focused and full verification passed. Checked public UJ metadata on 2026-12-01; all 27 module methods are implemented. No live mutations or credentials were used.

## Integration

- Class: `SlipsService`; attach as `BaseClient.slips`.
- Module index: `src/services/slips/index.ts`; exports service, `slipsEndpoints`, `SlipsEndpoints`, options, parameters, models, and result types.
- Root client and exports are reserved for the lead integration change.
- Tests: `tests/services/slips.test.ts` and reviewed fixtures in `tests/fixtures/slips-contracts.json`.

## API reference rows

| Service method | USOS method | HTTP | Auth |
| --- | --- | --- | --- |
| `slips.addQuestion()` | [`slips/add_question`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#add_question) | POST | Consumer required; Token required; scopes: slips_admin |
| `slips.createTemplate()` | [`slips/create_template`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#create_template) | POST | Consumer required; Token required; scopes: slips_admin |
| `slips.deleteQuestion()` | [`slips/delete_question`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#delete_question) | POST | Consumer required; Token required; scopes: slips_admin |
| `slips.deleteSlip()` | [`slips/delete_slip`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#delete_slip) | POST | Consumer required; Token required; scopes: slips |
| `slips.deleteTemplate()` | [`slips/delete_template`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#delete_template) | POST | Consumer required; Token required; scopes: slips_admin |
| `slips.issueSlip()` | [`slips/issue_slip`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#issue_slip) | POST | Consumer required; Token required; scopes: slips |
| `slips.getQuestion()` | [`slips/question`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#question) | GET | Consumer required; Token optional |
| `slips.getQuestions()` | [`slips/questions`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#questions) | GET | Consumer required; Token optional |
| `slips.searchAnswerer()` | [`slips/search_answerer`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#search_answerer) | GET | Consumer required; Token required; scopes: slips |
| `slips.searchIssuer()` | [`slips/search_issuer`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#search_issuer) | GET | Consumer required; Token required; scopes: slips |
| `slips.searchSlips()` | [`slips/search_slips`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#search_slips) | GET | Consumer required; Token required; scopes: slips |
| `slips.searchTemplates()` | [`slips/search_templates`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#search_templates) | GET | Consumer required; Token optional |
| `slips.getSlip()` | [`slips/slip`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#slip) | GET | Consumer required; Token required; scopes: slips |
| `slips.getSlipQuestion()` | [`slips/slipquestion`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#slipquestion) | GET | Consumer required; Token required; scopes: slips |
| `slips.getSlipQuestions()` | [`slips/slipquestions`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#slipquestions) | GET | Consumer required; Token required; scopes: slips |
| `slips.getSlips()` | [`slips/slips`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#slips) | GET | Consumer required; Token required; scopes: slips |
| `slips.getTemplate()` | [`slips/template`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#template) | GET | Consumer required; Token optional |
| `slips.getTemplates()` | [`slips/templates`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#templates) | GET | Consumer required; Token optional |
| `slips.getToBeAnswered()` | [`slips/to_be_answered`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#to_be_answered) | GET | Consumer required; Token required; scopes: slips |
| `slips.getTrigger()` | [`slips/trigger`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#trigger) | GET | Consumer required; Token optional |
| `slips.getTriggerIndex()` | [`slips/trigger_index`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#trigger_index) | GET | Consumer required; Token optional |
| `slips.getTriggers()` | [`slips/triggers`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#triggers) | GET | Consumer required; Token optional |
| `slips.updateQuestion()` | [`slips/update_question`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#update_question) | POST | Consumer required; Token required; scopes: slips_admin |
| `slips.updateSlip()` | [`slips/update_slip`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#update_slip) | POST | Consumer required; Token required; scopes: slips |
| `slips.updateSlipQuestion()` | [`slips/update_slipquestion`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#update_slipquestion) | POST | Consumer required; Token required; scopes: slips |
| `slips.updateTemplate()` | [`slips/update_template`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#update_template) | POST | Consumer required; Token required; scopes: slips_admin |
| `slips.getUserRoles()` | [`slips/user_roles`](https://apps.usos.uj.edu.pl/developers/api/services/slips/#user_roles) | GET | Consumer required; Token required |

## Validation

Passed `npm run typecheck` and the five focused service suites (18 tests, including mapping calls for all 80 institutional methods). Final root/client integration, full tests, build, packaging checks, and coverage refresh belong to the lead integration change.

## Contract notes

Selectors remain arrays; deprecated per-object selector arguments are retained and marked. Empty strings and empty lists are preserved for clearing answers, answerers, and template links. HTTP-200 mutation failures remain discriminated `success: false` results with typed user messages, rather than being mistaken for successful changes. `to_be_answered` refers to slipquestions in its arguments but calls the result items clips/slips in its returns prose; the wrapper follows the method-specific slipquestion selector contract. Server pagination limits are validated locally.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
