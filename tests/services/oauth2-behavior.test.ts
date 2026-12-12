import assert from "node:assert/strict"
import test from "node:test"

import { HttpRequester } from "@/core/requester"
import { OAuth2Service } from "@/services/oauth2/index"

test("OAuth2 issues tokens through OAuth1 administrative signing and pipe scopes", async () => {
    let dispatches = 0
    const tokenPayload = { access_token: "synthetic-token", token_type: "Bearer" }
    const request = new HttpRequester({
        baseUrl: "https://apps.usos.uj.edu.pl",
        auth: { kind: "admin", consumer: { key: "consumer", secret: "secret" } },
        fetch: async (input, init) => {
            dispatches++
            const url = new URL(input instanceof Request ? input.url : input)
            assert.equal(url.searchParams.get("scopes"), "profile|email")
            assert.equal(url.searchParams.get("user_id"), "0")
            assert.equal(init?.method, "POST")
            assert.match((init?.headers as Headers).get("Authorization") ?? "", /^OAuth /)
            return Response.json(tokenPayload)
        },
    })
    const service = new OAuth2Service(request)
    assert.deepEqual(
        await service.getImpersonatedToken({ scopes: ["profile", "email"], userId: 0 }),
        tokenPayload,
    )
    assert.equal(dispatches, 1)
})
