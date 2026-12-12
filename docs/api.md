# TSOS API Reference

This document describes the TSOS client, authentication models, errors, and supported modules. Detailed endpoint documentation is available on the [official USOS API website](https://apps.usos.uj.edu.pl/developers/api/).

The per-method tables cover the six v0.5 services and all 298 expansion methods. See [remaining endpoints](remaining-endpoints.md) for coverage across all services and [contributing](../CONTRIBUTING.md) for implementation rules.

## Table of contents

- [Conventions](#conventions)
- [Client classes](#client-classes)
- [Client configuration](#client-configuration)
- [Authentication model](#authentication-model)
- [Error model](#error-model)
- [v0.5 services](#v05-services)
- [Endpoint expansion](#endpoint-expansion)

## Conventions

- All service methods use `camelCase` TypeScript names and map parameters to the names required by USOS.
- Optional `fields` parameters are arrays of exported field-name union types. TSOS serializes them to USOS selectors.
- Identifiers accept the exported identifier type shown in the signature. Several USOS identifiers permit both strings and numbers.
- `GET` and `POST` below identify the underlying USOS method definition. TSOS performs request serialization and OAuth signing.
- Deprecated wrapper methods remain available for compatibility and are explicitly marked.

## Client classes

| Class | Construction | Authorization | Services |
| --- | --- | --- | --- |
| `UsosClient` | `new UsosClient(options)` | Anonymous or Consumer | `admDocuments`, `apiref`, `apisrv`, `blobbox`, `calendar`, `cards`, `committees`, `courses`, `credits`, `crstests`, `csgroups`, `events`, `events2`, `examrep`, `examrep2`, `exams`, `fac`, `facperms`, `fileshare`, `geo`, `grades`, `groups`, `guide`, `housing`, `instaddr`, `mailclient`, `mailing`, `meetings`, `mobility`, `news`, `oauth`, `payments`, `phones`, `photos`, `plctests`, `prgroups`, `progs`, `registrations`, `slips`, `surveys`, `terms`, `theses`, `tt`, `uprefs`, `users` |
| `UserClient` | `client.withAccessToken(accessToken)` | Consumer and user Access Token | Base services with `attendance` and `oauth` |
| `AdminClient` | `client.asAdministrator()` | Administrative Consumer | Base services with `oauth`, `apistlog`, `internships`, `emrex`, `pit`, `oauth2`, and `statements`; some operations also require an explicit user Access Token |

## Client configuration

```ts
interface ClientOptions {
    baseUrl: string | URL
    fetch?: typeof globalThis.fetch
    timeoutMs?: number
    consumer?: { key: string; secret: string }
}
```

| Option | Required | Description |
| --- | --- | --- |
| `baseUrl` | Yes | Base URL of the available USOS API installations |
| `fetch` | No | Fetch-compatible transport. |
| `timeoutMs` | No | Default request timeout in milliseconds. |
| `consumer` | No | OAuth 1.0a Consumer key and secret. Required for `UserClient` or `AdminClient` objects. |

## Authentication model

TSOS validates endpoint requirements before dispatch. The access labels used in this document have the following meanings:

| Authentication model | Consumer credentials | Access Token | Administrative authorization |
| --- | --- | --- | --- |
| Public | Not required | Not required | Not required |
| Client authentication | Required | Optional or required, depending on the endpoint | Not required |
| Administrator authentication | Required | Endpoint-dependent | Required |

### OAuth 1.0a flow

```ts
const requestToken = await client.oauth.getRequestToken(callbackUrl, ["personal"])
const authorizationUrl = client.oauth.getAuthorizeUrl(
    requestToken.oauth_token,
    "confirm_user",
)

// Redirect the user to authorizationUrl. After the callback:
const accessToken = await client.oauth.getAccessToken(
    requestToken.oauth_token,
    requestToken.oauth_token_secret,
    verifier,
)

const userClient = client.withAccessToken({
    token: accessToken.oauth_token,
    secret: accessToken.oauth_token_secret,
})
```

Consumer secrets, request-token secrets, and Access Token secrets must remain in trusted server-side storage. They must not be embedded in browser code, logs, or source control.

## Error model

| Error | Meaning | Details |
| --- | --- | --- |
| `UsosConfigurationError` | Invalid client configuration. | Message |
| `UsosAuthenticationError` | Required authentication is missing. | Message |
| `UsosApiError` | USOS rejected the request. | `status`, `endpoint`, `responseBody`, `responseJson` |
| `UsosNetworkError` | The request failed, timed out, or was cancelled. | `kind`, `endpoint`, `originalError` |

## v0.5 services

The six v0.5 services are properties of every client context. Each method takes a typed `options` object, including an optional `accessToken` override when the USOS method accepts a token. TSOS checks credential kind and HTTPS requirements before sending the request; USOS validates scopes and permissions. Field selectors are arrays and are serialized with USOS pipe syntax.

`photos.getPhoto()` returns an `ArrayBuffer`. `photos.updatePhoto()` accepts a `Blob` and an optional `filename`; USOS requires an Administrative Consumer and a user Access Token for the upload. The `events2.update*()` methods send `options.body` as JSON in the POST body. `phones.replace()` JSON encodes its `data` list. Mutations are never retried automatically.

The table below maps every new TSOS method to the [UJ USOS API reference](https://apps.usos.uj.edu.pl/developers/api/). `Consumer` means Consumer credentials are required; `Token` means a user Access Token is required; `Admin` means an Administrative Consumer is required.

| Service method | USOS method | HTTP | Auth |
| --- | --- | --- | --- |
| `client.events.getNotifierStatus()` | [`events/notifier_status`](https://apps.usos.uj.edu.pl/developers/api/services/events/#notifier_status) | GET | Public |
| `client.events.registerFcmToken()` | [`events/register_fcm_token`](https://apps.usos.uj.edu.pl/developers/api/services/events/#register_fcm_token) | POST | Consumer, Token |
| `client.events.getRegisteredFcmTokens()` | [`events/registered_fcm_tokens`](https://apps.usos.uj.edu.pl/developers/api/services/events/#registered_fcm_tokens) | GET | Consumer, Token |
| `client.events.subscribeEvent()` | [`events/subscribe_event`](https://apps.usos.uj.edu.pl/developers/api/services/events/#subscribe_event) | POST | Consumer |
| `client.events.getSubscriptions()` | [`events/subscriptions`](https://apps.usos.uj.edu.pl/developers/api/services/events/#subscriptions) | GET | Consumer |
| `client.events.testMyFcm()` | [`events/test_my_fcm`](https://apps.usos.uj.edu.pl/developers/api/services/events/#test_my_fcm) | POST | Consumer, Token |
| `client.events.unsubscribe()` | [`events/unsubscribe`](https://apps.usos.uj.edu.pl/developers/api/services/events/#unsubscribe) | POST | Consumer |
| `client.events2.addRecipient()` | [`events2/add_recipient`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#add_recipient) | POST | Consumer, Token, scope: events |
| `client.events2.deleteRecipient()` | [`events2/delete_recipient`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#delete_recipient) | POST | Consumer, Token, scope: events |
| `client.events2.deleteStatement()` | [`events2/delete_statement`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#delete_statement) | POST | Optional Consumer |
| `client.events2.getDistributionChannel()` | [`events2/distribution_channel`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#distribution_channel) | GET | Optional Consumer |
| `client.events2.getEventChannel()` | [`events2/event_channel`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#event_channel) | GET | Optional Consumer |
| `client.events2.getEventChannelPreference()` | [`events2/event_channel_preference`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#event_channel_preference) | GET | Consumer, Token, scope: events |
| `client.events2.getEventPreference()` | [`events2/event_preference`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#event_preference) | GET | Consumer, Token, scope: events |
| `client.events2.getEventType()` | [`events2/event_type`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#event_type) | GET | Optional Consumer |
| `client.events2.getEventTypeSchedule()` | [`events2/event_type_schedule`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#event_type_schedule) | GET | Optional Consumer |
| `client.events2.getEventTypesIndex()` | [`events2/event_types_index`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#event_types_index) | GET | Optional Consumer |
| `client.events2.generateOneTimeCode()` | [`events2/generate_one_time_code`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#generate_one_time_code) | POST | Consumer, Token |
| `client.events2.generateOneTimeCode2()` | [`events2/generate_one_time_code2`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#generate_one_time_code2) | POST | Consumer, Token |
| `client.events2.getLatestNotifications()` | [`events2/latest_notifications`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#latest_notifications) | GET | Consumer, Token, scope: events |
| `client.events2.getNotificationChannelsIndex()` | [`events2/notification_channels_index`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#notification_channels_index) | GET | Optional Consumer |
| `client.events2.getNotificationsSchedule()` | [`events2/notifications_schedule`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#notifications_schedule) | GET | Optional Consumer |
| `client.events2.getNotificationsScheduleIndex()` | [`events2/notifications_schedule_index`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#notifications_schedule_index) | GET | Optional Consumer |
| `client.events2.getPersonalizedStatements()` | [`events2/personalized_statements`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#personalized_statements) | GET | Optional Consumer |
| `client.events2.searchStatements()` | [`events2/search_statements`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#search_statements) | GET | Optional Consumer |
| `client.events2.sendNotification()` | [`events2/send_notification`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#send_notification) | POST | Admin |
| `client.events2.getStatement()` | [`events2/statement`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#statement) | GET | Optional Consumer |
| `client.events2.updateEventChannel()` | [`events2/update_event_channel`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#update_event_channel) | POST | Optional Consumer |
| `client.events2.updateEventSchedule()` | [`events2/update_event_schedule`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#update_event_schedule) | POST | Optional Consumer |
| `client.events2.updateEventType()` | [`events2/update_event_type`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#update_event_type) | POST | Consumer, Token |
| `client.events2.updateStatement()` | [`events2/update_statement`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#update_statement) | POST | Optional Consumer |
| `client.events2.updateUserPreference()` | [`events2/update_user_preference`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#update_user_preference) | POST | Optional Consumer |
| `client.events2.getUserPreferences()` | [`events2/user_preferences`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#user_preferences) | GET | Consumer, Token, scope: events |
| `client.events2.validateOneTimeCode()` | [`events2/validate_one_time_code`](https://apps.usos.uj.edu.pl/developers/api/services/events2/#validate_one_time_code) | POST | Consumer, Token |
| `client.news.getArticle()` | [`news/article`](https://apps.usos.uj.edu.pl/developers/api/services/news/#article) | GET | Consumer, optional Token |
| `client.news.getArticles()` | [`news/articles`](https://apps.usos.uj.edu.pl/developers/api/services/news/#articles) | GET | Consumer, optional Token |
| `client.news.getCategoryIndex()` | [`news/category_index`](https://apps.usos.uj.edu.pl/developers/api/services/news/#category_index) | GET | Consumer, optional Token |
| `client.news.search()` | [`news/search`](https://apps.usos.uj.edu.pl/developers/api/services/news/#search) | GET | Consumer, optional Token |
| `client.uprefs.changePreference()` | [`uprefs/change_preference`](https://apps.usos.uj.edu.pl/developers/api/services/uprefs/#change_preference) | POST | Consumer, Token, scope: change_all_preferences |
| `client.uprefs.getPreference()` | [`uprefs/preference`](https://apps.usos.uj.edu.pl/developers/api/services/uprefs/#preference) | GET | Consumer, Token |
| `client.uprefs.getPreferences()` | [`uprefs/preferences`](https://apps.usos.uj.edu.pl/developers/api/services/uprefs/#preferences) | GET | Consumer, optional Token |
| `client.uprefs.getValues()` | [`uprefs/values`](https://apps.usos.uj.edu.pl/developers/api/services/uprefs/#values) | GET | Admin |
| `client.photos.canSeePhoto()` | [`photos/can_see_photo`](https://apps.usos.uj.edu.pl/developers/api/services/photos/#can_see_photo) | GET | Optional Consumer |
| `client.photos.deletePhoto()` | [`photos/delete_photo`](https://apps.usos.uj.edu.pl/developers/api/services/photos/#delete_photo) | POST | Admin, Token |
| `client.photos.getMyPhotoVisibility()` | [`photos/my_photo_visibility`](https://apps.usos.uj.edu.pl/developers/api/services/photos/#my_photo_visibility) | GET | Consumer, Token, scope: photo |
| `client.photos.getPhoto()` | [`photos/photo`](https://apps.usos.uj.edu.pl/developers/api/services/photos/#photo) | GET | Optional Consumer |
| `client.photos.getSettings()` | [`photos/settings`](https://apps.usos.uj.edu.pl/developers/api/services/photos/#settings) | GET | Admin |
| `client.photos.updatePhoto()` | [`photos/update_photo`](https://apps.usos.uj.edu.pl/developers/api/services/photos/#update_photo) | POST | Admin, Token |
| `client.phones.getPhoneNumber()` | [`phones/phone_number`](https://apps.usos.uj.edu.pl/developers/api/services/phones/#phone_number) | GET | Optional Consumer |
| `client.phones.getPhoneType()` | [`phones/phone_type`](https://apps.usos.uj.edu.pl/developers/api/services/phones/#phone_type) | GET | Public |
| `client.phones.replace()` | [`phones/replace`](https://apps.usos.uj.edu.pl/developers/api/services/phones/#replace) | POST | Admin |
| `client.phones.select()` | [`phones/select`](https://apps.usos.uj.edu.pl/developers/api/services/phones/#select) | GET | Admin |

## Endpoint expansion

All 298 methods from the expansion baseline are implemented, including nine deprecated compatibility wrappers. The 2026-12-01 live UJ audit now matches all **593 published methods**. Each new service uses named options and explicit wire mapping; `client` below refers to the appropriate client context. Administrative-only services are available on `AdminClient`; attendance remains on `UserClient`.

JSON results use USOS's default JSON format. XML downloads and PDF/image/blob bytes use explicit text or ArrayBuffer decoding. Field defaults below are upstream defaults; omitting an option preserves them. Nested selectors use the existing array syntax, for example `fields: ["id", "user[id|first_name]"]`.

### Contract details and upstream gaps

Contract corrections verified against UJ `7.3.1.1-0` on 2026-12-12:

- `crstests.getCourseTest()`, `getFolderNodeDetails()`, `getGradeNodeDetails()`, `getNode2()`, and `getTaskNodeDetails()` require Consumer credentials, a user Token, HTTPS, and the `crstests` scope. Missing credentials and insecure URLs now fail before dispatch. [Official contracts](https://apps.usos.uj.edu.pl/developers/api/services/crstests/#course_test).
- `attendance.getAttendance({ listId, includeNonMembers })` forwards the optional `include_non_members` flag. `true` includes existing records for students no longer on the list; `false` is sent explicitly; omission keeps the upstream default `false`. [Official contract](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#attendance).
- `examrep` and `examrep2` expose typed selected fields, nested report/grade references, and collection results. Numeric grades, boolean flags, LangDict values and documented nullable grade values retain their wire representation. Unselected fields remain optional. Existing method names, options and selector strings are preserved. [Legacy reference](https://apps.usos.uj.edu.pl/developers/api/services/examrep/), [current report reference](https://apps.usos.uj.edu.pl/developers/api/services/examrep2/).
- Response details that remain unspecified retain `unknown`: both session status representations, `examrep.exam.sessions` and `issuer_grades` outer containers, and `examrep2.examrep.edit_access` representation. The reference links their contents or describes their purpose without defining those representations. No live-account behavior or mutations were used to infer missing shapes.


- `plctests.updateResult({ oldValue: null })` sends the literal null marker for an absent previous result; omitting `oldValue` skips the concurrency check. Batch `oldValues` retains JSON nulls and must have the same keys as `newValues`.
- `surveys.fillOut2()` JSON encodes each question's answer list and nullable comment. A null final comment is explicit. `mailclient.updateMessage({ fromInstAddressId: null })` clears the institutional sender selection.
- Multipart methods accept Blob inputs and optional filenames. Signed uploads use the existing PLAINTEXT signer and enforce HTTPS; request signing and body handling stay in core.
- HTTP 200 mutation failures returned as data remain observable, including algorithm-test errors, receipt authorization errors, and housing/slip operation results. Mutations are not retried automatically.
- `oauth2.getImpersonatedToken()` returns `unknown` because upstream does not describe the token JSON shape. It provides issuance only, not bearer authentication for other methods. `cards.getUserCards()` also retains an unknown outer container because its reference does not specify that shape.
- Selected mobility technical fields, meetings action fields, guide page/entry title values, the algorithm error's grade-type extra, and credit breakdown interiors retain unknown types where their representation is undocumented.
- The EMREX download description specifies an ELMO file while its returns section points to a storage response. `emrex.getElmo()` preserves text as the XML contract indicates; confirm this upstream discrepancy before relying on installation-specific behavior.
- The deprecated survey reference names `services/views/survey2`; the published replacement is `services/surveys/survey2`, which TSOS exposes as `surveys.getSurvey2()`.

The [execution record](tasks/endpoint-expansion.md) and module notes record reviewed sources and validation. Tests use synthetic responses and metadata snapshots; endpoint coverage does not establish real-account permissions or successful live mutations.

### adm_documents

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `admDocuments.getDocument()` | [adm_documents/document](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#document) | GET | Consumer: required; Token: optional; HTTPS; scopes: adm_documents | json result; fields default `id\|published_date\|delivered_date\|id_blobbox\|actions\|name\|status\|type\|type_name` |
| `admDocuments.generateCode()` | [adm_documents/generate_code](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#generate_code) | POST | Consumer: required; Token: optional; HTTPS; scopes: adm_documents | json result |
| `admDocuments.getUpd()` | [adm_documents/get_upd](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#get_upd) | GET | Consumer: required; Token: required; HTTPS; scopes: adm_documents | text result |
| `admDocuments.getUpo()` | [adm_documents/get_upo](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#get_upo) | GET | Consumer: required; Token: required; HTTPS; scopes: adm_documents | text result |
| `admDocuments.receive()` | [adm_documents/receive](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#receive) | POST | Consumer: required; Token: optional; HTTPS; scopes: adm_documents | json result |
| `admDocuments.getUserDocuments()` | [adm_documents/user_documents](https://apps.usos.uj.edu.pl/developers/api/services/adm_documents/#user_documents) | GET | Consumer: required; Token: optional; HTTPS; scopes: adm_documents | json result; fields default `id\|published_date\|delivered_date\|id_blobbox\|actions\|name\|status\|type\|type_name` |

### apistlog

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `apistlog.getFormatted()` | [apistlog/formatted](https://apps.usos.uj.edu.pl/developers/api/services/apistlog/#formatted) | GET | Admin; Token: ignored | json result; fields default `period\|method_name\|all_calls\|all_runtime\|all_avg_runtime`; beta |
| `apistlog.getRaw()` | [apistlog/raw](https://apps.usos.uj.edu.pl/developers/api/services/apistlog/#raw) | GET | Admin; Token: ignored | json result; fields default `period\|method_name\|all_calls\|all_runtime\|all_avg_runtime`; beta |

### attendance

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `attendance.getAttendanceList2()` | [attendance/attendance_list2](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#attendance_list2) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; fields default `id`; beta |
| `attendance.getAttendanceLists2()` | [attendance/attendance_lists2](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#attendance_lists2) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; fields default `id`; beta |
| `attendance.getAttendanceSummaries()` | [attendance/attendance_summaries](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#attendance_summaries) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; fields default `student`; beta |
| `attendance.getCourseUnit()` | [attendance/course_unit](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#course_unit) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; fields default `id`; beta |
| `attendance.createFromTimetable2()` | [attendance/create_from_tt2](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#create_from_tt2) | POST | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; beta |
| `attendance.deleteAttendance()` | [attendance/delete_attendance](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#delete_attendance) | POST | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; beta |
| `attendance.getGroup2()` | [attendance/group2](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#group2) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; fields default `id`; beta |
| `attendance.getStudentAttendances()` | [attendance/student_attendances](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#student_attendances) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; fields default `attendance`; beta |
| `attendance.updateAttendances()` | [attendance/update_attendances](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#update_attendances) | POST | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; beta |
| `attendance.updateStudentAttendances()` | [attendance/update_student_attendances](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#update_student_attendances) | POST | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; beta |
| `attendance.getUser2()` | [attendance/user2](https://apps.usos.uj.edu.pl/developers/api/services/attendance/#user2) | GET | Consumer: required; Token: required; HTTPS; scopes: staff_perspective | json result; fields default `id`; beta |

### blobbox

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `blobbox.getBlob()` | [blobbox/blob](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#blob) | GET | Admin; Token: ignored | json result; fields default `(all)` |
| `blobbox.getBlobs()` | [blobbox/blobs](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#blobs) | GET | Admin; Token: ignored | json result; fields default `None` |
| `blobbox.chmod()` | [blobbox/chmod](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#chmod) | POST | Admin; Token: ignored | json result |
| `blobbox.getConsumerUsage()` | [blobbox/consumer](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#consumer) | GET | Admin; Token: ignored | json result; fields default `hard_count\|hard_vsize` |
| `blobbox.deleteBlobs()` | [blobbox/delete](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#delete) | POST | Admin; Token: ignored | json result |
| `blobbox.getContents()` | [blobbox/get](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#get) | GET | Consumer: required; Token: ignored | arrayBuffer result |
| `blobbox.inspectBlob()` | [blobbox/inspect_blob](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#inspect_blob) | GET | Consumer: optional; Token: ignored | json result; beta |
| `blobbox.put()` | [blobbox/put](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#put) | POST | Admin; Token: optional; HTTPS | json result |
| `blobbox.putBase64()` | [blobbox/put_base64](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#put_base64) | POST | Admin; Token: optional | json result |
| `blobbox.putSha1()` | [blobbox/put_sha1](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#put_sha1) | POST | Admin; Token: optional | json result |
| `blobbox.putText()` | [blobbox/put_text](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#put_text) | POST | Admin; Token: optional | json result |
| `blobbox.putUnsigned()` | [blobbox/put_unsigned](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#put_unsigned) | POST | Consumer: ignored; Token: ignored | json result |
| `blobbox.getUserUsage()` | [blobbox/user](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#user) | GET | Admin; Token: ignored | json result; fields default `hard_count\|hard_vsize` |
| `blobbox.getUsersUsage()` | [blobbox/users](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#users) | GET | Admin; Token: ignored | json result; fields default `hard_count\|hard_vsize` |
| `blobbox.getAllUsersUsage()` | [blobbox/users_all](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#users_all) | GET | Admin; Token: ignored | json result; fields default `hard_count\|hard_vsize` |

### cards

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `cards.getCard()` | [cards/card](https://apps.usos.uj.edu.pl/developers/api/services/cards/#card) | GET | Admin; Token: ignored | json result; fields default `None` |
| `cards.checkOrdersStatus()` | [cards/check_orders_status](https://apps.usos.uj.edu.pl/developers/api/services/cards/#check_orders_status) | POST | Admin; Token: ignored; HTTPS | json result |
| `cards.makeMcardOrder()` | [cards/make_mcard_order](https://apps.usos.uj.edu.pl/developers/api/services/cards/#make_mcard_order) | POST | Consumer: required; Token: required; HTTPS; scopes: cards | json result |
| `cards.markStudentCardProlonged()` | [cards/mark_student_card_prolonged](https://apps.usos.uj.edu.pl/developers/api/services/cards/#mark_student_card_prolonged) | POST | Admin; Token: ignored; HTTPS | json result |
| `cards.getMcard()` | [cards/mcard](https://apps.usos.uj.edu.pl/developers/api/services/cards/#mcard) | GET | Consumer: required; Token: required; HTTPS; scopes: cards | json result; fields default `why_cannot_order\|why_cannot_revoke\|orders`; deprecated |
| `cards.getMcard2()` | [cards/mcard2](https://apps.usos.uj.edu.pl/developers/api/services/cards/#mcard2) | GET | Consumer: required; Token: required; HTTPS; scopes: cards | json result; fields default `why_cannot_order\|why_cannot_revoke\|expected_expiration_date\|latest_order\|orders` |
| `cards.getMcardOrder()` | [cards/mcard_order](https://apps.usos.uj.edu.pl/developers/api/services/cards/#mcard_order) | GET | Consumer: required; Token: required; HTTPS; scopes: cards | json result; fields default `id\|order_date\|status\|token\|distribution_pass\|student_number\|expiration_date`; deprecated |
| `cards.getMcardOrder2()` | [cards/mcard_order2](https://apps.usos.uj.edu.pl/developers/api/services/cards/#mcard_order2) | GET | Consumer: required; Token: required; HTTPS; scopes: cards | json result; fields default `id\|order_date\|status\|token\|distribution_pass\|student_number\|expiration_date` |
| `cards.revokeMcard()` | [cards/revoke_mcard](https://apps.usos.uj.edu.pl/developers/api/services/cards/#revoke_mcard) | POST | Consumer: required; Token: required; HTTPS; scopes: cards | json result |
| `cards.getStudentCardData()` | [cards/student_card_data](https://apps.usos.uj.edu.pl/developers/api/services/cards/#student_card_data) | GET | Admin; Token: ignored; HTTPS | json result; fields default `certificate\|system_key\|card_key\|structure\|expiration_date\|date_of_write\|student_number\|can_be_written\|card` |
| `cards.getUser()` | [cards/user](https://apps.usos.uj.edu.pl/developers/api/services/cards/#user) | GET | Consumer: required; Token: required; scopes: cards | json result |
| `cards.getUserCards()` | [cards/user_cards](https://apps.usos.uj.edu.pl/developers/api/services/cards/#user_cards) | GET | Consumer: required; Token: required; HTTPS; scopes: cards | json result; fields default `certificate\|system_key\|card_key\|structure\|expiration_date\|date_of_write\|student_number\|can_be_written\|card` |

### committees

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `committees.getCommittee()` | [committees/committee](https://apps.usos.uj.edu.pl/developers/api/services/committees/#committee) | GET | Consumer: optional; Token: optional | json result; fields default `name\|id\|faculty\|end_date\|start_date\|functions`; beta |
| `committees.getCommitteesIndex()` | [committees/committees_index](https://apps.usos.uj.edu.pl/developers/api/services/committees/#committees_index) | GET | Consumer: optional; Token: optional | json result; fields default `name\|id\|faculty\|end_date\|start_date`; beta |
| `committees.getFunction()` | [committees/function](https://apps.usos.uj.edu.pl/developers/api/services/committees/#function) | GET | Consumer: optional; Token: optional | json result; fields default `id\|name`; beta |
| `committees.getMember()` | [committees/member](https://apps.usos.uj.edu.pl/developers/api/services/committees/#member) | GET | Admin; Token: ignored; HTTPS | json result; fields default `user\|committee_id\|function_id\|start_date\|end_date\|comment`; beta |

### credits

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `credits.getStudentProgramme()` | [credits/student_programme](https://apps.usos.uj.edu.pl/developers/api/services/credits/#student_programme) | GET | Admin; Token: ignored | json result |
| `credits.getUsedSum()` | [credits/used_sum](https://apps.usos.uj.edu.pl/developers/api/services/credits/#used_sum) | GET | Consumer: required; Token: required; scopes: studies | json result |

### crstests

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `crstests.testAlgorithm()` | [crstests/test_algorithm](https://apps.usos.uj.edu.pl/developers/api/services/crstests/#test_algorithm) | POST | Consumer: required; Token: required; HTTPS; scopes: crstests | json result |

### csgroups

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `csgroups.create()` | [csgroups/create](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#create) | POST | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | json result; beta |
| `csgroups.getCustomGroup()` | [csgroups/custom_group](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#custom_group) | GET | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | json result; fields default `id\|name`; beta |
| `csgroups.getCustomGroups()` | [csgroups/custom_groups](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#custom_groups) | GET | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | json result; fields default `id\|name`; beta |
| `csgroups.delete()` | [csgroups/delete](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#delete) | POST | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | json result; beta |
| `csgroups.update()` | [csgroups/update](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#update) | POST | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | json result; beta |
| `csgroups.getUser()` | [csgroups/user](https://apps.usos.uj.edu.pl/developers/api/services/csgroups/#user) | GET | Consumer: required; Token: required; HTTPS; scopes: studies, mailclient | json result; fields default `id\|name`; beta |

### emrex

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `emrex.deleteElmo()` | [emrex/delete_elmo](https://apps.usos.uj.edu.pl/developers/api/services/emrex/#delete_elmo) | POST | Admin; Token: ignored; HTTPS | json result; beta |
| `emrex.getElmo()` | [emrex/get_elmo](https://apps.usos.uj.edu.pl/developers/api/services/emrex/#get_elmo) | GET | Admin; Token: ignored; HTTPS | text result; beta |
| `emrex.putElmo()` | [emrex/put_elmo](https://apps.usos.uj.edu.pl/developers/api/services/emrex/#put_elmo) | POST | Admin; Token: ignored; HTTPS | json result; beta |
| `emrex.saveAsDocument()` | [emrex/save_as_document](https://apps.usos.uj.edu.pl/developers/api/services/emrex/#save_as_document) | POST | Admin; Token: required; HTTPS | json result; beta |

### facperms

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `facperms.delete()` | [facperms/delete](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#delete) | POST | Admin; Token: ignored | json result; beta |
| `facperms.getEffectiveFacultyIds()` | [facperms/effective_fac_ids](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#effective_fac_ids) | GET | Admin; Token: ignored | json result; beta |
| `facperms.getPermissionClass()` | [facperms/fpclass](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#fpclass) | GET | Consumer: required; Token: ignored | json result; fields default `None`; beta |
| `facperms.getPermissionClassIndex()` | [facperms/fpclass_index](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#fpclass_index) | GET | Consumer: required; Token: ignored | json result; fields default `None`; beta |
| `facperms.getPermissionClasses()` | [facperms/fpclasses](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#fpclasses) | GET | Consumer: required; Token: ignored | json result; fields default `None`; beta |
| `facperms.hasFacultyPermission()` | [facperms/has_facperm](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#has_facperm) | GET | Consumer: required; Token: required; HTTPS | json result; beta |
| `facperms.replace()` | [facperms/replace](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#replace) | POST | Admin; Token: ignored | json result; beta |
| `facperms.getSelect()` | [facperms/select](https://apps.usos.uj.edu.pl/developers/api/services/facperms/#select) | GET | Admin; Token: ignored | json result; fields default `None`; beta |

### fileshare

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `fileshare.createLink()` | [fileshare/create_link](https://apps.usos.uj.edu.pl/developers/api/services/fileshare/#create_link) | POST | Admin; Token: ignored | json result |
| `fileshare.parseLink()` | [fileshare/parse_link](https://apps.usos.uj.edu.pl/developers/api/services/fileshare/#parse_link) | GET | Consumer: ignored; Token: ignored | json result |
| `fileshare.setNotFoundUrl()` | [fileshare/set_404](https://apps.usos.uj.edu.pl/developers/api/services/fileshare/#set_404) | POST | Admin; Token: ignored | json result |

### geo

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `geo.getBuilding()` | [geo/building](https://apps.usos.uj.edu.pl/developers/api/services/geo/#building) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name\|location`; deprecated |
| `geo.getBuilding2()` | [geo/building2](https://apps.usos.uj.edu.pl/developers/api/services/geo/#building2) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name\|location` |
| `geo.getBuildingIndex()` | [geo/building_index](https://apps.usos.uj.edu.pl/developers/api/services/geo/#building_index) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name\|location` |
| `geo.getBuildings()` | [geo/buildings](https://apps.usos.uj.edu.pl/developers/api/services/geo/#buildings) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name\|location`; deprecated |
| `geo.getBuildings2()` | [geo/buildings2](https://apps.usos.uj.edu.pl/developers/api/services/geo/#buildings2) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name\|location` |
| `geo.getRoom()` | [geo/room](https://apps.usos.uj.edu.pl/developers/api/services/geo/#room) | GET | Consumer: optional; Token: optional | json result; fields default `id\|number\|building_id\|building_name` |
| `geo.getRooms()` | [geo/rooms](https://apps.usos.uj.edu.pl/developers/api/services/geo/#rooms) | GET | Consumer: optional; Token: optional | json result; fields default `id\|number\|building_id\|building_name` |
| `geo.getStaticMap()` | [geo/staticmap](https://apps.usos.uj.edu.pl/developers/api/services/geo/#staticmap) | GET | Admin; Token: ignored | arrayBuffer result; beta |

### guide

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `guide.getChapter()` | [guide/chapter](https://apps.usos.uj.edu.pl/developers/api/services/guide/#chapter) | GET | Consumer: required; Token: optional; HTTPS | json result; fields default `id\|title`; beta |
| `guide.getChapters()` | [guide/chapters](https://apps.usos.uj.edu.pl/developers/api/services/guide/#chapters) | GET | Consumer: required; Token: optional; HTTPS | json result; fields default `id\|title`; beta |
| `guide.getEntries()` | [guide/entries](https://apps.usos.uj.edu.pl/developers/api/services/guide/#entries) | GET | Consumer: required; Token: optional; HTTPS | json result; fields default `id\|title`; beta |
| `guide.getEntry()` | [guide/entry](https://apps.usos.uj.edu.pl/developers/api/services/guide/#entry) | GET | Consumer: required; Token: optional; HTTPS | json result; fields default `id\|title`; beta |
| `guide.getGuide()` | [guide/guide](https://apps.usos.uj.edu.pl/developers/api/services/guide/#guide) | GET | Consumer: required; Token: optional; HTTPS | json result; fields default `id\|title\|pages[id\|title]`; beta |
| `guide.getPage()` | [guide/page](https://apps.usos.uj.edu.pl/developers/api/services/guide/#page) | GET | Consumer: required; Token: optional; HTTPS | json result; fields default `id\|title`; beta |
| `guide.getPages()` | [guide/pages](https://apps.usos.uj.edu.pl/developers/api/services/guide/#pages) | GET | Consumer: required; Token: optional; HTTPS | json result; fields default `id\|title`; beta |

### housing

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `housing.getAllocationPeriod()` | [housing/allocation_period](https://apps.usos.uj.edu.pl/developers/api/services/housing/#allocation_period) | GET | Consumer: ignored; Token: ignored | json result; fields default `id`; beta |
| `housing.getAllocationPeriodIndex()` | [housing/allocation_period_index](https://apps.usos.uj.edu.pl/developers/api/services/housing/#allocation_period_index) | GET | Consumer: ignored; Token: ignored | json result; fields default `id`; beta |
| `housing.getAllocationPeriods()` | [housing/allocation_periods](https://apps.usos.uj.edu.pl/developers/api/services/housing/#allocation_periods) | GET | Consumer: ignored; Token: ignored | json result; fields default `id`; beta |
| `housing.getAssignment()` | [housing/assignment](https://apps.usos.uj.edu.pl/developers/api/services/housing/#assignment) | GET | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; fields default `id`; beta |
| `housing.extendAssignment()` | [housing/assignment_extend](https://apps.usos.uj.edu.pl/developers/api/services/housing/#assignment_extend) | POST | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; beta |
| `housing.getAssignments()` | [housing/assignments](https://apps.usos.uj.edu.pl/developers/api/services/housing/#assignments) | GET | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; fields default `id`; beta |
| `housing.checkIn()` | [housing/check_in](https://apps.usos.uj.edu.pl/developers/api/services/housing/#check_in) | POST | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; beta |
| `housing.checkOut()` | [housing/check_out](https://apps.usos.uj.edu.pl/developers/api/services/housing/#check_out) | POST | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; beta |
| `housing.getDormitories()` | [housing/dormitories](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormitories) | GET | Consumer: optional; Token: optional; HTTPS | json result; fields default `id\|name`; beta |
| `housing.getDormitory()` | [housing/dormitory](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormitory) | GET | Consumer: optional; Token: optional; HTTPS | json result; fields default `id\|name`; beta |
| `housing.getDormitoryIndex()` | [housing/dormitory_index](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormitory_index) | GET | Consumer: optional; Token: optional | json result; fields default `id\|name`; beta |
| `housing.getDormitoryUser()` | [housing/dormitory_user](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormitory_user) | GET | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; fields default `id\|first_name\|last_name`; beta |
| `housing.getDormitoryUsers()` | [housing/dormitory_users](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormitory_users) | GET | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; fields default `id\|first_name\|last_name`; beta |
| `housing.getDormroom()` | [housing/dormroom](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormroom) | GET | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; fields default `id`; beta |
| `housing.getDormroomType()` | [housing/dormroom_type](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormroom_type) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name`; beta |
| `housing.getDormroomTypeIndex()` | [housing/dormroom_type_index](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormroom_type_index) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name`; beta |
| `housing.getDormroomTypes()` | [housing/dormroom_types](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormroom_types) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name`; beta |
| `housing.getDormrooms()` | [housing/dormrooms](https://apps.usos.uj.edu.pl/developers/api/services/housing/#dormrooms) | GET | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; fields default `id`; beta |
| `housing.getResidence()` | [housing/residence](https://apps.usos.uj.edu.pl/developers/api/services/housing/#residence) | GET | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; fields default `id`; beta |
| `housing.getResidences()` | [housing/residences](https://apps.usos.uj.edu.pl/developers/api/services/housing/#residences) | GET | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; fields default `id`; beta |
| `housing.getResidentType()` | [housing/resident_type](https://apps.usos.uj.edu.pl/developers/api/services/housing/#resident_type) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name`; beta |
| `housing.getResidentTypeIndex()` | [housing/resident_type_index](https://apps.usos.uj.edu.pl/developers/api/services/housing/#resident_type_index) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name`; beta |
| `housing.getResidentTypes()` | [housing/resident_types](https://apps.usos.uj.edu.pl/developers/api/services/housing/#resident_types) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name`; beta |
| `housing.getUnusedAssignmentIds()` | [housing/unused_assignment_ids](https://apps.usos.uj.edu.pl/developers/api/services/housing/#unused_assignment_ids) | GET | Consumer: required; Token: required; HTTPS; scopes: dorm_admin | json result; beta |

### instaddr

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `instaddr.getAllAddresses()` | [instaddr/all](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#all) | GET | Admin; Token: optional | json result; fields default `id\|name\|email`; beta |
| `instaddr.create()` | [instaddr/create](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#create) | POST | Admin; Token: optional | json result; beta |
| `instaddr.delete()` | [instaddr/delete](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#delete) | POST | Admin; Token: optional | json result; beta |
| `instaddr.getAddress()` | [instaddr/inst_address](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#inst_address) | GET | Consumer: required; Token: optional; scopes: mailclient | json result; fields default `id\|name\|email`; beta |
| `instaddr.getAddresses()` | [instaddr/inst_addresses](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#inst_addresses) | GET | Admin; Token: optional | json result; fields default `id\|name\|email`; beta |
| `instaddr.update()` | [instaddr/update](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#update) | POST | Admin; Token: optional | json result; beta |
| `instaddr.updateUser()` | [instaddr/update_user](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#update_user) | POST | Admin; Token: optional | json result; beta |
| `instaddr.getUserAddresses()` | [instaddr/user](https://apps.usos.uj.edu.pl/developers/api/services/instaddr/#user) | GET | Admin; Token: required | json result; fields default `id\|name\|email`; beta |

### internships

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `internships.createCompany()` | [internships/create_company](https://apps.usos.uj.edu.pl/developers/api/services/internships/#create_company) | POST | Admin; Token: ignored; HTTPS | json result; beta |
| `internships.updateCompany()` | [internships/update_company](https://apps.usos.uj.edu.pl/developers/api/services/internships/#update_company) | POST | Admin; Token: ignored; HTTPS | json result; beta |

### mailclient

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `mailclient.getAttachment()` | [mailclient/attachment](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#attachment) | GET | Consumer: required; Token: required; scopes: mailclient | json result; fields default `id\|filename` |
| `mailclient.getAttachments()` | [mailclient/attachments](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#attachments) | GET | Consumer: required; Token: required; scopes: mailclient | json result; fields default `id\|filename` |
| `mailclient.getCaseCategory()` | [mailclient/case_category](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#case_category) | GET | Consumer: required; Token: optional; scopes: mailclient | json result; fields default `id\|name\|description` |
| `mailclient.getCaseCategories()` | [mailclient/cases_categories](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#cases_categories) | GET | Consumer: required; Token: optional; scopes: mailclient | json result; fields default `id\|email\|email_description\|is_active\|faculty` |
| `mailclient.copyMessage()` | [mailclient/copy_message](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#copy_message) | POST | Consumer: required; Token: required; scopes: mailclient | json result |
| `mailclient.createAndSendMessage()` | [mailclient/create_and_send_message](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#create_and_send_message) | POST | Consumer: required; Token: optional; HTTPS; scopes: mailclient | json result |
| `mailclient.createMessage()` | [mailclient/create_message](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#create_message) | POST | Consumer: required; Token: required; scopes: mailclient | json result |
| `mailclient.deleteAttachments()` | [mailclient/delete_attachments](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#delete_attachments) | POST | Consumer: required; Token: required; scopes: mailclient | json result |
| `mailclient.deleteMessages()` | [mailclient/delete_messages](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#delete_messages) | POST | Consumer: required; Token: required; scopes: mailclient | json result |
| `mailclient.getMessage()` | [mailclient/message](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#message) | GET | Consumer: required; Token: optional; scopes: mailclient | json result; fields default `id\|subject` |
| `mailclient.getMessageAddressLimit()` | [mailclient/message_address_limit](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#message_address_limit) | GET | Consumer: required; Token: optional; scopes: mailclient | json result |
| `mailclient.getMessages()` | [mailclient/messages](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#messages) | GET | Consumer: required; Token: required; scopes: mailclient | json result; fields default `id\|subject` |
| `mailclient.putAttachment()` | [mailclient/put_attachment](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#put_attachment) | POST | Consumer: required; Token: required; scopes: mailclient | json result |
| `mailclient.getRecipients()` | [mailclient/recipients](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#recipients) | GET | Consumer: required; Token: optional; scopes: mailclient | json result; fields default `None` |
| `mailclient.getRecipientsGroup()` | [mailclient/recipients_group](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#recipients_group) | GET | Consumer: required; Token: required; scopes: mailclient | json result; fields default `None` |
| `mailclient.refreshRecipients()` | [mailclient/refresh_recipients](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#refresh_recipients) | POST | Consumer: required; Token: optional; scopes: mailclient | json result |
| `mailclient.retrySendMessage()` | [mailclient/retry_send_message](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#retry_send_message) | POST | Consumer: required; Token: required; scopes: mailclient | json result |
| `mailclient.sendMessage()` | [mailclient/send_message](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#send_message) | POST | Consumer: required; Token: optional; scopes: mailclient | json result |
| `mailclient.updateAttachment()` | [mailclient/update_attachment](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#update_attachment) | POST | Consumer: required; Token: required; scopes: mailclient | json result |
| `mailclient.updateMessage()` | [mailclient/update_message](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#update_message) | POST | Consumer: required; Token: required; scopes: mailclient | json result |
| `mailclient.updateRecipientsGroup()` | [mailclient/update_recipients_group](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#update_recipients_group) | POST | Consumer: required; Token: optional; scopes: mailclient | json result |
| `mailclient.getUserMessages()` | [mailclient/user](https://apps.usos.uj.edu.pl/developers/api/services/mailclient/#user) | GET | Consumer: required; Token: required; scopes: mailclient | json result; fields default `id\|subject` |

### mailing

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `mailing.checkMessageStatus()` | [mailing/check_message_status](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#check_message_status) | GET | Admin; Token: ignored | json result |
| `mailing.checkMessagesStatus()` | [mailing/check_messages_status](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#check_messages_status) | GET | Admin; Token: ignored | json result |
| `mailing.sendSimpleByTemplate()` | [mailing/send_simple_by_template](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#send_simple_by_template) | POST | Admin; Token: ignored | json result |
| `mailing.sendSimpleMessage()` | [mailing/send_simple_message](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#send_simple_message) | POST | Admin; Token: ignored | json result |
| `mailing.sendSimpleMessages()` | [mailing/send_simple_messages](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#send_simple_messages) | POST | Admin; Token: ignored | json result |
| `mailing.getSystemStatus()` | [mailing/system_status](https://apps.usos.uj.edu.pl/developers/api/services/mailing/#system_status) | GET | Consumer: optional; Token: ignored | json result |

### meetings

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `meetings.acceptParticipant()` | [meetings/accept_participant](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#accept_participant) | POST | Consumer: required; Token: required | json result |
| `meetings.getAvailableMeetings()` | [meetings/available_meetings](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#available_meetings) | GET | Consumer: required; Token: required | json result; fields default `id\|name\|comment\|open` |
| `meetings.getCart()` | [meetings/cart](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#cart) | GET | Consumer: required; Token: required | json result; fields default `id` |
| `meetings.getCourseMeetings()` | [meetings/course_meetings](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#course_meetings) | GET | Consumer: required; Token: required | json result; fields default `id\|name\|comment\|open` |
| `meetings.getCoursesWithMeetings()` | [meetings/courses_with_meetings](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#courses_with_meetings) | GET | Consumer: required; Token: required | json result; fields default `id` |
| `meetings.deleteNote()` | [meetings/delete_note](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#delete_note) | POST | Consumer: required; Token: required | json result |
| `meetings.generateMeetingDates()` | [meetings/generate_meeting_dates](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#generate_meeting_dates) | GET | Consumer: required; Token: required | json result |
| `meetings.getMeetingSubstantiations()` | [meetings/get_meeting_substantiations](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#get_meeting_substantiations) | GET | Consumer: required; Token: optional | json result; fields default `id\|name\|message\|type` |
| `meetings.getNote()` | [meetings/get_note](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#get_note) | GET | Consumer: required; Token: required | json result; fields default `id\|creation_date\|content` |
| `meetings.getRejectionSubstantiations()` | [meetings/get_rejection_substantiations](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#get_rejection_substantiations) | GET | Consumer: required; Token: optional | json result; fields default `id\|name\|message\|type` |
| `meetings.getLecturer()` | [meetings/lecturer](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#lecturer) | GET | Consumer: required; Token: required | json result; fields default `id\|name\|comment\|open` |
| `meetings.getLecturerMeetingDates()` | [meetings/lecturer_meeting_dates](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#lecturer_meeting_dates) | GET | Consumer: required; Token: required | json result; fields default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.getMeeting()` | [meetings/meeting](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meeting) | GET | Consumer: required; Token: required | json result; fields default `id\|name\|comment\|open` |
| `meetings.getMeetingAllDates()` | [meetings/meeting_all_dates](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meeting_all_dates) | GET | Consumer: required; Token: required | json result; fields default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.getMeetingDate()` | [meetings/meeting_date](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meeting_date) | GET | Consumer: required; Token: required | json result; fields default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.getMeetingDateParticipants()` | [meetings/meeting_date_participants](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meeting_date_participants) | GET | Consumer: required; Token: required | json result; fields default `id` |
| `meetings.getMeetingDates()` | [meetings/meeting_dates](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meeting_dates) | GET | Consumer: required; Token: required | json result; fields default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.getMeetings()` | [meetings/meetings](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#meetings) | GET | Consumer: required; Token: required | json result; fields default `id\|name\|comment\|open` |
| `meetings.getNoteInstance()` | [meetings/note](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#note) | GET | Consumer: required; Token: required | json result; fields default `id\|creation_date\|private_note\|public_note` |
| `meetings.getOpenMeetingDates()` | [meetings/open_meeting_dates](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#open_meeting_dates) | GET | Consumer: required; Token: required | json result; fields default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.getParticipant()` | [meetings/participant](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#participant) | GET | Consumer: required; Token: required | json result; fields default `id` |
| `meetings.getParticipants()` | [meetings/participants](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#participants) | GET | Consumer: required; Token: required | json result; fields default `id` |
| `meetings.putNote()` | [meetings/put_note](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#put_note) | POST | Consumer: required; Token: required | json result |
| `meetings.rejectParticipant()` | [meetings/reject_participant](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#reject_participant) | POST | Consumer: required; Token: required | json result |
| `meetings.searchMeetingDates()` | [meetings/search_meeting_dates](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#search_meeting_dates) | GET | Consumer: required; Token: required | json result; fields default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |
| `meetings.signOff()` | [meetings/sign_off](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#sign_off) | POST | Consumer: required; Token: required | json result |
| `meetings.signUp()` | [meetings/sign_up](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#sign_up) | POST | Consumer: required; Token: required | json result |
| `meetings.signUpNonUsosPerson()` | [meetings/sign_up_non_usos_person](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#sign_up_non_usos_person) | POST | Consumer: required; Token: required | json result |
| `meetings.signUpSpecificUser()` | [meetings/sign_up_specific_user](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#sign_up_specific_user) | POST | Consumer: required; Token: required | json result |
| `meetings.getSubstantiation()` | [meetings/substantiation](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#substantiation) | GET | Consumer: required; Token: optional | json result; fields default `id\|name\|message\|type` |
| `meetings.getUserCalendar()` | [meetings/user_calendar](https://apps.usos.uj.edu.pl/developers/api/services/meetings/#user_calendar) | GET | Consumer: required; Token: required | json result; fields default `id\|comment\|start_time\|end_time\|registration_start_time\|registration_end_time\|seats_limit\|reserve_seats_limit\|meeting` |

### mobility

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `mobility.getApproval()` | [mobility/approval](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#approval) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|la_version_id\|side\|full_name\|position\|email\|timestamp` |
| `mobility.approve()` | [mobility/approve](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#approve) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.cancelApprovals()` | [mobility/cancel_approvals](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#cancel_approvals) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.cancelVersion()` | [mobility/cancel_version](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#cancel_version) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.getChangeReason()` | [mobility/change_reason](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#change_reason) | GET | Consumer: ignored; Token: ignored; HTTPS | json result; fields default `id\|type\|description` |
| `mobility.getChangeReasons()` | [mobility/change_reasons](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#change_reasons) | GET | Consumer: ignored; Token: ignored; HTTPS | json result; fields default `id\|type\|description` |
| `mobility.getComponent()` | [mobility/component](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#component) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|la_version_id\|number\|type\|course\|points_count\|points_type\|la_table\|los_id\|los_code\|course_name\|loi_id\|courses_time\|ects_credits\|recognition_conditions\|short_description\|added_reason\|removed_reason\|changes_description` |
| `mobility.getCoordinatorMobilities()` | [mobility/coordinator](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#coordinator) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|user\|faculty\|term\|state\|role\|receiving_institution\|why_cannot_create_la\|esi\|start_date\|end_date\|extended_date\|isced_code\|declared_language\|declared_language_level\|contact_person\|mobility_window` |
| `mobility.createCnr()` | [mobility/create_cnr](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#create_cnr) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.createComponent()` | [mobility/create_component](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#create_component) | POST | Consumer: required; Token: required; HTTPS | json result; fields default `id\|la_version_id\|number\|type\|course\|points_count\|points_type\|la_table\|los_id\|los_code\|course_name\|loi_id\|courses_time\|ects_credits\|recognition_conditions\|short_description\|added_reason\|removed_reason\|changes_description` |
| `mobility.createDraft()` | [mobility/create_draft](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#create_draft) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.createExternalUser()` | [mobility/create_external_user](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#create_external_user) | POST | Consumer: required; Token: required; HTTPS | json result; fields default `id\|first_name\|last_name\|email` |
| `mobility.createLearningAgreement()` | [mobility/create_la](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#create_la) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.getDecision()` | [mobility/decision](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#decision) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|students_programme\|stage\|term\|state\|decision_type\|decision_date\|deadline_date\|substate\|why_cannot_import\|comment\|is_empty\|external_courses\|decision_points\|decisions_courses` |
| `mobility.getDecisionPoints()` | [mobility/decision_points](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#decision_points) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|points_type_id\|count\|decision_type\|comment` |
| `mobility.getDecisionCourse()` | [mobility/decisions_course](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#decisions_course) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|course\|decision_type\|credits\|achievements\|comment` |
| `mobility.deleteComponent()` | [mobility/delete_component](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#delete_component) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.deleteDecisionsCourse()` | [mobility/delete_decisions_course](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#delete_decisions_course) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.deleteDecisionsPoints()` | [mobility/delete_decisions_points](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#delete_decisions_points) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.deleteExternalCourse()` | [mobility/delete_external_course](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#delete_external_course) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.deleteExternalUnit()` | [mobility/delete_external_unit](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#delete_external_unit) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.deleteLearningAgreement()` | [mobility/delete_la](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#delete_la) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.deleteVersion()` | [mobility/delete_version](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#delete_version) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.getExternalCourse()` | [mobility/external_course](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#external_course) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|name\|name_en\|language\|comment\|term\|is_passed\|code\|ects_credits\|status\|grade\|grades_count\|grades_sum\|units` |
| `mobility.getExternalCourseUnit()` | [mobility/external_course_unit](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#external_course_unit) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `grade\|hours_count\|classtype` |
| `mobility.getExternalUser()` | [mobility/external_user](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#external_user) | GET | Consumer: required; Token: ignored; HTTPS | json result; fields default `id\|first_name\|last_name\|email\|institution` |
| `mobility.fetchPdf()` | [mobility/fetch_pdf](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#fetch_pdf) | GET | Consumer: required; Token: required; HTTPS | arrayBuffer result; beta |
| `mobility.getInstitution()` | [mobility/institution](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#institution) | GET | Consumer: optional; Token: optional | json result; fields default `id\|name\|type\|erasmus_code\|country_name` |
| `mobility.getLearningAgreement()` | [mobility/la](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#la) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|mobility_id\|mobility_type\|academic_year\|eqf_level\|learning_outcomes_url\|provisions_url\|versions\|final_version\|allowed_actions\|latest_significant_version_id\|date_created\|technical_info\|status\|decision_to_link\|decision` |
| `mobility.linkLearningAgreementToDecision()` | [mobility/la_to_decision](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#la_to_decision) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.getLearningAgreementVersion()` | [mobility/la_version](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#la_version) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|la_id\|date_created\|status\|status_description\|approvals\|components\|comment\|allowed_actions\|diff_from\|is_significant` |
| `mobility.getLanguage()` | [mobility/language](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#language) | GET | Consumer: ignored; Token: ignored; HTTPS | json result; fields default `id\|name\|iso_code` |
| `mobility.getLanguagesIndex()` | [mobility/languages_index](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#languages_index) | GET | Consumer: ignored; Token: ignored; HTTPS | json result; fields default `id\|name\|iso_code` |
| `mobility.getMobility()` | [mobility/mobility](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#mobility) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|user\|faculty\|term\|state\|role\|receiving_institution\|why_cannot_create_la\|esi\|start_date\|end_date\|extended_date\|isced_code\|declared_language\|declared_language_level\|contact_person\|mobility_window\|learning_agreements\|application_programme\|application_year_of_study\|student_programme\|year_of_study\|supervisor\|organizational_supervisor` |
| `mobility.getPointsType()` | [mobility/points_type](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#points_type) | GET | Consumer: ignored; Token: ignored; HTTPS | json result; fields default `id\|description` |
| `mobility.getPointsTypeIndex()` | [mobility/points_type_index](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#points_type_index) | GET | Consumer: ignored; Token: ignored; HTTPS | json result; fields default `id\|description` |
| `mobility.searchCourses()` | [mobility/search_course](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#search_course) | GET | Consumer: required; Token: required; HTTPS | json result |
| `mobility.getStudentMobilities()` | [mobility/student](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#student) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|user\|faculty\|term\|state\|role\|receiving_institution\|why_cannot_create_la\|esi\|start_date\|end_date\|extended_date\|isced_code\|declared_language\|declared_language_level\|contact_person\|mobility_window` |
| `mobility.updateComponent()` | [mobility/update_component](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_component) | POST | Consumer: required; Token: required; HTTPS | json result; fields default `id\|la_version_id\|number\|type\|course\|points_count\|points_type\|la_table\|los_id\|los_code\|course_name\|loi_id\|courses_time\|ects_credits\|recognition_conditions\|short_description\|added_reason\|removed_reason\|changes_description` |
| `mobility.updateDecision()` | [mobility/update_decision](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_decision) | POST | Consumer: required; Token: required; HTTPS | json result; fields default `id\|students_programme\|stage\|term\|state\|decision_type\|decision_date\|deadline_date\|substate\|why_cannot_import\|comment\|is_empty` |
| `mobility.updateDecisionCourse()` | [mobility/update_decision_course](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_decision_course) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.updateDecisionPoints()` | [mobility/update_decision_points](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_decision_points) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.updateExternalCourse()` | [mobility/update_external_course](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_external_course) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.updateExternalUnit()` | [mobility/update_external_unit](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_external_unit) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.updateExternalUser()` | [mobility/update_external_user](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_external_user) | POST | Consumer: required; Token: required; HTTPS | json result; fields default `id\|first_name\|last_name\|email` |
| `mobility.updateLearningAgreement()` | [mobility/update_la](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_la) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.updateLearningAgreementStatus()` | [mobility/update_la_status](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_la_status) | POST | Consumer: required; Token: required; HTTPS | json result |
| `mobility.updateMobility()` | [mobility/update_mobility](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_mobility) | POST | Consumer: required; Token: required; HTTPS | json result; fields default `id\|user\|faculty\|term\|state\|role\|receiving_institution\|why_cannot_create_la\|esi\|start_date\|end_date\|extended_date\|isced_code\|declared_language\|declared_language_level\|contact_person\|mobility_window\|learning_agreements\|application_programme\|application_year_of_study\|student_programme\|year_of_study\|supervisor\|organizational_supervisor` |
| `mobility.updateStatus()` | [mobility/update_status](https://apps.usos.uj.edu.pl/developers/api/services/mobility/#update_status) | POST | Admin; Token: ignored; HTTPS | json result |

### oauth2

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `oauth2.getImpersonatedToken()` | [oauth2/impersonated_token](https://apps.usos.uj.edu.pl/developers/api/services/oauth2/#impersonated_token) | POST | Admin; Token: optional; HTTPS | json result; beta |

### pit

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `pit.fetchPdf()` | [pit/fetch_pdf](https://apps.usos.uj.edu.pl/developers/api/services/pit/#fetch_pdf) | GET | Admin; Token: required; HTTPS | arrayBuffer result; beta |
| `pit.getPit()` | [pit/pit](https://apps.usos.uj.edu.pl/developers/api/services/pit/#pit) | GET | Admin; Token: required; HTTPS | json result; fields default `None`; beta |
| `pit.getUser()` | [pit/user](https://apps.usos.uj.edu.pl/developers/api/services/pit/#user) | GET | Admin; Token: required; HTTPS | json result; fields default `None`; beta |

### plctests

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `plctests.getTest()` | [plctests/test](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#test) | GET | Consumer: ignored; Token: ignored | json result; fields default `id\|name`; beta |
| `plctests.getTestResult()` | [plctests/test_result](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#test_result) | GET | Consumer: required; Token: required; scopes: placement_tests | json result; fields default `user_id\|test\|value`; beta |
| `plctests.getTestsIndex()` | [plctests/tests_index](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#tests_index) | GET | Consumer: ignored; Token: ignored | json result; beta |
| `plctests.updateResult()` | [plctests/update_result](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#update_result) | POST | Admin; Token: ignored | json result; beta |
| `plctests.updateResults()` | [plctests/update_results](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#update_results) | POST | Admin; Token: ignored | json result; beta |
| `plctests.getUser()` | [plctests/user](https://apps.usos.uj.edu.pl/developers/api/services/plctests/#user) | GET | Consumer: required; Token: required; scopes: placement_tests | json result; fields default `user_id\|test\|value`; beta |

### prgroups

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `prgroups.getAdminGroups()` | [prgroups/admin](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#admin) | GET | Consumer: required; Token: required; HTTPS; scopes: studies | json result; fields default `id\|name`; beta |
| `prgroups.autoAssignUsers()` | [prgroups/auto_assign_users](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#auto_assign_users) | POST | Admin; Token: ignored | json result; beta |
| `prgroups.createDescriptor()` | [prgroups/create_descriptor](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#create_descriptor) | POST | Admin; Token: ignored | json result; beta |
| `prgroups.deleteDescriptors()` | [prgroups/delete_descriptors](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#delete_descriptors) | POST | Admin; Token: ignored | json result; beta |
| `prgroups.getDescriptor()` | [prgroups/descriptor](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#descriptor) | GET | Admin; Token: ignored | json result; fields default `id\|name`; beta |
| `prgroups.getDescriptors()` | [prgroups/descriptors](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#descriptors) | GET | Admin; Token: ignored | json result; fields default `id\|name`; beta |
| `prgroups.getAllDescriptors()` | [prgroups/descriptors_all](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#descriptors_all) | GET | Admin; Token: ignored | json result; fields default `id\|name`; beta |
| `prgroups.getPrimaryGroup()` | [prgroups/primary_group](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#primary_group) | GET | Consumer: required; Token: required; HTTPS; scopes: studies | json result; fields default `id\|name`; beta |
| `prgroups.getPrimaryGroups()` | [prgroups/primary_groups](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#primary_groups) | GET | Consumer: required; Token: required; HTTPS; scopes: studies | json result; fields default `id\|name`; beta |
| `prgroups.getSchema()` | [prgroups/schema](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#schema) | GET | Admin; Token: ignored | text result; beta |
| `prgroups.updateDescriptor()` | [prgroups/update_descriptor](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#update_descriptor) | POST | Admin; Token: ignored | json result; beta |
| `prgroups.updateUser()` | [prgroups/update_user](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#update_user) | POST | Admin; Token: optional | json result; beta |
| `prgroups.getUserGroups()` | [prgroups/user](https://apps.usos.uj.edu.pl/developers/api/services/prgroups/#user) | GET | Consumer: required; Token: required; HTTPS; scopes: studies | json result; fields default `id\|name`; beta |

### slips

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `slips.addQuestion()` | [slips/add_question](https://apps.usos.uj.edu.pl/developers/api/services/slips/#add_question) | POST | Consumer: required; Token: required; scopes: slips_admin | json result; beta |
| `slips.createTemplate()` | [slips/create_template](https://apps.usos.uj.edu.pl/developers/api/services/slips/#create_template) | POST | Consumer: required; Token: required; scopes: slips_admin | json result; beta |
| `slips.deleteQuestion()` | [slips/delete_question](https://apps.usos.uj.edu.pl/developers/api/services/slips/#delete_question) | POST | Consumer: required; Token: required; scopes: slips_admin | json result; beta |
| `slips.deleteSlip()` | [slips/delete_slip](https://apps.usos.uj.edu.pl/developers/api/services/slips/#delete_slip) | POST | Consumer: required; Token: required; scopes: slips | json result; beta |
| `slips.deleteTemplate()` | [slips/delete_template](https://apps.usos.uj.edu.pl/developers/api/services/slips/#delete_template) | POST | Consumer: required; Token: required; scopes: slips_admin | json result; beta |
| `slips.issueSlip()` | [slips/issue_slip](https://apps.usos.uj.edu.pl/developers/api/services/slips/#issue_slip) | POST | Consumer: required; Token: required; scopes: slips | json result; beta |
| `slips.getQuestion()` | [slips/question](https://apps.usos.uj.edu.pl/developers/api/services/slips/#question) | GET | Consumer: required; Token: optional | json result; fields default `question`; beta |
| `slips.getQuestions()` | [slips/questions](https://apps.usos.uj.edu.pl/developers/api/services/slips/#questions) | GET | Consumer: required; Token: optional | json result; fields default `question`; beta |
| `slips.searchAnswerer()` | [slips/search_answerer](https://apps.usos.uj.edu.pl/developers/api/services/slips/#search_answerer) | GET | Consumer: required; Token: required; scopes: slips | json result; fields default `items\|next_page`; beta |
| `slips.searchIssuer()` | [slips/search_issuer](https://apps.usos.uj.edu.pl/developers/api/services/slips/#search_issuer) | GET | Consumer: required; Token: required; scopes: slips | json result; fields default `items\|next_page`; beta |
| `slips.searchSlips()` | [slips/search_slips](https://apps.usos.uj.edu.pl/developers/api/services/slips/#search_slips) | GET | Consumer: required; Token: required; scopes: slips | json result; fields default `id`; beta |
| `slips.searchTemplates()` | [slips/search_templates](https://apps.usos.uj.edu.pl/developers/api/services/slips/#search_templates) | GET | Consumer: required; Token: optional | json result; fields default `id\|match`; beta |
| `slips.getSlip()` | [slips/slip](https://apps.usos.uj.edu.pl/developers/api/services/slips/#slip) | GET | Consumer: required; Token: required; scopes: slips | json result; fields default `template`; beta |
| `slips.getSlipQuestion()` | [slips/slipquestion](https://apps.usos.uj.edu.pl/developers/api/services/slips/#slipquestion) | GET | Consumer: required; Token: required; scopes: slips | json result; fields default `id\|question_id`; beta |
| `slips.getSlipQuestions()` | [slips/slipquestions](https://apps.usos.uj.edu.pl/developers/api/services/slips/#slipquestions) | GET | Consumer: required; Token: required; scopes: slips | json result; fields default `id\|question_id`; beta |
| `slips.getSlips()` | [slips/slips](https://apps.usos.uj.edu.pl/developers/api/services/slips/#slips) | GET | Consumer: required; Token: required; scopes: slips | json result; fields default `template`; beta |
| `slips.getTemplate()` | [slips/template](https://apps.usos.uj.edu.pl/developers/api/services/slips/#template) | GET | Consumer: required; Token: optional | json result; fields default `name`; beta |
| `slips.getTemplates()` | [slips/templates](https://apps.usos.uj.edu.pl/developers/api/services/slips/#templates) | GET | Consumer: required; Token: optional | json result; fields default `id\|name`; beta |
| `slips.getToBeAnswered()` | [slips/to_be_answered](https://apps.usos.uj.edu.pl/developers/api/services/slips/#to_be_answered) | GET | Consumer: required; Token: required; scopes: slips | json result; fields default `id\|slip\|question`; beta |
| `slips.getTrigger()` | [slips/trigger](https://apps.usos.uj.edu.pl/developers/api/services/slips/#trigger) | GET | Consumer: required; Token: optional | json result; fields default `id\|name`; beta |
| `slips.getTriggerIndex()` | [slips/trigger_index](https://apps.usos.uj.edu.pl/developers/api/services/slips/#trigger_index) | GET | Consumer: required; Token: optional | json result; fields default `id\|name`; beta |
| `slips.getTriggers()` | [slips/triggers](https://apps.usos.uj.edu.pl/developers/api/services/slips/#triggers) | GET | Consumer: required; Token: optional | json result; fields default `id\|name`; beta |
| `slips.updateQuestion()` | [slips/update_question](https://apps.usos.uj.edu.pl/developers/api/services/slips/#update_question) | POST | Consumer: required; Token: required; scopes: slips_admin | json result; beta |
| `slips.updateSlip()` | [slips/update_slip](https://apps.usos.uj.edu.pl/developers/api/services/slips/#update_slip) | POST | Consumer: required; Token: required; scopes: slips | json result; beta |
| `slips.updateSlipQuestion()` | [slips/update_slipquestion](https://apps.usos.uj.edu.pl/developers/api/services/slips/#update_slipquestion) | POST | Consumer: required; Token: required; scopes: slips | json result; beta |
| `slips.updateTemplate()` | [slips/update_template](https://apps.usos.uj.edu.pl/developers/api/services/slips/#update_template) | POST | Consumer: required; Token: required; scopes: slips_admin | json result; beta |
| `slips.getUserRoles()` | [slips/user_roles](https://apps.usos.uj.edu.pl/developers/api/services/slips/#user_roles) | GET | Consumer: required; Token: required | json result; beta |

### statements

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `statements.getAwaitingStatements()` | [statements/awaiting_statements](https://apps.usos.uj.edu.pl/developers/api/services/statements/#awaiting_statements) | GET | Admin; Token: ignored; HTTPS | json result; fields default `id` |
| `statements.getStatement()` | [statements/statement](https://apps.usos.uj.edu.pl/developers/api/services/statements/#statement) | GET | Admin; Token: ignored; HTTPS | json result; fields default `id\|title\|content` |
| `statements.getStatementDeclaration()` | [statements/statement_declaration](https://apps.usos.uj.edu.pl/developers/api/services/statements/#statement_declaration) | GET | Admin; Token: ignored; HTTPS | json result; fields default `id` |
| `statements.getStatementDeclarations()` | [statements/statement_declarations](https://apps.usos.uj.edu.pl/developers/api/services/statements/#statement_declarations) | GET | Admin; Token: ignored; HTTPS | json result; fields default `id` |
| `statements.getStatements()` | [statements/statements](https://apps.usos.uj.edu.pl/developers/api/services/statements/#statements) | GET | Admin; Token: ignored; HTTPS | json result; fields default `id\|title\|content` |
| `statements.getUserStatements()` | [statements/user_statements](https://apps.usos.uj.edu.pl/developers/api/services/statements/#user_statements) | GET | Admin; Token: ignored; HTTPS | json result; fields default `id` |
| `statements.getUserStatus()` | [statements/user_status](https://apps.usos.uj.edu.pl/developers/api/services/statements/#user_status) | GET | Admin; Token: ignored; HTTPS | json result |

### surveys

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `surveys.fillOut()` | [surveys/fill_out](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#fill_out) | POST | Consumer: required; Token: required; HTTPS; scopes: surveys_filling | json result; deprecated |
| `surveys.fillOut2()` | [surveys/fill_out2](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#fill_out2) | POST | Consumer: required; Token: required; HTTPS; scopes: surveys_filling | json result; beta |
| `surveys.getSurvey()` | [surveys/survey](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#survey) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|survey_type\|name`; deprecated |
| `surveys.getSurvey2()` | [surveys/survey2](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#survey2) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|survey_type\|name`; beta |
| `surveys.getSurveys()` | [surveys/surveys](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|survey_type\|name`; deprecated |
| `surveys.getSurveys2()` | [surveys/surveys2](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys2) | GET | Consumer: required; Token: required; HTTPS | json result; fields default `id\|survey_type\|name`; beta |
| `surveys.getSurveysAboutMe()` | [surveys/surveys_about_me](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys_about_me) | GET | Consumer: required; Token: required; HTTPS; scopes: surveys_reports | json result; fields default `id\|survey_type\|name`; deprecated |
| `surveys.getSurveysAboutMe2()` | [surveys/surveys_about_me2](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys_about_me2) | GET | Consumer: required; Token: required; HTTPS; scopes: surveys_reports | json result; fields default `id\|survey_type\|name`; beta |
| `surveys.getSurveysToFill()` | [surveys/surveys_to_fill](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys_to_fill) | GET | Consumer: required; Token: required; HTTPS; scopes: surveys_filling | json result; fields default `id\|survey_type\|name`; deprecated |
| `surveys.getSurveysToFill2()` | [surveys/surveys_to_fill2](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys_to_fill2) | GET | Consumer: required; Token: required; HTTPS; scopes: surveys_filling | json result; fields default `id\|survey_type\|name`; beta |
