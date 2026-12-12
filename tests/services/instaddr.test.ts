import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"

import { InstaddrService, instaddrEndpoints } from "../../src/services/instaddr/index.js"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"
import { HttpRequester } from "../../src/core/requester.js"

test("Instaddr methods preserve reviewed parameter and authentication contracts", async () => {
    const contracts = JSON.parse(
        await readFile(new URL("../fixtures/instaddr-contracts.json", import.meta.url), "utf8"),
    )
    const request = new MockRequestExecutor()
    const service = new InstaddrService(request)
    for (const contract of contracts) {
        await Reflect.apply(Reflect.get(service, contract.method), service, [contract.options])
        const call = request.calls.at(-1)
        assert.equal(call?.path, contract.path)
        assert.deepEqual(call?.params ?? null, contract.params)
        assert.deepEqual(call?.token, contract.hasToken ? contract.options.accessToken : undefined)
        const endpoint = Object.values(instaddrEndpoints).find(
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

test("Instaddr encodes translated names once and uses token-free administrative calls", async () => {
    const service = new InstaddrService(
        new HttpRequester({
            baseUrl: "https://usos.example.edu",
            auth: { kind: "admin", consumer: { key: "consumer", secret: "secret" } },
            fetch: async (input, init) => {
                const url = new URL(input instanceof Request ? input.url : input)
                assert.equal(init?.method, "POST")
                assert.equal(url.searchParams.get("name"), '{"pl":"Dziekanat","en":"Dean office"}')
                assert.equal(url.searchParams.get("email"), "office@example.edu")
                assert.doesNotMatch(
                    (init?.headers as Headers).get("Authorization") ?? "",
                    /oauth_token/,
                )
                return Response.json({ inst_address_id: 0 })
            },
        }),
    )
    assert.deepEqual(
        await service.create({
            name: { pl: "Dziekanat", en: "Dean office" },
            email: "office@example.edu",
            facId: "faculty",
        }),
        { inst_address_id: 0 },
    )
})

test("Instaddr preserves empty assignment lists and null batch entries", async () => {
    const request = new MockRequestExecutor()
    const service = new InstaddrService(request)
    request.responses.set("services/instaddr/inst_addresses", {
        present: { id: "present" },
        missing: null,
    })
    await service.updateUser({ userId: "user", instAddressIds: [] })
    assert.deepEqual(request.calls[0]?.params, { user_id: "user", inst_address_ids: [] })
    assert.deepEqual(await service.getAddresses({ instAddressIds: ["present", "missing"] }), {
        present: { id: "present" },
        missing: null,
    })
})
