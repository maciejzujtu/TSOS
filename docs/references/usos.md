# USOS API sources and reviewed findings

## Target and provenance

Current focus: UJ SDK; future goal: support other USOS universities. Keep configurable installation URLs and avoid unnecessary UJ assumptions in core transport. Verify each new installation before declaring compatibility. Existing Warsaw/Wrocław constants do not establish support.

Verified on **2026-12-12**, using direct anonymous HTTPS responses from `https://apps.usos.uj.edu.pl/`:

| Evidence | Served value | Interpretation |
| --- | --- | --- |
| [Installation metadata](https://apps.usos.uj.edu.pl/services/apisrv/installation?fields=base_url%7Cversion%7Cmachine_version%7Cinstitution_name) | `machine_version`: `7.3.1.1-0`; `version`: `7.3.1.1-0, db34abb1, dirty (2026-11-23)` | Current UJ deployment, not an SDK release or a universal university version |
| Documentation footers on the sources below | Same version string as installation metadata | Direct documentation matches the queried installation |
| [Method index](https://apps.usos.uj.edu.pl/services/apiref/method_index) | 593 method entries | All 593 paths match local endpoint definitions; no missing/local-only paths |

Requested version: current UJ deployment, rather than a pinned historical API release. Search-provider pages encountered during setup showed older `7.3.1.0-*` footers; the findings here use directly fetched matching deployment pages. Raw responses and retrieval timestamps are in the ignored `.agent-cache/docs/manifest.json`. Coverage does not establish authentication, result-shape correctness, or live mutation success. No authenticated account was tested.

## Canonical sources

All rows were verified against UJ `7.3.1.1-0` on 2026-12-12. Excerpts are deliberately short; follow the linked section for exceptions and examples.

| Source and section | Supporting excerpt | Applied finding and limitation |
| --- | --- | --- |
| [Basic rules](https://apps.usos.uj.edu.pl/developers/api/definitions/rules/), Making requests / Handling fields / Signature requirements | “POST preferred” | General rules allow GET and POST. Preserve existing wrapper verbs; prefer POST for new mutations and inspect body-specific restrictions. Requested fields may have extra returned keys; do not depend on unrequested fields. Consumer and Token requirements are independent metadata. |
| [Datatypes](https://apps.usos.uj.edu.pl/developers/api/definitions/datatypes/), Identifiers / Fields, subfields and selectors | “pipe-separated list of field names” | Preserve documented ID types and nulls; arrays serialize with pipes. Nested selectors require endpoint support. `fields: ["id", "user[id|first_name]"]` is a single nested selection encoded by the shared serializer. |
| [Datatypes](https://apps.usos.uj.edu.pl/developers/api/definitions/datatypes/), Date and time / Files / Partial responses | “We always use local time.” | Preserve date/time strings without inventing UTC conversion. Uploads require multipart, PLAINTEXT signatures, and HTTPS. A documented `partial` flag changes the outer result envelope; it is distinct from selecting fewer fields. |
| [Authorization](https://apps.usos.uj.edu.pl/developers/api/authorization/), OAuth workflow / Token expiration / Scopes / Administrative Consumer Keys | “OAuth 1.0a” | Consumer key+secret identify the app; authorized Access Token+secret identify a user. Request Token → user authorization → verifier → Access Token. Request minimum documented scopes. Administrative rights are granted upstream, not by constructing AdminClient. |
| [Error handling](https://apps.usos.uj.edu.pl/developers/api/definitions/errors/), Error Responses / HTTP 401 | “JSON-encoded dictionary” | Preserve status, raw body, parsed JSON, error/reason and optional localized user messages. A 401 can be expired/revoked user authorization or invalid Consumer/signature; do not assume one cause or retry a mutation. |
| [apiref](https://apps.usos.uj.edu.pl/developers/api/services/apiref/), method / method_index / scopes | “Get information on a given USOS API method.” | Use method details for arguments, results, errors, auth/scopes, beta, internal and deprecation flags. Index counts alone cannot validate a wrapper. Authenticated `admin_access` is outside routine anonymous research. |
| [apisrv](https://apps.usos.uj.edu.pl/developers/api/services/apisrv/), installation | “machine-readable version” | Read deployment/version data before comparing contracts. Human `version` is free-form; `machine_version` requires numeric component comparison, not lexical sorting. University URLs and installed versions can differ. |

## Authentication and transport in TSOS

The [README OAuth example](../../README.md#consumer-and-user-authorization) and [API reference](../api.md) describe public entry points. Check the actual service signature before copying an example.

- `UsosClient` supports anonymous or Consumer context; `withAccessToken()` creates a `UserClient`; `asAdministrator()` creates an `AdminClient`. Context transitions preserve URL, injected fetch, and timeout.
- `OAuth1Signer` currently emits OAuth **PLAINTEXT** Authorization headers. Always use HTTPS for real signed traffic. The requester enforces HTTPS only when the endpoint's `sslRequired` metadata demands it; it does not globally reject every HTTP URL. General HMAC signing is not implemented.
- `UserClient` supplies its context Token. `AdminClient` has no implicit user Token; a method needing one must forward an explicit override. Ignored Tokens must be omitted. Upstream general documentation describes administrative `as_user_id` impersonation; TSOS does not automatically add it or waive Token checks based on that description.
- UJ currently describes short-lived Access Tokens as approximately two hours or until logout; revocation also invalidates them. `offline_access` requests longer-lived access. Do not build a guaranteed expiry or automatic renewal policy from that prose; the application owns credential storage, reauthorization, and confirming user identity after reauthorization.
- `oauth2.getImpersonatedToken()` exposes issuance only; normal endpoint dispatch remains OAuth1. No general bearer strategy, automatic token refresh, response cache, or automatic retry layer is implemented.

The SDK keeps transport in `src/core`. Query serialization omits actual `null`/`undefined`, joins arrays with pipes, and JSON encodes objects. When an endpoint requires a JSON null sentinel, use its explicit documented encoding rather than relying on a skipped `null`. Raw JSON uses `body` and Content-Type; multipart uses FormData with the platform boundary. Successful responses decode according to endpoint metadata, not content guessed from a path.

## Known limits and extension path

See [contract details and upstream gaps](../api.md#contract-details-and-upstream-gaps) for the existing OAuth2 token result, cards outer-container, EMREX XML/return-description discrepancy, and other unspecified shapes. These are recorded implementation limitations, not newly reverified endpoint contracts in this setup. Keep uncertain shapes `unknown` until specific evidence resolves them.

For another university: query its installation/version and method index, fetch its relevant official module sections, compare arguments/selectors/auth/results, add synthetic regression fixtures, then document verified support and remaining differences. Do not copy UJ counts or infer availability from an exported URL constant. Keep the public API compatible and isolate differences at the smallest established layer; design any new capability mechanism only when a concrete contract requires it.
