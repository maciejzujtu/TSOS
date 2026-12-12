import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { PlctestsService, plctestsEndpoints } from "@/services/plctests/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("plctests expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new PlctestsService(request)
    await service.getTest({ id: "item-1", fields: ["id"] })
    await service.getTestResult({
        testId: "item-1",
        fields: ["value"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getTestsIndex({})
    await service.updateResult({ testId: "item-1", userId: "item-1", newValue: 0, oldValue: null })
    await service.updateResults({
        testId: "item-1",
        newValues: { "7": 0 },
        oldValues: { "7": null },
    })
    await service.getUser({
        fields: ["value"],
        accessToken: { token: "access", secret: "access-secret" },
    })

    const expected = JSON.parse(
        await readFile(new URL("../fixtures/plctests-expansion.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(plctestsEndpoints)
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
