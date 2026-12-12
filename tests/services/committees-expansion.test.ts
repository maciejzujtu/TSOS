import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { CommitteesService, committeesEndpoints } from "@/services/committees/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("committees expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new CommitteesService(request)
    await service.getCommittee({
        id: "item-1",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getCommitteesIndex({
        facultyId: "item-1",
        withSubfaculties: false,
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getFunction({
        id: "item-1",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getMember({ committeeId: "item-1", userId: "item-1", fields: ["user"] })

    const expected = JSON.parse(
        await readFile(new URL("../fixtures/committees-expansion.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(committeesEndpoints)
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
