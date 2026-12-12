# cards endpoint expansion

Scope: 12 methods added to `CardsService`, including documented beta and deprecated contracts. Owner: lead agent. Checked: 2026-12-01 against live UJ `apiref/method` metadata and the [official reference](https://apps.usos.uj.edu.pl/developers/api/services/cards/).

Public attachment: BaseClient.cards. Existing signatures are preserved. Types, endpoint definitions, mapping methods, and tests are module-local. Root/client integration and final validation are performed by the lead.

## API reference rows

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `cards.getCard()` | [cards/card](https://apps.usos.uj.edu.pl/developers/api/services/cards/#card) | GET | Admin; Token: ignored | fields: ; json |
| `cards.checkOrdersStatus()` | [cards/check_orders_status](https://apps.usos.uj.edu.pl/developers/api/services/cards/#check_orders_status) | POST | Admin; Token: ignored; HTTPS | no field selector; json |
| `cards.makeMcardOrder()` | [cards/make_mcard_order](https://apps.usos.uj.edu.pl/developers/api/services/cards/#make_mcard_order) | POST | Consumer: required; Token: required; HTTPS; scopes: cards | no field selector; json |
| `cards.markStudentCardProlonged()` | [cards/mark_student_card_prolonged](https://apps.usos.uj.edu.pl/developers/api/services/cards/#mark_student_card_prolonged) | POST | Admin; Token: ignored; HTTPS | no field selector; json |
| `cards.getMcard()` | [cards/mcard](https://apps.usos.uj.edu.pl/developers/api/services/cards/#mcard) | GET | Consumer: required; Token: required; HTTPS; scopes: cards | fields: why_cannot_order\|why_cannot_revoke\|orders; json; deprecated |
| `cards.getMcard2()` | [cards/mcard2](https://apps.usos.uj.edu.pl/developers/api/services/cards/#mcard2) | GET | Consumer: required; Token: required; HTTPS; scopes: cards | fields: why_cannot_order\|why_cannot_revoke\|expected_expiration_date\|latest_order\|orders; json |
| `cards.getMcardOrder()` | [cards/mcard_order](https://apps.usos.uj.edu.pl/developers/api/services/cards/#mcard_order) | GET | Consumer: required; Token: required; HTTPS; scopes: cards | fields: id\|order_date\|status\|token\|distribution_pass\|student_number\|expiration_date; json; deprecated |
| `cards.getMcardOrder2()` | [cards/mcard_order2](https://apps.usos.uj.edu.pl/developers/api/services/cards/#mcard_order2) | GET | Consumer: required; Token: required; HTTPS; scopes: cards | fields: id\|order_date\|status\|token\|distribution_pass\|student_number\|expiration_date; json |
| `cards.revokeMcard()` | [cards/revoke_mcard](https://apps.usos.uj.edu.pl/developers/api/services/cards/#revoke_mcard) | POST | Consumer: required; Token: required; HTTPS; scopes: cards | no field selector; json |
| `cards.getStudentCardData()` | [cards/student_card_data](https://apps.usos.uj.edu.pl/developers/api/services/cards/#student_card_data) | GET | Admin; Token: ignored; HTTPS | fields: certificate\|system_key\|card_key\|structure\|expiration_date\|date_of_write\|student_number\|can_be_written\|card; json |
| `cards.getUser()` | [cards/user](https://apps.usos.uj.edu.pl/developers/api/services/cards/#user) | GET | Consumer: required; Token: required; scopes: cards | no field selector; json |
| `cards.getUserCards()` | [cards/user_cards](https://apps.usos.uj.edu.pl/developers/api/services/cards/#user_cards) | GET | Consumer: required; Token: required; HTTPS; scopes: cards | fields: certificate\|system_key\|card_key\|structure\|expiration_date\|date_of_write\|student_number\|can_be_written\|card; json |

## Validation

Integrated and verified. Typecheck, the full 127-test suite, build, package dry run, and installed-package smoke test pass. No live mutations or credentials used.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
