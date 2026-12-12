import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { ApistlogService, apistlogEndpoints } from "@/services/apistlog/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("apistlog expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new ApistlogService(request)
    await service.getRaw({
        periodLength: "item-1",
        periodStart: "item-1",
        methodFilter: "item-1",
        fields: ["all_calls"],
        subperiod: "total",
        orderBy: ["-all_calls"],
        limit: 0,
    })
    await service.getFormatted({
        periodLength: "item-1",
        periodStart: "item-1",
        methodFilter: "item-1",
        fields: ["all_calls"],
        subperiod: "total",
        orderBy: ["-all_calls"],
        limit: 0,
    })

    const expected = JSON.parse(
        await readFile(new URL("../fixtures/apistlog-expansion.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(apistlogEndpoints)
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
