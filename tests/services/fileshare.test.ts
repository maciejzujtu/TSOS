import assert from "node:assert/strict"
import test from "node:test"
import { readFileSync } from "node:fs"
import { FileshareService, fileshareEndpoints } from "@/services/fileshare/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("FileshareService dispatches every reviewed endpoint with its wire parameters", async () => {
    const request = new MockRequestExecutor()
    const service = new FileshareService(request)
    const token = { token: "access", secret: "access-secret" }
    await service.createLink({
        blobId: "sample",
        filename: "sample",
        contentType: "sample",
        preferSave: false,
    })
    await service.parseLink({ link: "sample" })
    await service.setNotFoundUrl({ url: "sample" })

    assert.deepEqual(request.calls, [
        {
            path: "services/fileshare/create_link",
            params: {
                blob_id: "sample",
                filename: "sample",
                content_type: "sample",
                prefer_save: false,
            },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/fileshare/parse_link",
            params: { link: "sample" },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/fileshare/set_404",
            params: { url: "sample" },
            token: undefined,
            oauthCallback: undefined,
        },
    ])
})

test("FileshareService matches reviewed UJ authentication and transport metadata", () => {
    const fixture = JSON.parse(
        readFileSync(new URL("../fixtures/fileshare-contracts.json", import.meta.url), "utf8"),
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
    assert.equal(Object.keys(fileshareEndpoints).length, fixture.length)
    for (const expected of fixture) {
        const endpoint = Object.values(fileshareEndpoints).find(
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

test("fileshare enforces documented filename rules before dispatch", async () => {
    const request = new MockRequestExecutor()
    const service = new FileshareService(request)
    await assert.rejects(
        () => service.createLink({ blobId: "blob", filename: ".hidden" }),
        TypeError,
    )
    await assert.rejects(
        () => service.createLink({ blobId: "blob", filename: "x".repeat(256) }),
        TypeError,
    )
    assert.equal(request.calls.length, 0)
    await service.createLink({ blobId: "blob", filename: "Zażółć.pdf", preferSave: false })
    assert.equal((request.calls[0]?.params as { prefer_save: boolean }).prefer_save, false)
})
