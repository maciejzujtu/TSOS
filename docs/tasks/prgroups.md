# Prgroups endpoint implementation

Status: integrated and verified; focused and full verification passed. Checked public UJ metadata on 2026-12-01; all 13 module methods are implemented. No live mutations or credentials were used.

## Integration

- Class: `PrgroupsService`; attach as `BaseClient.prgroups`.
- Module index: `src/services/prgroups/index.ts`; exports service, `prgroupsEndpoints`, `PrgroupsEndpoints`, options, parameters, models, and result types.
- Root client and exports are reserved for the lead integration change.
- Tests: `tests/services/prgroups.test.ts` and reviewed fixtures in `tests/fixtures/prgroups-contracts.json`.

## API reference rows

| Service method | USOS method | HTTP | Auth |
| --- | --- | --- | --- |
| `prgroups.getAdminGroups()` | [`prgroups/admin`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#admin) | GET | Consumer required; Token required; HTTPS; scopes: studies |
| `prgroups.autoAssignUsers()` | [`prgroups/auto_assign_users`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#auto_assign_users) | POST | Admin; Consumer required; Token ignored |
| `prgroups.createDescriptor()` | [`prgroups/create_descriptor`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#create_descriptor) | POST | Admin; Consumer required; Token ignored |
| `prgroups.deleteDescriptors()` | [`prgroups/delete_descriptors`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#delete_descriptors) | POST | Admin; Consumer required; Token ignored |
| `prgroups.getDescriptor()` | [`prgroups/descriptor`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#descriptor) | GET | Admin; Consumer required; Token ignored |
| `prgroups.getDescriptors()` | [`prgroups/descriptors`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#descriptors) | GET | Admin; Consumer required; Token ignored |
| `prgroups.getAllDescriptors()` | [`prgroups/descriptors_all`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#descriptors_all) | GET | Admin; Consumer required; Token ignored |
| `prgroups.getPrimaryGroup()` | [`prgroups/primary_group`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#primary_group) | GET | Consumer required; Token required; HTTPS; scopes: studies |
| `prgroups.getPrimaryGroups()` | [`prgroups/primary_groups`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#primary_groups) | GET | Consumer required; Token required; HTTPS; scopes: studies |
| `prgroups.getSchema()` | [`prgroups/schema`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#schema) | GET | Admin; Consumer required; Token ignored |
| `prgroups.updateDescriptor()` | [`prgroups/update_descriptor`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#update_descriptor) | POST | Admin; Consumer required; Token ignored |
| `prgroups.updateUser()` | [`prgroups/update_user`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#update_user) | POST | Admin; Consumer required; Token optional |
| `prgroups.getUserGroups()` | [`prgroups/user`](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#user) | GET | Consumer required; Token required; HTTPS; scopes: studies |

## Validation

Passed `npm run typecheck` and the five focused service suites (18 tests, including mapping calls for all 80 institutional methods). Final root/client integration, full tests, build, packaging checks, and coverage refresh belong to the lead integration change.

## Contract notes

The primary-group root ID is the empty string and must remain valid. Descriptor sources are XML strings; `getSchema()` returns raw XML Schema text. Partial group access can return null users; model fields are selector-dependent. Descriptor mutation endpoints ignore Tokens, while ordinary primary-group lookup requires the `studies` user context.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
