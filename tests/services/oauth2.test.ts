import assert from "node:assert/strict"
import test from "node:test"

import { OAuth2Service, oauth2Endpoints } from "@/services/oauth2/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("OAuth2 maps every documented endpoint and argument", async () => {
    const request = new MockRequestExecutor()
    const service = new OAuth2Service(request)
    const token = { token: "access", secret: "access-secret" }

    await service.getImpersonatedToken({
        scopes: ["profile", "email"],
        userId: "value-user_id",
        accessToken: token,
    })

    const calls = request.calls.map((call) => ({
        path: call.path,
        params: Object.fromEntries(
            Object.entries(call.params ?? {}).filter(([, value]) => value !== undefined),
        ),
        ...(call.token === undefined ? {} : { token: call.token }),
    }))
    assert.deepEqual(calls, [
        {
            path: "services/oauth2/impersonated_token",
            params: {
                scopes: ["profile", "email"],
                user_id: "value-user_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
    ])
})

test("OAuth2 preserves reviewed endpoint authentication contracts", () => {
    const contracts = {
        impersonatedToken: {
            path: "services/oauth2/impersonated_token",
            auth: {
                consumer: "required",
                token: "optional",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
    }
    for (const [name, expected] of Object.entries(contracts)) {
        const endpoint = oauth2Endpoints[name as keyof typeof oauth2Endpoints]
        assert.equal(endpoint.path, expected.path)
        assert.deepEqual(endpoint.auth, expected.auth)
    }
})
