import assert from "node:assert/strict"
import test from "node:test"
import { readFileSync } from "node:fs"
import { BlobboxService, blobboxEndpoints } from "@/services/blobbox/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("BlobboxService dispatches every reviewed endpoint with its wire parameters", async () => {
    const request = new MockRequestExecutor()
    const service = new BlobboxService(request)
    const token = { token: "access", secret: "access-secret" }
    await service.getBlob({ blobId: "sample", fields: ["size"] })
    await service.getBlobs({ blobIds: ["one", "two"], fields: ["size"] })
    await service.chmod({ blobId: "sample", readAccess: "public", minAge: 0, maxAge: "none" })
    await service.getConsumerUsage({ fields: ["all_count", "hard_blob_ids"] })
    await service.deleteBlobs({ blobIds: ["one", "two"] })
    await service.getContents({ blobId: "sample" })
    await service.inspectBlob({ blobId: "sample" })
    await service.put({
        data: new Blob(["attachment"], { type: "text/plain" }),
        readAccess: "public",
        minAge: 0,
        maxAge: "none",
        accessToken: token,
        filename: "attachment.txt",
    })
    await service.putBase64({
        data: "sample",
        readAccess: "public",
        minAge: 0,
        maxAge: "none",
        accessToken: token,
    })
    await service.putSha1({
        sha1: "sample",
        datasize: 2,
        readAccess: "public",
        minAge: 0,
        maxAge: "none",
        accessToken: token,
    })
    await service.putText({
        data: "sample",
        readAccess: "public",
        minAge: 0,
        maxAge: "none",
        accessToken: token,
    })
    await service.putUnsigned({
        data: new Blob(["attachment"], { type: "text/plain" }),
        filename: "attachment.txt",
    })
    await service.getUserUsage({ userId: "sample", fields: ["all_count", "hard_blob_ids"] })
    await service.getUsersUsage({ userIds: ["one", "two"], fields: ["all_count", "hard_blob_ids"] })
    await service.getAllUsersUsage({ fields: ["all_count", "hard_blob_ids"] })

    assert.deepEqual(request.calls, [
        {
            path: "services/blobbox/blob",
            params: { blob_id: "sample", fields: ["size"] },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/blobs",
            params: { blob_ids: ["one", "two"], fields: ["size"] },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/chmod",
            params: { blob_id: "sample", read_access: "public", min_age: 0, max_age: "none" },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/consumer",
            params: { fields: ["all_count", "hard_blob_ids"] },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/delete",
            params: { blob_ids: ["one", "two"] },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/get",
            params: { blob_id: "sample" },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/inspect_blob",
            params: { blob_id: "sample" },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/put",
            params: { read_access: "public", min_age: 0, max_age: "none" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/put_base64",
            params: { data: "sample", read_access: "public", min_age: 0, max_age: "none" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/put_sha1",
            params: {
                sha1: "sample",
                datasize: 2,
                read_access: "public",
                min_age: 0,
                max_age: "none",
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/put_text",
            params: { data: "sample", read_access: "public", min_age: 0, max_age: "none" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/put_unsigned",
            params: undefined,
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/user",
            params: { user_id: "sample", fields: ["all_count", "hard_blob_ids"] },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/users",
            params: { user_ids: ["one", "two"], fields: ["all_count", "hard_blob_ids"] },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/blobbox/users_all",
            params: { fields: ["all_count", "hard_blob_ids"] },
            token: undefined,
            oauthCallback: undefined,
        },
    ])
})

test("BlobboxService matches reviewed UJ authentication and transport metadata", () => {
    const fixture = JSON.parse(
        readFileSync(new URL("../fixtures/blobbox-contracts.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        http: string
        response: string
        consumer: string
        token: string
        admin: boolean
        https: boolean
        scopes: string[]
    }>
    assert.equal(Object.keys(blobboxEndpoints).length, fixture.length)
    for (const expected of fixture) {
        const endpoint = Object.values(blobboxEndpoints).find(
            (value) => value.path === expected.path,
        )
        assert.ok(endpoint, expected.path)
        assert.equal(endpoint.method, expected.http, expected.path)
        assert.equal(endpoint.response, expected.response, expected.path)
        assert.equal(endpoint.auth.consumer, expected.consumer, expected.path)
        assert.equal(endpoint.auth.token, expected.token, expected.path)
        assert.equal(endpoint.auth.administrativeOnly ?? false, expected.admin, expected.path)
        assert.equal(endpoint.auth.sslRequired, expected.https, expected.path)
        assert.deepEqual(endpoint.auth.scopes ?? [], expected.scopes, expected.path)
    }
})

test("blob uploads use multipart filenames, PLAINTEXT auth, and opaque binary downloads", async () => {
    const { HttpRequester } = await import("@/core/requester")
    const sent: { url: URL; init: RequestInit }[] = []
    const request = new HttpRequester({
        baseUrl: "https://apps.usos.uj.edu.pl",
        auth: { kind: "admin", consumer: { key: "consumer", secret: "consumer-secret" } },
        fetch: async (input, init = {}) => {
            const url = new URL(input instanceof Request ? input.url : input)
            sent.push({ url, init })
            return url.pathname.endsWith("/get")
                ? new Response(new Uint8Array([0, 255, 7]))
                : Response.json({ blob_id: "new-blob" })
        },
    })
    const service = new BlobboxService(request)
    const token = { token: "access", secret: "access-secret" }
    assert.deepEqual(
        await service.put({
            data: new Blob(["bytes"], { type: "text/plain" }),
            filename: "żółć.txt",
            readAccess: "public",
            minAge: 0,
            accessToken: token,
        }),
        { blob_id: "new-blob" },
    )
    assert.equal(sent[0]?.init.method, "POST")
    assert.equal(sent[0]?.url.searchParams.get("read_access"), "public")
    assert.equal(sent[0]?.url.searchParams.get("min_age"), "0")
    assert.ok(sent[0]?.init.body instanceof FormData)
    const file = sent[0].init.body.get("data")
    assert.ok(file instanceof File)
    assert.equal(file.name, "żółć.txt")
    assert.equal(await file.text(), "bytes")
    const headers = sent[0].init.headers as Headers
    assert.equal(headers.has("Content-Type"), false)
    assert.match(headers.get("Authorization") ?? "", /oauth_signature_method="PLAINTEXT"/)
    assert.match(headers.get("Authorization") ?? "", /oauth_token="access"/)
    const data = await service.getContents({ blobId: "opaque" })
    assert.deepEqual([...new Uint8Array(data)], [0, 255, 7])
    assert.equal((sent[1]?.init.headers as Headers).get("Accept"), "*/*")
})

test("unsigned uploads omit OAuth while protected uploads reject invalid context before dispatch", async () => {
    const { HttpRequester } = await import("@/core/requester")
    const { UsosAuthenticationError, UsosConfigurationError } = await import("@/core/errors")
    let dispatches = 0
    const fetchMock: typeof fetch = async (_input, init = {}) => {
        dispatches++
        assert.equal((init.headers as Headers).has("Authorization"), false)
        return Response.json({ success: true })
    }
    const anonymous = new BlobboxService(
        new HttpRequester({
            baseUrl: "https://apps.usos.uj.edu.pl",
            auth: { kind: "anonymous" },
            fetch: fetchMock,
        }),
    )
    await assert.rejects(() => anonymous.put({ data: new Blob(["x"]) }), UsosAuthenticationError)
    assert.equal(dispatches, 0)
    await anonymous.putUnsigned({ data: new Blob(["x"]) })
    assert.equal(dispatches, 1)
    const insecure = new BlobboxService(
        new HttpRequester({
            baseUrl: "http://usos.example.edu",
            auth: { kind: "admin", consumer: { key: "key", secret: "secret" } },
            fetch: fetchMock,
        }),
    )
    await assert.rejects(() => insecure.put({ data: new Blob(["x"]) }), UsosConfigurationError)
    assert.equal(dispatches, 1)
})

test("blob batch limits and lifetime validation fail without dispatch", async () => {
    const request = new MockRequestExecutor()
    const service = new BlobboxService(request)
    await assert.rejects(
        () => service.deleteBlobs({ blobIds: Array.from({ length: 501 }, () => "id") }),
        RangeError,
    )
    await assert.rejects(() => service.putText({ data: "x", minAge: -1 }), RangeError)
    assert.equal(request.calls.length, 0)
})
