import assert from "node:assert/strict"
import test from "node:test"

import { HttpRequester } from "@/core/requester"
import { UsosAuthenticationError } from "@/core/errors"
import { PitService } from "@/services/pit/index"

test("PIT enforces admin and user credentials, requires selectors, and preserves PDF bytes", async () => {
    let dispatches = 0
    const request = new HttpRequester({
        baseUrl: "https://apps.usos.uj.edu.pl",
        auth: { kind: "admin", consumer: { key: "consumer", secret: "secret" } },
        fetch: async (_input, init) => {
            dispatches++
            assert.match(
                (init?.headers as Headers).get("Authorization") ?? "",
                /oauth_token="access"/,
            )
            return new Response(new Uint8Array([37, 80, 68, 70, 0, 255]))
        },
    })
    const service = new PitService(request)
    await assert.rejects(() => service.fetchPdf({ id: 1 }), UsosAuthenticationError)
    await assert.rejects(() => service.getPit({ id: 1, fields: [] }), TypeError)
    await assert.rejects(() => service.getUser({ fields: [] }), TypeError)
    assert.equal(dispatches, 0)

    const result = await service.fetchPdf({
        id: 1,
        accessToken: { token: "access", secret: "access-secret" },
    })
    assert.deepEqual([...new Uint8Array(result)], [37, 80, 68, 70, 0, 255])
    assert.equal(dispatches, 1)
})
