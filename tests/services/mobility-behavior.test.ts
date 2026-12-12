import assert from "node:assert/strict"
import test from "node:test"

import { HttpRequester } from "@/core/requester"
import { MobilityService } from "@/services/mobility/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("Mobility validates dependent and paginated options without dispatch", async () => {
    const request = new MockRequestExecutor()
    const service = new MobilityService(request)

    await assert.rejects(() => service.createComponent({ versionId: 1 }), TypeError)
    await assert.rejects(() => service.getCoordinatorMobilities({ page: 1 }), TypeError)
    await assert.rejects(() => service.getCoordinatorMobilities({ perPage: 0 }), RangeError)
    await assert.rejects(
        () => service.getCoordinatorMobilities({ page: 1.5, perPage: 20 }),
        RangeError,
    )
    assert.equal(request.calls.length, 0)

    await service.createComponent({ versionId: 1, copyFrom: 0 })
    await service.createDraft({ laId: 1, copyFromFinalVersion: false })
    assert.deepEqual(request.calls[0]?.params, {
        version_id: 1,
        copy_from: 0,
        type: undefined,
        la_table: undefined,
        course_id: undefined,
        points_type_id: undefined,
        points_count: undefined,
        los_id: undefined,
        los_code: undefined,
        course_name: undefined,
        loi_id: undefined,
        courses_time: undefined,
        ects_credits: undefined,
        recognition_conditions: undefined,
        short_description: undefined,
        changes_description: undefined,
        added_reason_id: undefined,
        fields: undefined,
    })
    assert.equal(
        (request.calls[1]?.params as { copy_from_final_version: boolean }).copy_from_final_version,
        false,
    )
})

test("Mobility preserves PDF bytes and serializes nested selectors", async () => {
    const sent: URL[] = []
    const request = new HttpRequester({
        baseUrl: "https://apps.usos.uj.edu.pl",
        auth: {
            kind: "user",
            consumer: { key: "consumer", secret: "secret" },
            accessToken: { token: "access", secret: "access-secret" },
        },
        fetch: async (input, init) => {
            const url = new URL(input instanceof Request ? input.url : input)
            sent.push(url)
            if (url.pathname.endsWith("fetch_pdf")) {
                assert.equal((init?.headers as Headers).get("Accept"), "*/*")
                return new Response(new Uint8Array([37, 80, 68, 70, 0, 255]))
            }
            return Response.json({ id: 8, user: { first_name: "Example" } })
        },
    })
    const service = new MobilityService(request)

    const bytes = await service.fetchPdf({ mobilityId: 8 })
    assert.deepEqual([...new Uint8Array(bytes)], [37, 80, 68, 70, 0, 255])
    await service.getMobility({ id: 8, fields: ["id", "user[first_name]"] })
    assert.equal(sent[1]?.searchParams.get("fields"), "id|user[first_name]")
})
