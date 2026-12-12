import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { CsgroupsService, csgroupsEndpoints } from "@/services/csgroups/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("csgroups expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new CsgroupsService(request)
    await service.create({
        name: "Example group",
        primaryGroupIds: ["1", "2"],
        customGroupIds: ["1", "2"],
        userIds: ["1", "2"],
        emails: ["1", "2"],
        strict: false,
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getCustomGroup({
        customGroupId: "item-1",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getCustomGroups({
        customGroupIds: ["1", "2"],
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.delete({
        customGroupIds: ["1", "2"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.update({
        customGroupId: "item-1",
        name: "Example group",
        primaryGroupIds: ["1", "2"],
        customGroupIds: ["1", "2"],
        userIds: ["1", "2"],
        emails: ["1", "2"],
        strict: false,
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getUser({
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })

    const expected = JSON.parse(
        await readFile(new URL("../fixtures/csgroups-expansion.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(csgroupsEndpoints)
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
