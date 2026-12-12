import assert from "node:assert/strict"
import test from "node:test"
import { readFileSync } from "node:fs"
import { MailingService, mailingEndpoints } from "@/services/mailing/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("MailingService dispatches every reviewed endpoint with its wire parameters", async () => {
    const request = new MockRequestExecutor()
    const service = new MailingService(request)
    const token = { token: "access", secret: "access-secret" }
    await service.checkMessageStatus({ messageId: "sample" })
    await service.checkMessagesStatus({ messageIds: ["one", "two"] })
    await service.sendSimpleByTemplate({
        subjectTemplate: "sample",
        contentTemplate: "sample",
        recipients: [{ email: "reader@example.edu", vars: { name: "Żółć", count: 2 } }],
        fromName: "sample",
        fromEmail: "sample",
        sendSummaryTo: "sample",
        lang: "en",
    })
    await service.sendSimpleMessage({
        subject: "sample",
        content: "sample",
        recipients: ["one", "two"],
        fromName: "sample",
        contentFormat: "html",
        fromEmail: "sample",
        sendSummaryTo: "sample",
        lang: "en",
    })
    await service.sendSimpleMessages({
        paramSets: [
            {
                subject: "Subject",
                content: "Body",
                recipients: "one@example.edu|two@example.edu",
                content_format: "plain",
            },
        ],
    })
    await service.getSystemStatus({})

    assert.deepEqual(request.calls, [
        {
            path: "services/mailing/check_message_status",
            params: { message_id: "sample" },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/mailing/check_messages_status",
            params: { message_ids: ["one", "two"] },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/mailing/send_simple_by_template",
            params: {
                subject_template: "sample",
                content_template: "sample",
                recipients: '[{"email":"reader@example.edu","vars":{"name":"Żółć","count":2}}]',
                from_name: "sample",
                from_email: "sample",
                send_summary_to: "sample",
                lang: "en",
            },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/mailing/send_simple_message",
            params: {
                subject: "sample",
                content: "sample",
                recipients: ["one", "two"],
                from_name: "sample",
                content_format: "html",
                from_email: "sample",
                send_summary_to: "sample",
                lang: "en",
            },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/mailing/send_simple_messages",
            params: {
                param_sets:
                    '[{"subject":"Subject","content":"Body","recipients":"one@example.edu|two@example.edu","content_format":"plain"}]',
            },
            token: undefined,
            oauthCallback: undefined,
        },
        {
            path: "services/mailing/system_status",
            params: undefined,
            token: undefined,
            oauthCallback: undefined,
        },
    ])
})

test("MailingService matches reviewed UJ authentication and transport metadata", () => {
    const fixture = JSON.parse(
        readFileSync(new URL("../fixtures/mailing-contracts.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        http: string
        response: string
        consumer: string
        token: string
        admin: boolean
        https: boolean
        scopes: string[]
    }>
    assert.equal(Object.keys(mailingEndpoints).length, fixture.length)
    for (const expected of fixture) {
        const endpoint = Object.values(mailingEndpoints).find(
            (value) => value.path === expected.path,
        )
        assert.ok(endpoint, expected.path)
        assert.equal(endpoint.method, expected.http, expected.path)
        assert.equal(endpoint.response, expected.response, expected.path)
        assert.equal(endpoint.auth.consumer, expected.consumer, expected.path)
        assert.equal(endpoint.auth.token, expected.token, expected.path)
        assert.equal(endpoint.auth.administrativeOnly ?? false, expected.admin, expected.path)
        assert.equal(endpoint.auth.sslRequired, expected.https, expected.path)
        assert.deepEqual(endpoint.auth.scopes ?? [], expected.scopes, expected.path)
    }
})

test("mailing sends JSON batches as one parameter and does not retry rejected mutations", async () => {
    const { HttpRequester } = await import("@/core/requester")
    const { UsosApiError } = await import("@/core/errors")
    const requests: URL[] = []
    const service = new MailingService(
        new HttpRequester({
            baseUrl: "https://apps.usos.uj.edu.pl",
            auth: { kind: "admin", consumer: { key: "consumer", secret: "secret" } },
            fetch: async (input, init) => {
                const url = new URL(input instanceof Request ? input.url : input)
                requests.push(url)
                assert.equal(init?.method, "POST")
                if (url.pathname.endsWith("send_simple_messages"))
                    return Response.json(["queued", false])
                return new Response("rejected", { status: 503 })
            },
        }),
    )
    const paramSets = [
        { subject: "Hi", content: "ą|b", recipients: "one@example.edu|two@example.edu" },
    ]
    assert.deepEqual(await service.sendSimpleMessages({ paramSets }), ["queued", false])
    assert.deepEqual(JSON.parse(requests[0]?.searchParams.get("param_sets") ?? ""), paramSets)
    assert.equal(requests[0]?.searchParams.get("param_sets")?.includes("[object Object]"), false)
    await assert.rejects(
        () =>
            service.sendSimpleMessage({
                subject: "Hi",
                content: "Body",
                recipients: ["reader@example.edu"],
            }),
        UsosApiError,
    )
    assert.equal(requests.length, 2)
})
