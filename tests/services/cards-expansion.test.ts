import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { CardsService, cardsEndpoints } from "@/services/cards/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("cards expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new CardsService(request)
    await service.getCard({ contactChipUid: "chip-1", fields: ["id"] })
    await service.checkOrdersStatus({})
    await service.makeMcardOrder({ accessToken: { token: "access", secret: "access-secret" } })
    await service.markStudentCardProlonged({ dateProlonged: "item-1", id: "card-1" })
    await service.getMcard({
        fields: ["orders"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getMcard2({
        fields: ["orders"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getMcardOrder({
        orderId: "item-1",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getMcardOrder2({
        orderId: "item-1",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.revokeMcard({
        orderId: "item-1",
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getStudentCardData({ fields: ["card"], id: "card-1" })
    await service.getUser({ accessToken: { token: "access", secret: "access-secret" } })
    await service.getUserCards({
        fields: ["card"],
        accessToken: { token: "access", secret: "access-secret" },
    })

    const expected = JSON.parse(
        await readFile(new URL("../fixtures/cards-expansion.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(cardsEndpoints)
    assert.equal(request.calls.length, expected.length)
    for (const [index, entry] of expected.entries()) {
        const call = request.calls[index]
        assert.equal(call?.path, entry.path)
        const params = Object.fromEntries(
            Object.entries(call?.params ?? {}).filter(([, value]) => value !== undefined),
        )
        assert.deepEqual(params, entry.params, entry.path)
        assert.deepEqual(call?.token, entry.token, entry.path)
        const endpoint = endpoints.find((value) => value.path === entry.path)
        assert.equal(endpoint?.method, entry.method, entry.path)
        assert.equal(endpoint?.response, entry.response, entry.path)
        assert.deepEqual(endpoint?.auth, entry.auth, entry.path)
    }
})
