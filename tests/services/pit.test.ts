import assert from "node:assert/strict"
import test from "node:test"

import { PitService, pitEndpoints } from "@/services/pit/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("Pit maps every documented endpoint and argument", async () => {
    const request = new MockRequestExecutor()
    const service = new PitService(request)
    const token = { token: "access", secret: "access-secret" }

    await service.fetchPdf({ id: "value-id", accessToken: token })
    await service.getPit({ id: "value-id", fields: ["id"], accessToken: token })
    await service.getUser({ fields: ["pits"], accessToken: token })

    const calls = request.calls.map((call) => ({
        path: call.path,
        params: Object.fromEntries(
            Object.entries(call.params ?? {}).filter(([, value]) => value !== undefined),
        ),
        ...(call.token === undefined ? {} : { token: call.token }),
    }))
    assert.deepEqual(calls, [
        {
            path: "services/pit/fetch_pdf",
            params: {
                id: "value-id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/pit/pit",
            params: {
                id: "value-id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/pit/user",
            params: {
                fields: ["pits"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
    ])
})

test("Pit preserves reviewed endpoint authentication contracts", () => {
    const contracts = {
        fetchPdf: {
            path: "services/pit/fetch_pdf",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        pit: {
            path: "services/pit/pit",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        user: {
            path: "services/pit/user",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
    }
    for (const [name, expected] of Object.entries(contracts)) {
        const endpoint = pitEndpoints[name as keyof typeof pitEndpoints]
        assert.equal(endpoint.path, expected.path)
        assert.deepEqual(endpoint.auth, expected.auth)
    }
})
