# Instaddr endpoint implementation

Status: integrated and verified; focused and full verification passed. Checked public UJ metadata on 2026-12-01; all 8 module methods are implemented. No live mutations or credentials were used.

## Integration

- Class: `InstaddrService`; attach as `BaseClient.instaddr`.
- Module index: `src/services/instaddr/index.ts`; exports service, `instaddrEndpoints`, `InstaddrEndpoints`, options, parameters, models, and result types.
- Root client and exports are reserved for the lead integration change.
- Tests: `tests/services/instaddr.test.ts` and reviewed fixtures in `tests/fixtures/instaddr-contracts.json`.

## API reference rows

| Service method | USOS method | HTTP | Auth |
| --- | --- | --- | --- |
| `instaddr.getAllAddresses()` | [`instaddr/all`](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#all) | GET | Admin; Consumer required; Token optional |
| `instaddr.create()` | [`instaddr/create`](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#create) | POST | Admin; Consumer required; Token optional |
| `instaddr.delete()` | [`instaddr/delete`](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#delete) | POST | Admin; Consumer required; Token optional |
| `instaddr.getAddress()` | [`instaddr/inst_address`](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#inst_address) | GET | Consumer required; Token optional; scopes: mailclient |
| `instaddr.getAddresses()` | [`instaddr/inst_addresses`](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#inst_addresses) | GET | Admin; Consumer required; Token optional |
| `instaddr.update()` | [`instaddr/update`](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#update) | POST | Admin; Consumer required; Token optional |
| `instaddr.updateUser()` | [`instaddr/update_user`](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#update_user) | POST | Admin; Consumer required; Token optional |
| `instaddr.getUserAddresses()` | [`instaddr/user`](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#user) | GET | Admin; Consumer required; Token required |

## Validation

Passed `npm run typecheck` and the five focused service suites (18 tests, including mapping calls for all 80 institutional methods). Final root/client integration, full tests, build, packaging checks, and coverage refresh belong to the lead integration change.

## Contract notes

Names are LangDict values serialized once as JSON by the requester. Batch address misses remain null, and an empty `instAddressIds` list clears assignments. Several administrative methods advertise optional Tokens in metadata but explicitly reject them on the current installation; use the token-free `AdminClient` context for these operations. The exact upstream auth metadata is retained rather than silently changing credential behavior.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
