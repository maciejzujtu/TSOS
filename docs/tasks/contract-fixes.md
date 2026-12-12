# Contract corrections after the full endpoint audit

## Scope

Fix three findings from the 2026-12-12 audit: authentication metadata for five course-test reads, attendance's missing membership flag, and documented response types in both exam-report modules. One implementing owner handles service, tests, exports and documentation integration. Starting commit: `7143db4`.

## Reviewed contracts

Target: UJ `https://apps.usos.uj.edu.pl/`, requested and served machine version `7.3.1.1-0`, verified 2026-12-12. Reused the complete direct module references and all relevant `apiref/method` responses fetched during this session; public raw evidence and provenance remain in the ignored documentation cache.

| Contract | Evidence and application |
| --- | --- |
| [crstests](https://apps.usos.uj.edu.pl/developers/api/services/crstests/#course_test): course_test, folder_node_details, grade_node_details, node2, task_node_details | “Token: required”; Consumer required, HTTPS required, scope `crstests`. Correct endpoint metadata; shared core continues to enforce it. |
| [attendance](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#attendance) | `include_non_members`, optional, default `false`; expose `includeNonMembers` and preserve true/false/omission. |
| [examrep](https://apps.usos.uj.edu.pl/developers/api/services/examrep/) | Follow per-field references to grades, legacy course units and courses. Type IDs, booleans, language dictionaries, distributions, nullable course exams, and the documented term/course/list aggregates. |
| [examrep2](https://apps.usos.uj.edu.pl/developers/api/services/examrep2/) | `passes` is boolean; `decimal_value` is numeric (nullable grade values are preserved); model nested report sessions, grade types/values, groups, users, access causes and student grades. List-returning methods use their referenced selected result models. |

## Implementation and compatibility

Changed only `src/services/{crstests,attendance,examrep,examrep2}` contracts/mapping and regression tests. All selected result fields remain optional. Keep the existing public names, option and selector inputs, aliases, and wire formats. New collection result aliases are exported through the existing module/root export facades. The two previously generic list element models retain an unknown-valued extension index so assignment to `Record<string, unknown>[]` remains valid.

No new endpoints or client placements: the 593-path inventory is unchanged, so no generated coverage refresh is needed. No transport changes, dependency changes or live mutations.

## Deliberate remaining uncertainty

The documentation does not define the representations of legacy/current session status, the legacy `sessions` and `issuer_grades` outer containers, or the current `edit_access` flag. Those five fields retain explicit `unknown` with explanatory comments. Optional/nullable nested records account for absent grades, unassigned course units and no previous grader/update. These types do not provide runtime schema validation or prove real-account permissions.

## Verification

Passed: `npm run typecheck`; `npm test` (131 tests, zero failures); `npm run pack:check` (including build and package listing); `npm run test:package` (including build and installed-package smoke test); `git diff --check`. Regression coverage exercises all five auth failures before dispatch, valid signed requests and explicit Token overrides, attendance true/false/omission on the actual URL, public typed collections, nested selected fields and nullable grades. Compile-time checks reject a string `passes` field and preserve prior generic-record list assignments.
