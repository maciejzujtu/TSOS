import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { GuideService, guideEndpoints } from "@/services/guide/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("guide expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new GuideService(request)
    await service.getChapter({
        chapterId: "item-1",
        lang: "pl",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getChapters({
        chapterIds: ["1", "2"],
        lang: "pl",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getEntry({
        entryId: "item-1",
        lang: "pl",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getEntries({
        entryIds: ["1", "2"],
        lang: "pl",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getGuide({
        lang: "pl",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getPage({
        pageId: "item-1",
        lang: "pl",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getPages({
        pageIds: ["1", "2"],
        lang: "pl",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })

    const expected = JSON.parse(
        await readFile(new URL("../fixtures/guide-expansion.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(guideEndpoints)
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
