# Facperms endpoint implementation

Status: integrated and verified; focused and full verification passed. Checked public UJ metadata on 2026-12-01; all 8 module methods are implemented. No live mutations or credentials were used.

## Integration

- Class: `FacpermsService`; attach as `BaseClient.facperms`.
- Module index: `src/services/facperms/index.ts`; exports service, `facpermsEndpoints`, `FacpermsEndpoints`, options, parameters, models, and result types.
- Root client and exports are reserved for the lead integration change.
- Tests: `tests/services/facperms.test.ts` and reviewed fixtures in `tests/fixtures/facperms-contracts.json`.

## API reference rows

| Service method | USOS method | HTTP | Auth |
| --- | --- | --- | --- |
| `facperms.delete()` | [`facperms/delete`](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#delete) | POST | Admin; Consumer required; Token ignored |
| `facperms.getEffectiveFacultyIds()` | [`facperms/effective_fac_ids`](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#effective_fac_ids) | GET | Admin; Consumer required; Token ignored |
| `facperms.getPermissionClass()` | [`facperms/fpclass`](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#fpclass) | GET | Consumer required; Token ignored |
| `facperms.getPermissionClassIndex()` | [`facperms/fpclass_index`](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#fpclass_index) | GET | Consumer required; Token ignored |
| `facperms.getPermissionClasses()` | [`facperms/fpclasses`](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#fpclasses) | GET | Consumer required; Token ignored |
| `facperms.hasFacultyPermission()` | [`facperms/has_facperm`](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#has_facperm) | GET | Consumer required; Token required; HTTPS |
| `facperms.replace()` | [`facperms/replace`](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#replace) | POST | Admin; Consumer required; Token ignored |
| `facperms.getSelect()` | [`facperms/select`](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#select) | GET | Admin; Consumer required; Token ignored |

## Validation

Passed `npm run typecheck` and the five focused service suites (18 tests, including mapping calls for all 80 institutional methods). Final root/client integration, full tests, build, packaging checks, and coverage refresh belong to the lead integration change.

## Contract notes

Permission-class and row selectors are required arrays. Permission mutation results preserve both successful `existed` values and HTTP-200 validation-failure user messages. `hasFacultyPermission()` requires a user Token and HTTPS; administrative row operations ignore user Tokens.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
