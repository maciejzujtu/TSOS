# attendance endpoint expansion

Scope: 11 methods added to `AttendanceService`, including documented beta and deprecated contracts. Owner: lead agent. Checked: 2026-12-01 against live UJ `apiref/method` metadata and the [official reference](https://apps.usos.uj.edu.pl/developers/api/services/attendance/).

Public attachment: UserClient.attendance. Existing signatures are preserved. Types, endpoint definitions, mapping methods, and tests are module-local. Root/client integration and final validation are performed by the lead.

## API reference rows

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `attendance.getAttendanceList2()` | [attendance/attendance_list2](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#attendance_list2) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | fields: id; json; beta |
| `attendance.getAttendanceLists2()` | [attendance/attendance_lists2](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#attendance_lists2) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | fields: id; json; beta |
| `attendance.getAttendanceSummaries()` | [attendance/attendance_summaries](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#attendance_summaries) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | fields: student; json; beta |
| `attendance.getCourseUnit()` | [attendance/course_unit](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#course_unit) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | fields: id; json; beta |
| `attendance.createFromTimetable2()` | [attendance/create_from_tt2](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#create_from_tt2) | POST | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | no field selector; json; beta |
| `attendance.deleteAttendance()` | [attendance/delete_attendance](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#delete_attendance) | POST | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | no field selector; json; beta |
| `attendance.getGroup2()` | [attendance/group2](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#group2) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | fields: id; json; beta |
| `attendance.getStudentAttendances()` | [attendance/student_attendances](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#student_attendances) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | fields: attendance; json; beta |
| `attendance.updateAttendances()` | [attendance/update_attendances](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#update_attendances) | POST | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | no field selector; json; beta |
| `attendance.updateStudentAttendances()` | [attendance/update_student_attendances](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#update_student_attendances) | POST | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | no field selector; json; beta |
| `attendance.getUser2()` | [attendance/user2](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#user2) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | fields: id; json; beta |

## Validation

Integrated and verified. Typecheck, the full 127-test suite, build, package dry run, and installed-package smoke test pass. No live mutations or credentials used.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
