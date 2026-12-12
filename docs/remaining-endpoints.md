# Remaining USOS endpoints

This backlog compares TSOS endpoint definitions with the Jagiellonian University installation. The generated inventory below lists every missing method, including beta, administrative, and deprecated methods. Counts describe declared paths, not verification of existing wrappers' full contracts or availability at other universities.

Use the [architecture](architecture.md) for module boundaries and the [implementation plan](implementation-plan.md) for future-agent work packages. The inventory below remains the source for exact missing paths.

## Expansion status

The 2026-12-01 expansion implements all 298 methods from the original backlog, including nine deprecated compatibility wrappers. All 593 methods in the current UJ index now have endpoint definitions and public wrappers. See [the API reference](api.md#endpoint-expansion) for the new methods and [the execution record](tasks/endpoint-expansion.md) for validation and upstream contract gaps.

The [implementation plan](implementation-plan.md) preserves the original 28 module boundaries and delivery batches. Its counts are the initial baseline; the generated inventory below determines current coverage. For future upstream additions, verify contracts and extend the corresponding module under the existing architecture and contribution rules.

## Refresh the inventory

```sh
npm run audit:endpoints -- --write
```

Without `--write`, the command prints the generated section. It makes anonymous, read-only metadata requests, uses four concurrent detail requests, and does not load `.env` or invoke the missing endpoints. A failed metadata request aborts the refresh before writing the document. The expansion summary above is maintained by hand; everything below the marker is generated.

<!-- endpoint-audit -->

## Generated endpoint inventory

Checked: 2026-12-01 (Europe/Warsaw). Source: [UJ method index](https://apps.usos.uj.edu.pl/services/apiref/method_index) and [method metadata](https://apps.usos.uj.edu.pl/developers/api/services/apiref/#method).

- Published methods: **593**.
- Matching TSOS definitions: **593** (100.0%).
- Missing definitions: **0**.
- Missing nondeprecated, noninternal methods: **0**.
- Missing deprecated methods: **0**; beta methods: **0**; internal methods: **0**. These flags can overlap.
- Local definitions absent from this installation's index: **0**.

### Service coverage

| Service | Defined and published | Published | Missing |
| --- | ---: | ---: | ---: |
| `adm_documents` | 6 | 6 | 0 |
| `apiref` | 4 | 4 | 0 |
| `apisrv` | 5 | 5 | 0 |
| `apistlog` | 2 | 2 | 0 |
| `attendance` | 21 | 21 | 0 |
| `blobbox` | 15 | 15 | 0 |
| `calendar` | 2 | 2 | 0 |
| `cards` | 12 | 12 | 0 |
| `committees` | 4 | 4 | 0 |
| `courses` | 17 | 17 | 0 |
| `credits` | 2 | 2 | 0 |
| `crstests` | 55 | 55 | 0 |
| `csgroups` | 6 | 6 | 0 |
| `emrex` | 4 | 4 | 0 |
| `events` | 7 | 7 | 0 |
| `events2` | 27 | 27 | 0 |
| `examrep` | 6 | 6 | 0 |
| `examrep2` | 13 | 13 | 0 |
| `exams` | 17 | 17 | 0 |
| `fac` | 6 | 6 | 0 |
| `facperms` | 8 | 8 | 0 |
| `fileshare` | 3 | 3 | 0 |
| `geo` | 8 | 8 | 0 |
| `grades` | 11 | 11 | 0 |
| `groups` | 9 | 9 | 0 |
| `guide` | 7 | 7 | 0 |
| `housing` | 24 | 24 | 0 |
| `instaddr` | 8 | 8 | 0 |
| `internships` | 2 | 2 | 0 |
| `mailclient` | 22 | 22 | 0 |
| `mailing` | 6 | 6 | 0 |
| `meetings` | 31 | 31 | 0 |
| `mobility` | 49 | 49 | 0 |
| `news` | 4 | 4 | 0 |
| `oauth` | 6 | 6 | 0 |
| `oauth2` | 1 | 1 | 0 |
| `payments` | 8 | 8 | 0 |
| `phones` | 4 | 4 | 0 |
| `photos` | 6 | 6 | 0 |
| `pit` | 3 | 3 | 0 |
| `plctests` | 6 | 6 | 0 |
| `prgroups` | 13 | 13 | 0 |
| `progs` | 8 | 8 | 0 |
| `registrations` | 18 | 18 | 0 |
| `slips` | 27 | 27 | 0 |
| `statements` | 7 | 7 | 0 |
| `surveys` | 10 | 10 | 0 |
| `terms` | 4 | 4 | 0 |
| `theses` | 11 | 11 | 0 |
| `tt` | 12 | 12 | 0 |
| `uprefs` | 4 | 4 | 0 |
| `users` | 22 | 22 | 0 |

### Gaps in existing services


### Services not yet implemented

### Deprecated replacements

| Missing deprecated method | Replacement from metadata |
| --- | --- |
