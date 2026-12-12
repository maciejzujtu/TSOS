import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { SurveysService, surveysEndpoints } from "@/services/surveys/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("surveys expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new SurveysService(request)
    await service.fillOut({
        surveyId: "item-1",
        answers: { q: "a" },
        comment: "item-1",
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getSurvey({
        surveyId: "item-1",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getSurveys({
        surveyIds: ["1", "2"],
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getSurveysAboutMe({
        termIds: ["1", "2"],
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getSurveysToFill({
        includeFilledOut: false,
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.fillOut2({
        surveyId: "item-1",
        answers: { q: { answers: ["a"], comment: null } },
        comment: "item-1",
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getSurvey2({
        surveyId: "item-1",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getSurveys2({
        surveyIds: ["1", "2"],
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getSurveysAboutMe2({
        termIds: ["1", "2"],
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getSurveysToFill2({
        includeFilledOut: false,
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })

    const expected = JSON.parse(
        await readFile(new URL("../fixtures/surveys-expansion.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(surveysEndpoints)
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
