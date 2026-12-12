# Housing endpoint implementation

Status: integrated and verified; focused and full verification passed. Checked public UJ metadata on 2026-12-01; all 24 module methods are implemented. No live mutations or credentials were used.

## Integration

- Class: `HousingService`; attach as `BaseClient.housing`.
- Module index: `src/services/housing/index.ts`; exports service, `housingEndpoints`, `HousingEndpoints`, options, parameters, models, and result types.
- Root client and exports are reserved for the lead integration change.
- Tests: `tests/services/housing.test.ts` and reviewed fixtures in `tests/fixtures/housing-contracts.json`.

## API reference rows

| Service method | USOS method | HTTP | Auth |
| --- | --- | --- | --- |
| `housing.getAllocationPeriod()` | [`housing/allocation_period`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#allocation_period) | GET | Consumer ignored; Token ignored |
| `housing.getAllocationPeriodIndex()` | [`housing/allocation_period_index`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#allocation_period_index) | GET | Consumer ignored; Token ignored |
| `housing.getAllocationPeriods()` | [`housing/allocation_periods`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#allocation_periods) | GET | Consumer ignored; Token ignored |
| `housing.getAssignment()` | [`housing/assignment`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#assignment) | GET | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.extendAssignment()` | [`housing/assignment_extend`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#assignment_extend) | POST | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.getAssignments()` | [`housing/assignments`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#assignments) | GET | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.checkIn()` | [`housing/check_in`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#check_in) | POST | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.checkOut()` | [`housing/check_out`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#check_out) | POST | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.getDormitories()` | [`housing/dormitories`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormitories) | GET | Consumer optional; Token optional; HTTPS |
| `housing.getDormitory()` | [`housing/dormitory`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormitory) | GET | Consumer optional; Token optional; HTTPS |
| `housing.getDormitoryIndex()` | [`housing/dormitory_index`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormitory_index) | GET | Consumer optional; Token optional |
| `housing.getDormitoryUser()` | [`housing/dormitory_user`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormitory_user) | GET | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.getDormitoryUsers()` | [`housing/dormitory_users`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormitory_users) | GET | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.getDormroom()` | [`housing/dormroom`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormroom) | GET | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.getDormroomType()` | [`housing/dormroom_type`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormroom_type) | GET | Consumer ignored; Token ignored |
| `housing.getDormroomTypeIndex()` | [`housing/dormroom_type_index`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormroom_type_index) | GET | Consumer ignored; Token ignored |
| `housing.getDormroomTypes()` | [`housing/dormroom_types`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormroom_types) | GET | Consumer ignored; Token ignored |
| `housing.getDormrooms()` | [`housing/dormrooms`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormrooms) | GET | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.getResidence()` | [`housing/residence`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#residence) | GET | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.getResidences()` | [`housing/residences`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#residences) | GET | Consumer required; Token required; HTTPS; scopes: dorm_admin |
| `housing.getResidentType()` | [`housing/resident_type`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#resident_type) | GET | Consumer ignored; Token ignored |
| `housing.getResidentTypeIndex()` | [`housing/resident_type_index`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#resident_type_index) | GET | Consumer ignored; Token ignored |
| `housing.getResidentTypes()` | [`housing/resident_types`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#resident_types) | GET | Consumer ignored; Token ignored |
| `housing.getUnusedAssignmentIds()` | [`housing/unused_assignment_ids`](https://apps.usos.uj.edu.pl/developers/api/services/housing/#unused_assignment_ids) | GET | Consumer required; Token required; HTTPS; scopes: dorm_admin |

## Validation

Passed `npm run typecheck` and the five focused service suites (18 tests, including mapping calls for all 80 institutional methods). Final root/client integration, full tests, build, packaging checks, and coverage refresh belong to the lead integration change.

## Contract notes

All selector-dependent model properties are optional; batch misses remain null. Index methods return a list or ID map according to `asObject`. `dormroom.number` is a string. `dormitory_users` has an upstream copy error in its returns prose (dormitory map); its name, arguments, description, and selector contract identify a user map, which is the model used here. Assignment and residence actions require the user Token and scope declared by their endpoint metadata.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
