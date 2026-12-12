import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"

import { FacpermsService, facpermsEndpoints } from "../../src/services/facperms/index.js"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"
import { HttpRequester } from "../../src/core/requester.js"
import { UsosAuthenticationError } from "../../src/core/errors.js"

test("Facperms methods preserve reviewed parameter and authentication contracts", async () => {
    const contracts = JSON.parse(
        await readFile(new URL("../fixtures/facperms-contracts.json", import.meta.url), "utf8"),
    )
    const request = new MockRequestExecutor()
    const service = new FacpermsService(request)
    for (const contract of contracts) {
        await Reflect.apply(Reflect.get(service, contract.method), service, [contract.options])
        const call = request.calls.at(-1)
        assert.equal(call?.path, contract.path)
        assert.deepEqual(call?.params ?? null, contract.params)
        assert.deepEqual(call?.token, contract.hasToken ? contract.options.accessToken : undefined)
        const endpoint = Object.values(facpermsEndpoints).find(
            (value) => value.path === contract.path,
        )
        assert.ok(endpoint)
        assert.equal(endpoint.method, contract.http)
        assert.equal(endpoint.response, contract.response)
        assert.deepEqual(
            {
                ...endpoint.auth,
                administrativeOnly: endpoint.auth.administrativeOnly ?? false,
                scopes: endpoint.auth.scopes ?? [],
            },
            contract.auth,
        )
    }
    assert.equal(request.calls.length, 8)
})

test("Facperms preserves false flags and HTTP-200 validation failures", async () => {
    const failed = {
        success: false,
        user_messages: { fields: { fac_id: { en: "Permission cannot be assigned" } } },
    }
    let sent = 0
    const service = new FacpermsService(
        new HttpRequester({
            baseUrl: "https://usos.example.edu",
            auth: { kind: "admin", consumer: { key: "consumer", secret: "secret" } },
            fetch: async (input, init) => {
                sent++
                const url = new URL(input instanceof Request ? input.url : input)
                assert.equal(init?.method, "POST")
                assert.equal(url.searchParams.get("with_subfaculties"), "false")
                assert.equal(url.searchParams.get("auto_remove_redundant"), "false")
                assert.doesNotMatch(
                    (init?.headers as Headers).get("Authorization") ?? "",
                    /oauth_token/,
                )
                return Response.json(failed)
            },
        }),
    )
    assert.deepEqual(
        await service.replace({
            fpclassId: "permission",
            userId: 0,
            facId: "faculty",
            withSubfaculties: false,
            autoRemoveRedundant: false,
        }),
        failed,
    )
    assert.equal(sent, 1)
})

test("Facperms user permission checks cannot run without an Access Token", async () => {
    let sent = 0
    const service = new FacpermsService(
        new HttpRequester({
            baseUrl: "https://usos.example.edu",
            auth: { kind: "consumer", consumer: { key: "consumer", secret: "secret" } },
            fetch: async () => {
                sent++
                return Response.json(true)
            },
        }),
    )
    await assert.rejects(
        () => service.hasFacultyPermission({ fpclassId: "permission" }),
        UsosAuthenticationError,
    )
    assert.equal(sent, 0)
})
