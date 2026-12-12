import assert from "node:assert/strict"
import test from "node:test"

import { HttpRequester } from "@/core/requester"
import { UsosAuthenticationError } from "@/core/errors"
import { EmrexService } from "@/services/emrex/index"

const elmo = '<?xml version="1.0"?><elmo><title>Results &amp; credits</title></elmo>'

test("Emrex returns XML unchanged and encodes uploaded ELMO as one parameter", async () => {
    const sent: Array<{ url: URL; init?: RequestInit }> = []
    const request = new HttpRequester({
        baseUrl: "https://apps.usos.uj.edu.pl",
        auth: { kind: "admin", consumer: { key: "consumer", secret: "secret" } },
        fetch: async (input, init) => {
            const url = new URL(input instanceof Request ? input.url : input)
            sent.push({ url, init })
            return url.pathname.endsWith("get_elmo")
                ? new Response(elmo, { headers: { "Content-Type": "application/xml" } })
                : Response.json({ blob_id: "BLOB" })
        },
    })
    const service = new EmrexService(request)

    assert.equal(await service.getElmo({ blobId: "BLOB" }), elmo)
    assert.deepEqual(await service.putElmo({ elmo }), { blob_id: "BLOB" })
    assert.equal(sent[1]?.init?.method, "POST")
    assert.equal(sent[1]?.url.searchParams.get("elmo"), elmo)
    assert.equal(
        (sent[1]?.init?.headers as Headers).get("Authorization")?.includes("oauth_token="),
        false,
    )
    await assert.rejects(
        () =>
            service.saveAsDocument({
                blobId: "BLOB",
                signature: "SIG",
                releaseDate: "2026-12-01",
                description: "Synthetic document",
            }),
        UsosAuthenticationError,
    )
    assert.equal(sent.length, 2)
})
