import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"

import { PrgroupsService, prgroupsEndpoints } from "../../src/services/prgroups/index.js"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"
import { HttpRequester } from "../../src/core/requester.js"
import { UsosAuthenticationError } from "../../src/core/errors.js"

test("Prgroups methods preserve reviewed parameter and authentication contracts", async () => {
    const contracts = JSON.parse(
        await readFile(new URL("../fixtures/prgroups-contracts.json", import.meta.url), "utf8"),
    )
    const request = new MockRequestExecutor()
    const service = new PrgroupsService(request)
    for (const contract of contracts) {
        await Reflect.apply(Reflect.get(service, contract.method), service, [contract.options])
        const call = request.calls.at(-1)
        assert.equal(call?.path, contract.path)
        assert.deepEqual(call?.params ?? null, contract.params)
        assert.deepEqual(call?.token, contract.hasToken ? contract.options.accessToken : undefined)
        const endpoint = Object.values(prgroupsEndpoints).find(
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
    assert.equal(request.calls.length, 13)
})

test("Prgroups supports the empty root ID and pipe-separated nested selectors", async () => {
    const service = new PrgroupsService(
        new HttpRequester({
            baseUrl: "https://usos.example.edu",
            auth: {
                kind: "user",
                consumer: { key: "consumer", secret: "secret" },
                accessToken: { token: "access", secret: "secret" },
            },
            fetch: async (input) => {
                const url = new URL(input instanceof Request ? input.url : input)
                assert.equal(url.searchParams.get("primary_group_id"), "")
                assert.equal(url.searchParams.get("fields"), "id|subgroups[id|name]")
                return Response.json({ id: "", access: "partial", users: null })
            },
        }),
    )
    assert.deepEqual(
        await service.getPrimaryGroup({ primaryGroupId: "", fields: ["id", "subgroups[id|name]"] }),
        { id: "", access: "partial", users: null },
    )
})

test("Prgroups returns XML Schema text and omits token-ignored credentials", async () => {
    const xml = '<?xml version="1.0"?><xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"/>'
    const service = new PrgroupsService(
        new HttpRequester({
            baseUrl: "https://usos.example.edu",
            auth: { kind: "admin", consumer: { key: "consumer", secret: "secret" } },
            fetch: async (_input, init) => {
                assert.equal((init?.headers as Headers).get("Accept"), "text/plain")
                assert.doesNotMatch(
                    (init?.headers as Headers).get("Authorization") ?? "",
                    /oauth_token/,
                )
                return new Response(xml, { headers: { "Content-Type": "application/xml" } })
            },
        }),
    )
    assert.equal(await service.getSchema(), xml)
})

test("Prgroups descriptor changes require an administrative context", async () => {
    let sent = 0
    const service = new PrgroupsService(
        new HttpRequester({
            baseUrl: "https://usos.example.edu",
            auth: { kind: "consumer", consumer: { key: "consumer", secret: "secret" } },
            fetch: async () => {
                sent++
                return Response.json({})
            },
        }),
    )
    await assert.rejects(
        () => service.createDescriptor({ source: "<descriptor/>", dryRun: true }),
        UsosAuthenticationError,
    )
    assert.equal(sent, 0)
})
