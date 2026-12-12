import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"

import { HousingService, housingEndpoints } from "../../src/services/housing/index.js"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"
import { HttpRequester } from "../../src/core/requester.js"
import { UsosAuthenticationError, UsosConfigurationError } from "../../src/core/errors.js"

test("Housing methods preserve reviewed parameter and authentication contracts", async () => {
    const contracts = JSON.parse(
        await readFile(new URL("../fixtures/housing-contracts.json", import.meta.url), "utf8"),
    )
    const request = new MockRequestExecutor()
    const service = new HousingService(request)
    for (const contract of contracts) {
        await Reflect.apply(Reflect.get(service, contract.method), service, [contract.options])
        const call = request.calls.at(-1)
        assert.equal(call?.path, contract.path)
        assert.deepEqual(call?.params ?? null, contract.params)
        assert.deepEqual(call?.token, contract.hasToken ? contract.options.accessToken : undefined)
        const endpoint = Object.values(housingEndpoints).find(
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
    assert.equal(request.calls.length, 24)
})

const housingConsumer = { key: "consumer", secret: "secret" }
const housingToken = { token: "access", secret: "access-secret" }

test("Housing preserves selector, index, and missing-entity response shapes", async () => {
    const sent: URL[] = []
    const requester = new HttpRequester({
        baseUrl: "https://usos.example.edu",
        auth: { kind: "user", consumer: housingConsumer, accessToken: housingToken },
        fetch: async (input) => {
            sent.push(new URL(input instanceof Request ? input.url : input))
            return Response.json(
                sent.length === 1 ? [{ id: "D1" }] : { D1: { id: "D1" }, missing: null },
            )
        },
    })
    const service = new HousingService(requester)
    assert.deepEqual(
        await service.getDormitoryIndex({ asObject: false, fields: ["id", "dormrooms[id]"] }),
        [{ id: "D1" }],
    )
    assert.equal(sent[0]?.searchParams.get("as_object"), "false")
    assert.equal(sent[0]?.searchParams.get("fields"), "id|dormrooms[id]")
    assert.deepEqual(await service.getDormitories({ dormitoryIds: ["D1", "missing"] }), {
        D1: { id: "D1" },
        missing: null,
    })
    assert.equal(sent[1]?.searchParams.get("dormitory_ids"), "D1|missing")
})

test("Housing check-in forwards overrides and omits unsupplied date defaults", async () => {
    let sent = 0
    const service = new HousingService(
        new HttpRequester({
            baseUrl: "https://usos.example.edu",
            auth: { kind: "admin", consumer: housingConsumer },
            fetch: async (input, init) => {
                sent++
                const url = new URL(input instanceof Request ? input.url : input)
                assert.equal(init?.method, "POST")
                assert.equal(url.searchParams.get("assignment_id"), "0")
                assert.equal(url.searchParams.get("dormroom_id"), "R1")
                assert.equal(url.searchParams.has("check_in_date"), false)
                assert.equal(url.searchParams.has("check_out_date"), false)
                assert.match(
                    (init?.headers as Headers).get("Authorization") ?? "",
                    /oauth_token="access"/,
                )
                return Response.json({ success: true, residence_id: "RES1" })
            },
        }),
    )
    assert.deepEqual(
        await service.checkIn({ assignmentId: 0, dormroomId: "R1", accessToken: housingToken }),
        { success: true, residence_id: "RES1" },
    )
    assert.equal(sent, 1)
})

test("Housing enforces user credentials and HTTPS before dispatch", async () => {
    let sent = 0
    const fetchMock: typeof fetch = async () => {
        sent++
        return Response.json({})
    }
    const anonymous = new HousingService(
        new HttpRequester({
            baseUrl: "https://usos.example.edu",
            auth: { kind: "anonymous" },
            fetch: fetchMock,
        }),
    )
    await assert.rejects(() => anonymous.checkOut({ residenceId: "R1" }), UsosAuthenticationError)
    const insecure = new HousingService(
        new HttpRequester({
            baseUrl: "http://usos.example.edu",
            auth: { kind: "user", consumer: housingConsumer, accessToken: housingToken },
            fetch: fetchMock,
        }),
    )
    await assert.rejects(() => insecure.checkOut({ residenceId: "R1" }), UsosConfigurationError)
    assert.equal(sent, 0)
})
