import assert from "node:assert/strict"
import test from "node:test"

import { CardsService, CsgroupsService, UsosAuthenticationError, UsosClient } from "@"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

function clientWithFetch(fetch: typeof globalThis.fetch): UsosClient {
    return new UsosClient({
        baseUrl: "https://apps.usos.uj.edu.pl",
        consumer: { key: "consumer", secret: "secret" },
        fetch,
    })
}

test("student and catalog validations reject invalid combinations before dispatch", async () => {
    const request = new MockRequestExecutor()
    const cards = new CardsService(request)
    await assert.rejects(() => cards.getCard(), TypeError)
    await assert.rejects(
        () => cards.getCard({ contactChipUid: "a", barcodeNumber: "b" }),
        TypeError,
    )
    await assert.rejects(
        () => new CsgroupsService(request).create({ name: "x".repeat(101) }),
        RangeError,
    )
    let dispatches = 0
    const client = clientWithFetch(async () => {
        dispatches++
        return Response.json({})
    })
    await assert.rejects(
        () => client.credits.getUsedSum({ studentsProgrammeId: 0, programmeId: "p" }),
        TypeError,
    )
    await assert.rejects(() => client.geo.getStaticMap({ lat: 50, long: 20, width: 0 }), RangeError)
    await assert.rejects(
        () => client.geo.getStaticMap({ lat: 50, long: 20, zoom: 1.5 }),
        RangeError,
    )
    await assert.rejects(() => client.geo.getStaticMap({ lat: Number.NaN, long: 20 }), RangeError)
    await assert.rejects(
        () =>
            client.asAdministrator().plctests.updateResults({
                testId: 1,
                newValues: { a: 0 },
                oldValues: { b: null },
            }),
        TypeError,
    )
    assert.equal(request.calls.length, 0)
    assert.equal(dispatches, 0)
})

test("static maps preserve binary bytes and valid zero zoom", async () => {
    const client = clientWithFetch(async (input, init) => {
        const url = new URL(String(input))
        assert.equal(url.pathname, "/services/geo/staticmap")
        assert.equal(url.searchParams.get("zoom"), "0")
        assert.equal(url.searchParams.get("width"), "1")
        assert.equal((init?.headers as Headers).get("Accept"), "*/*")
        return new Response(new Uint8Array([0, 255, 17]))
    })
    const result = await client
        .asAdministrator()
        .geo.getStaticMap({ lat: 50, long: 20, zoom: 0, width: 1 })
    assert.deepEqual([...new Uint8Array(result)], [0, 255, 17])
})

test("placement-test optimistic concurrency distinguishes null, zero, and omission", async () => {
    const values: Array<string | null> = []
    const client = clientWithFetch(async (input, init) => {
        const url = new URL(String(input))
        values.push(url.searchParams.get("old_value"))
        assert.equal(url.searchParams.get("new_value"), "0")
        assert.equal(init?.method, "POST")
        return Response.json({})
    })
    const admin = client.asAdministrator()
    await admin.plctests.updateResult({ testId: 1, userId: 0, newValue: 0, oldValue: null })
    await admin.plctests.updateResult({ testId: 1, userId: 0, newValue: 0, oldValue: 0 })
    await admin.plctests.updateResult({ testId: 1, userId: 0, newValue: 0 })
    assert.deepEqual(values, ["null", "0", null])
    await assert.rejects(
        () =>
            client.withAccessToken({ token: "access", secret: "s" }).plctests.updateResult({
                testId: 1,
                userId: 0,
                newValue: 0,
            }),
        UsosAuthenticationError,
    )
})

test("survey answer objects are JSON encoded once and preserve null comments", async () => {
    const answers = { question: { answers: ["a", "b"], comment: null } }
    const client = clientWithFetch(async (input, init) => {
        const url = new URL(String(input))
        assert.equal(url.pathname, "/services/surveys/fill_out2")
        assert.deepEqual(JSON.parse(url.searchParams.get("answers")!), answers)
        assert.equal(url.searchParams.get("comment"), "null")
        assert.equal(init?.method, "POST")
        assert.match((init?.headers as Headers).get("Authorization")!, /oauth_token="access"/)
        return Response.json({})
    })
    await client.withAccessToken({ token: "access", secret: "s" }).surveys.fillOut2({
        surveyId: "survey",
        answers,
        comment: null,
    })
})

test("XML documents and JSON-encoded formatted statistics use their distinct decoders", async () => {
    const client = clientWithFetch(async (input) => {
        const url = new URL(String(input))
        if (url.pathname === "/services/adm_documents/get_upd") {
            assert.equal(url.searchParams.get("adm_document_id"), "doc")
            return new Response("<UPD>ąć</UPD>", { headers: { "Content-Type": "application/xml" } })
        }
        return Response.json("calls | runtime\n1 | 0.1")
    })
    assert.equal(
        await client
            .withAccessToken({ token: "access", secret: "s" })
            .admDocuments.getUpd({ admDocumentId: "doc" }),
        "<UPD>ąć</UPD>",
    )
    assert.equal(await client.asAdministrator().apistlog.getFormatted(), "calls | runtime\n1 | 0.1")
})

test("algorithm failures and attendance dry-run results remain observable HTTP 200 values", async () => {
    const failure = {
        error: {
            error: "algorithm_error",
            reason: "algorithm_parse_error",
            message: "invalid",
            line: 1,
        },
    }
    const client = clientWithFetch(async (input) => {
        const url = new URL(String(input))
        return Response.json(
            url.pathname.endsWith("test_algorithm") ? failure : { lists_number: 3 },
        )
    }).withAccessToken({ token: "access", secret: "s" })
    assert.deepEqual(
        await client.crstests.testAlgorithm({ nodeId: 1, algorithm: "invalid" }),
        failure,
    )
    assert.deepEqual(
        await client.attendance.createFromTimetable2({
            courseUnitId: "unit",
            groupNumbers: [1, 2],
            defaultMode: "hybrid",
            dryRun: true,
        }),
        { lists_number: 3 },
    )
})
