import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"

import { SlipsService, slipsEndpoints } from "../../src/services/slips/index.js"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"
import { HttpRequester } from "../../src/core/requester.js"

test("Slips methods preserve reviewed parameter and authentication contracts", async () => {
    const contracts = JSON.parse(
        await readFile(new URL("../fixtures/slips-contracts.json", import.meta.url), "utf8"),
    )
    const request = new MockRequestExecutor()
    const service = new SlipsService(request)
    for (const contract of contracts) {
        await Reflect.apply(Reflect.get(service, contract.method), service, [contract.options])
        const call = request.calls.at(-1)
        assert.equal(call?.path, contract.path)
        assert.deepEqual(call?.params ?? null, contract.params)
        assert.deepEqual(call?.token, contract.hasToken ? contract.options.accessToken : undefined)
        const endpoint = Object.values(slipsEndpoints).find((value) => value.path === contract.path)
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
    assert.equal(request.calls.length, 27)
})

const slipsUserAuth = {
    kind: "user",
    consumer: { key: "consumer", secret: "secret" },
    accessToken: { token: "access", secret: "secret" },
} as const

test("Slips answer clearing preserves empty strings and empty extra-answerer lists", async () => {
    let sent = 0
    const failed = {
        success: false,
        user_messages: { generic_message: { en: "Answer cannot be changed" } },
    }
    const service = new SlipsService(
        new HttpRequester({
            baseUrl: "https://usos.example.edu",
            auth: slipsUserAuth,
            fetch: async (input, init) => {
                sent++
                const url = new URL(input instanceof Request ? input.url : input)
                assert.equal(init?.method, "POST")
                assert.equal(url.searchParams.get("sq_id"), "0")
                assert.equal(url.searchParams.get("answer"), "")
                assert.equal(url.searchParams.get("extra_answerers"), "")
                return Response.json(failed)
            },
        }),
    )
    assert.deepEqual(
        await service.updateSlipQuestion({ sqId: 0, answer: "", extraAnswerers: [] }),
        failed,
    )
    assert.equal(sent, 1)
})

test("Slips question edits preserve false values and optional forked IDs", async () => {
    const request = new MockRequestExecutor()
    const service = new SlipsService(request)
    request.responses.set("services/slips/update_question", {
        success: true,
        question_id: "forked",
    })
    assert.deepEqual(
        await service.updateQuestion({
            questionId: "question",
            isMeaningChanged: false,
            canClientAnswer: false,
            isObsolete: false,
            answerers: [],
        }),
        { success: true, question_id: "forked" },
    )
    const params = request.calls[0]?.params as Record<string, unknown>
    assert.equal(params.is_meaning_changed, false)
    assert.equal(params.can_client_answer, false)
    assert.equal(params.is_obsolete, false)
    assert.deepEqual(params.answerers, [])
})

test("Slips validates documented pagination limits before dispatch", async () => {
    const request = new MockRequestExecutor()
    const service = new SlipsService(request)
    await assert.rejects(() => service.searchAnswerer({ lang: "pl", num: 21 }), RangeError)
    await assert.rejects(() => service.searchIssuer({ lang: "pl", start: -1 }), RangeError)
    await assert.rejects(() => service.searchSlips({ langpref: "pl", num: 101 }), RangeError)
    await assert.rejects(() => service.searchTemplates({ langpref: "pl", start: 0.5 }), RangeError)
    await assert.rejects(() => service.getToBeAnswered({ langpref: "pl", num: 0 }), RangeError)
    assert.equal(request.calls.length, 0)
    await service.searchSlips({
        langpref: "pl",
        num: 100,
        start: 0,
        state: ["active"],
        orderBy: ["-date_created"],
    })
    assert.equal(request.calls.length, 1)
})
