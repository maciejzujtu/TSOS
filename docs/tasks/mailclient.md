# Mailclient endpoint implementation

Scope: all 22 published missing methods in `services/mailclient`. Contracts checked 2026-12-01 against live public `apiref/method` metadata and the linked official UJ reference.

## Integration

`MailclientService` is attached as `BaseClient.mailclient`; its module index is exported through the package root. The implementation uses the existing requester and preserves API defaults by omitting unspecified options. Model and options folders are separate; root endpoint definitions remain discoverable by the coverage audit.

## Method reference

| Service method | Official USOS method | HTTP | Auth | Notes |
| --- | --- | --- | --- | --- |
| `mailclient.getAttachment()` | [`mailclient/attachment`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#attachment) | GET | Consumer required; Token required; scopes: mailclient | JSON result; `fields` default `id\|filename` |
| `mailclient.getAttachments()` | [`mailclient/attachments`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#attachments) | GET | Consumer required; Token required; scopes: mailclient | JSON result; `fields` default `id\|filename` |
| `mailclient.getCaseCategory()` | [`mailclient/case_category`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#case_category) | GET | Consumer required; Token optional; scopes: mailclient | JSON result; `fields` default `id\|name\|description` |
| `mailclient.getCaseCategories()` | [`mailclient/cases_categories`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#cases_categories) | GET | Consumer required; Token optional; scopes: mailclient | JSON result; `fields` default `id\|email\|email_description\|is_active\|faculty` |
| `mailclient.copyMessage()` | [`mailclient/copy_message`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#copy_message) | POST | Consumer required; Token required; scopes: mailclient | JSON result |
| `mailclient.createAndSendMessage()` | [`mailclient/create_and_send_message`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#create_and_send_message) | POST | Consumer required; Token optional; HTTPS; scopes: mailclient | JSON result |
| `mailclient.createMessage()` | [`mailclient/create_message`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#create_message) | POST | Consumer required; Token required; scopes: mailclient | JSON result |
| `mailclient.deleteAttachments()` | [`mailclient/delete_attachments`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#delete_attachments) | POST | Consumer required; Token required; scopes: mailclient | JSON result |
| `mailclient.deleteMessages()` | [`mailclient/delete_messages`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#delete_messages) | POST | Consumer required; Token required; scopes: mailclient | JSON result |
| `mailclient.getMessage()` | [`mailclient/message`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#message) | GET | Consumer required; Token optional; scopes: mailclient | JSON result; `fields` default `id\|subject` |
| `mailclient.getMessageAddressLimit()` | [`mailclient/message_address_limit`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#message_address_limit) | GET | Consumer required; Token optional; scopes: mailclient | JSON result |
| `mailclient.getMessages()` | [`mailclient/messages`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#messages) | GET | Consumer required; Token required; scopes: mailclient | JSON result; `fields` default `id\|subject` |
| `mailclient.putAttachment()` | [`mailclient/put_attachment`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#put_attachment) | POST | Consumer required; Token required; scopes: mailclient | Multipart `data` upload |
| `mailclient.getRecipients()` | [`mailclient/recipients`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#recipients) | GET | Consumer required; Token optional; scopes: mailclient | JSON result; `fields` required |
| `mailclient.getRecipientsGroup()` | [`mailclient/recipients_group`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#recipients_group) | GET | Consumer required; Token required; scopes: mailclient | JSON result; `fields` required |
| `mailclient.refreshRecipients()` | [`mailclient/refresh_recipients`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#refresh_recipients) | POST | Consumer required; Token optional; scopes: mailclient | JSON result |
| `mailclient.retrySendMessage()` | [`mailclient/retry_send_message`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#retry_send_message) | POST | Consumer required; Token required; scopes: mailclient | JSON result |
| `mailclient.sendMessage()` | [`mailclient/send_message`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#send_message) | POST | Consumer required; Token optional; scopes: mailclient | JSON result |
| `mailclient.updateAttachment()` | [`mailclient/update_attachment`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#update_attachment) | POST | Consumer required; Token required; scopes: mailclient | JSON result |
| `mailclient.updateMessage()` | [`mailclient/update_message`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#update_message) | POST | Consumer required; Token required; scopes: mailclient | JSON result |
| `mailclient.updateRecipientsGroup()` | [`mailclient/update_recipients_group`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#update_recipients_group) | POST | Consumer required; Token optional; scopes: mailclient | JSON result |
| `mailclient.getUserMessages()` | [`mailclient/user`](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#user) | GET | Consumer required; Token required; scopes: mailclient | JSON result; `fields` default `id\|subject` |

## Validation

Focused validation passed: 18 messaging-stream tests covering all 77 paths, contract metadata, parameter mapping, binary/multipart transport, JSON batches, auth rejection, null/falsy values, and retry behavior. `npm run typecheck` passed. Shared client/root integration and final package checks belong to the lead agent.

`fromInstAddressId: null` emits the literal wire sentinel `"null"`; undefined omits the parameter. Attachment data uses multipart; an unspecified filename comes from `File.name` or a fallback. Delivery and retry methods remain explicit caller actions.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
