# Mailing endpoint implementation

Scope: all 6 published missing methods in `services/mailing`. Contracts checked 2026-12-01 against live public `apiref/method` metadata and the linked official UJ reference.

## Integration

`MailingService` is attached as `BaseClient.mailing`; its module index is exported through the package root. The implementation uses the existing requester and preserves API defaults by omitting unspecified options. Model and options folders are separate; root endpoint definitions remain discoverable by the coverage audit.

## Method reference

| Service method | Official USOS method | HTTP | Auth | Notes |
| --- | --- | --- | --- | --- |
| `mailing.checkMessageStatus()` | [`mailing/check_message_status`](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#check_message_status) | GET | Consumer required; Token ignored; Admin | JSON result |
| `mailing.checkMessagesStatus()` | [`mailing/check_messages_status`](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#check_messages_status) | GET | Consumer required; Token ignored; Admin | JSON result |
| `mailing.sendSimpleByTemplate()` | [`mailing/send_simple_by_template`](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#send_simple_by_template) | POST | Consumer required; Token ignored; Admin | JSON result; JSON-string `recipients` |
| `mailing.sendSimpleMessage()` | [`mailing/send_simple_message`](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#send_simple_message) | POST | Consumer required; Token ignored; Admin | JSON result |
| `mailing.sendSimpleMessages()` | [`mailing/send_simple_messages`](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#send_simple_messages) | POST | Consumer required; Token ignored; Admin | JSON result; JSON-string `param_sets` |
| `mailing.getSystemStatus()` | [`mailing/system_status`](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#system_status) | GET | Consumer optional; Token ignored | JSON result |

## Validation

Focused validation passed: 18 messaging-stream tests covering all 77 paths, contract metadata, parameter mapping, binary/multipart transport, JSON batches, auth rejection, null/falsy values, and retry behavior. `npm run typecheck` passed. Shared client/root integration and final package checks belong to the lead agent.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
