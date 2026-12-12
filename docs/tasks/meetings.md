# Meetings endpoint implementation

Scope: all 31 published missing methods in `services/meetings`. Contracts checked 2026-12-01 against live public `apiref/method` metadata and the linked official UJ reference.

## Integration

`MeetingsService` is attached as `BaseClient.meetings`; its module index is exported through the package root. The implementation uses the existing requester and preserves API defaults by omitting unspecified options. Model and options folders are separate; root endpoint definitions remain discoverable by the coverage audit.

## Method reference

| Service method | Official USOS method | HTTP | Auth | Notes |
| --- | --- | --- | --- | --- |
| `meetings.acceptParticipant()` | [`meetings/accept_participant`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#accept_participant) | POST | Consumer required; Token required | JSON result |
| `meetings.getAvailableMeetings()` | [`meetings/available_meetings`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#available_meetings) | GET | Consumer required; Token required | JSON result; `fields` default `id\|name\|comment\|open` |
| `meetings.getCart()` | [`meetings/cart`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#cart) | GET | Consumer required; Token required | JSON result; `fields` default `id` |
| `meetings.getCourseMeetings()` | [`meetings/course_meetings`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#course_meetings) | GET | Consumer required; Token required | JSON result; `fields` default `id\|name\|comment\|open` |
| `meetings.getCoursesWithMeetings()` | [`meetings/courses_with_meetings`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#courses_with_meetings) | GET | Consumer required; Token required | JSON result; `fields` default `id` |
| `meetings.deleteNote()` | [`meetings/delete_note`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#delete_note) | POST | Consumer required; Token required | JSON result |
| `meetings.generateMeetingDates()` | [`meetings/generate_meeting_dates`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#generate_meeting_dates) | GET | Consumer required; Token required | JSON result |
| `meetings.getMeetingSubstantiations()` | [`meetings/get_meeting_substantiations`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#get_meeting_substantiations) | GET | Consumer required; Token optional | JSON result; `fields` default `id\|name\|message\|type` |
| `meetings.getNote()` | [`meetings/get_note`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#get_note) | GET | Consumer required; Token required | JSON result; `fields` default `id\|creation_date\|content` |
| `meetings.getRejectionSubstantiations()` | [`meetings/get_rejection_substantiations`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#get_rejection_substantiations) | GET | Consumer required; Token optional | JSON result; `fields` default `id\|name\|message\|type` |
| `meetings.getLecturer()` | [`meetings/lecturer`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#lecturer) | GET | Consumer required; Token required | JSON result; `fields` default `id\|name\|comment\|open` |
| `meetings.getLecturerMeetingDates()` | [`meetings/lecturer_meeting_dates`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#lecturer_meeting_dates) | GET | Consumer required; Token required | JSON result; `fields` default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.getMeeting()` | [`meetings/meeting`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meeting) | GET | Consumer required; Token required | JSON result; `fields` default `id\|name\|comment\|open` |
| `meetings.getMeetingAllDates()` | [`meetings/meeting_all_dates`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meeting_all_dates) | GET | Consumer required; Token required | JSON result; `fields` default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.getMeetingDate()` | [`meetings/meeting_date`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meeting_date) | GET | Consumer required; Token required | JSON result; `fields` default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.getMeetingDateParticipants()` | [`meetings/meeting_date_participants`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meeting_date_participants) | GET | Consumer required; Token required | JSON result; `fields` default `id` |
| `meetings.getMeetingDates()` | [`meetings/meeting_dates`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meeting_dates) | GET | Consumer required; Token required | JSON result; `fields` default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.getMeetings()` | [`meetings/meetings`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meetings) | GET | Consumer required; Token required | JSON result; `fields` default `id\|name\|comment\|open` |
| `meetings.getNoteInstance()` | [`meetings/note`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#note) | GET | Consumer required; Token required | JSON result; `fields` default `id\|creation_date\|private_note\|public_note` |
| `meetings.getOpenMeetingDates()` | [`meetings/open_meeting_dates`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#open_meeting_dates) | GET | Consumer required; Token required | JSON result; `fields` default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.getParticipant()` | [`meetings/participant`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#participant) | GET | Consumer required; Token required | JSON result; `fields` default `id` |
| `meetings.getParticipants()` | [`meetings/participants`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#participants) | GET | Consumer required; Token required | JSON result; `fields` default `id` |
| `meetings.putNote()` | [`meetings/put_note`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#put_note) | POST | Consumer required; Token required | JSON result |
| `meetings.rejectParticipant()` | [`meetings/reject_participant`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#reject_participant) | POST | Consumer required; Token required | JSON result |
| `meetings.searchMeetingDates()` | [`meetings/search_meeting_dates`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#search_meeting_dates) | GET | Consumer required; Token required | JSON result; `fields` default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.signOff()` | [`meetings/sign_off`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#sign_off) | POST | Consumer required; Token required | JSON result |
| `meetings.signUp()` | [`meetings/sign_up`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#sign_up) | POST | Consumer required; Token required | JSON result |
| `meetings.signUpNonUsosPerson()` | [`meetings/sign_up_non_usos_person`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#sign_up_non_usos_person) | POST | Consumer required; Token required | JSON result |
| `meetings.signUpSpecificUser()` | [`meetings/sign_up_specific_user`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#sign_up_specific_user) | POST | Consumer required; Token required | JSON result |
| `meetings.getSubstantiation()` | [`meetings/substantiation`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#substantiation) | GET | Consumer required; Token optional | JSON result; `fields` default `id\|name\|message\|type` |
| `meetings.getUserCalendar()` | [`meetings/user_calendar`](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#user_calendar) | GET | Consumer required; Token required | JSON result; `fields` default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |

## Validation

Focused validation passed: 18 messaging-stream tests covering all 77 paths, contract metadata, parameter mapping, binary/multipart transport, JSON batches, auth rejection, null/falsy values, and retry behavior. `npm run typecheck` passed. Shared client/root integration and final package checks belong to the lead agent.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
