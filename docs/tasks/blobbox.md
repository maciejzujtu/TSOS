# Blobbox endpoint implementation

Scope: all 15 published missing methods in `services/blobbox`. Contracts checked 2026-12-01 against live public `apiref/method` metadata and the linked official UJ reference.

## Integration

`BlobboxService` is attached as `BaseClient.blobbox`; its module index is exported through the package root. The implementation uses the existing requester and preserves API defaults by omitting unspecified options. Model and options folders are separate; root endpoint definitions remain discoverable by the coverage audit.

## Method reference

| Service method | Official USOS method | HTTP | Auth | Notes |
| --- | --- | --- | --- | --- |
| `blobbox.getBlob()` | [`blobbox/blob`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#blob) | GET | Consumer required; Token ignored; Admin | JSON result; `fields` default `(all)` |
| `blobbox.getBlobs()` | [`blobbox/blobs`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#blobs) | GET | Consumer required; Token ignored; Admin | JSON result; `fields` required |
| `blobbox.chmod()` | [`blobbox/chmod`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#chmod) | POST | Consumer required; Token ignored; Admin | JSON result |
| `blobbox.getConsumerUsage()` | [`blobbox/consumer`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#consumer) | GET | Consumer required; Token ignored; Admin | JSON result; `fields` default `hard_count\|hard_vsize` |
| `blobbox.deleteBlobs()` | [`blobbox/delete`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#delete) | POST | Consumer required; Token ignored; Admin | JSON result |
| `blobbox.getContents()` | [`blobbox/get`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#get) | GET | Consumer required; Token ignored | Binary ArrayBuffer |
| `blobbox.inspectBlob()` | [`blobbox/inspect_blob`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#inspect_blob) | GET | Consumer optional; Token ignored | JSON result |
| `blobbox.put()` | [`blobbox/put`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#put) | POST | Consumer required; Token optional; Admin; HTTPS | Multipart `data` upload |
| `blobbox.putBase64()` | [`blobbox/put_base64`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#put_base64) | POST | Consumer required; Token optional; Admin | JSON result |
| `blobbox.putSha1()` | [`blobbox/put_sha1`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#put_sha1) | POST | Consumer required; Token optional; Admin | JSON result |
| `blobbox.putText()` | [`blobbox/put_text`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#put_text) | POST | Consumer required; Token optional; Admin | JSON result |
| `blobbox.putUnsigned()` | [`blobbox/put_unsigned`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#put_unsigned) | POST | Consumer ignored; Token ignored | Multipart `data` upload |
| `blobbox.getUserUsage()` | [`blobbox/user`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#user) | GET | Consumer required; Token ignored; Admin | JSON result; `fields` default `hard_count\|hard_vsize` |
| `blobbox.getUsersUsage()` | [`blobbox/users`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#users) | GET | Consumer required; Token ignored; Admin | JSON result; `fields` default `hard_count\|hard_vsize` |
| `blobbox.getAllUsersUsage()` | [`blobbox/users_all`](https://apps.usos.uj.edu.pl/developers/api/services/blobbox/#users_all) | GET | Consumer required; Token ignored; Admin | JSON result; `fields` default `hard_count\|hard_vsize` |

## Validation

Focused validation passed: 18 messaging-stream tests covering all 77 paths, contract metadata, parameter mapping, binary/multipart transport, JSON batches, auth rejection, null/falsy values, and retry behavior. `npm run typecheck` passed. Shared client/root integration and final package checks belong to the lead agent.

`put()` requires HTTPS and the existing PLAINTEXT signer. Uploads use multipart `data` with a filename; `getContents()` returns raw bytes. No new transport primitive is needed.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
