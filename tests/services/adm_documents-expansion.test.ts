import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { AdmDocumentsService, admDocumentsEndpoints } from "@/services/adm_documents/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("adm_documents expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new AdmDocumentsService(request)
    await service.getDocument({
        id: "item-1",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.generateCode({
        id: "item-1",
        lang: "pl",
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getUpd({
        admDocumentId: "item-1",
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getUpo({
        admDocumentId: "item-1",
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.receive({
        id: "item-1",
        code: "item-1",
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getUserDocuments({
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })

    const expected = JSON.parse(
        await readFile(
            new URL("../fixtures/adm_documents-expansion.json", import.meta.url),
            "utf8",
        ),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(admDocumentsEndpoints)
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
