import assert from "node:assert/strict"
import test from "node:test"
import { readFileSync } from "node:fs"
import { MailclientService, mailclientEndpoints } from "@/services/mailclient/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("MailclientService dispatches every reviewed endpoint with its wire parameters", async () => {
    const request = new MockRequestExecutor()
    const service = new MailclientService(request)
    const token = { token: "access", secret: "access-secret" }
    await service.getAttachment({ attachmentId: "sample", fields: ["id"], accessToken: token })
    await service.getAttachments({
        attachmentIds: ["one", "two"],
        fields: ["id"],
        accessToken: token,
    })
    await service.getCaseCategory({ caseCategoryId: "sample", fields: ["id"], accessToken: token })
    await service.getCaseCategories({ activeOnly: false, fields: ["id"], accessToken: token })
    await service.copyMessage({ messageId: "sample", accessToken: token })
    await service.createAndSendMessage({
        subject: "sample",
        content: "sample",
        lang: "en",
        primaryGroupIds: ["one", "two"],
        customGroupIds: ["one", "two"],
        userIds: ["one", "two"],
        emails: ["one", "two"],
        sendSummary: false,
        sendToMyself: false,
        contentFormat: "html",
        accessToken: token,
    })
    await service.createMessage({
        subject: "sample",
        fromInstAddressId: null,
        content: "sample",
        contentFormat: "html",
        sendSummary: false,
        sendToMyself: false,
        attachmentsLifetime: 2,
        accessToken: token,
    })
    await service.deleteAttachments({ attachmentIds: ["one", "two"], accessToken: token })
    await service.deleteMessages({ messageIds: ["one", "two"], accessToken: token })
    await service.getMessage({ messageId: "sample", fields: ["id"], accessToken: token })
    await service.getMessageAddressLimit({ accessToken: token })
    await service.getMessages({ messageIds: ["one", "two"], fields: ["id"], accessToken: token })
    await service.putAttachment({
        messageId: "sample",
        data: new Blob(["attachment"], { type: "text/plain" }),
        filename: "attachment.txt",
        contentType: "sample",
        description: "sample",
        accessToken: token,
    })
    await service.getRecipients({
        messageId: "sample",
        fields: ["email", "status"],
        accessToken: token,
    })
    await service.getRecipientsGroup({
        messageId: "sample",
        fields: ["emails"],
        accessToken: token,
    })
    await service.refreshRecipients({
        messageId: "sample",
        emailSource: "alt_preferred",
        accessToken: token,
    })
    await service.retrySendMessage({ messageId: "sample", lang: "en", accessToken: token })
    await service.sendMessage({ messageId: "sample", lang: "en", accessToken: token })
    await service.updateAttachment({
        attachmentId: "sample",
        description: "sample",
        accessToken: token,
    })
    await service.updateMessage({
        messageId: "sample",
        subject: "sample",
        fromInstAddressId: null,
        content: "sample",
        contentFormat: "html",
        sendSummary: false,
        sendToMyself: false,
        attachmentsLifetime: 2,
        accessToken: token,
    })
    await service.updateRecipientsGroup({
        messageId: "sample",
        primaryGroupIds: ["one", "two"],
        customGroupIds: ["one", "two"],
        userIds: ["one", "two"],
        emails: ["one", "two"],
        strict: false,
        accessToken: token,
    })
    await service.getUserMessages({
        fields: ["id"],
        status: ["draft", "error"],
        accessToken: token,
    })

    assert.deepEqual(request.calls, [
        {
            path: "services/mailclient/attachment",
            params: { attachment_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/attachments",
            params: { attachment_ids: ["one", "two"], fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/case_category",
            params: { case_category_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/cases_categories",
            params: { active_only: false, fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/copy_message",
            params: { message_id: "sample" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/create_and_send_message",
            params: {
                subject: "sample",
                content: "sample",
                lang: "en",
                primary_group_ids: ["one", "two"],
                custom_group_ids: ["one", "two"],
                user_ids: ["one", "two"],
                emails: ["one", "two"],
                send_summary: false,
                send_to_myself: false,
                content_format: "html",
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/create_message",
            params: {
                subject: "sample",
                from_inst_address_id: "null",
                content: "sample",
                content_format: "html",
                send_summary: false,
                send_to_myself: false,
                attachments_lifetime: 2,
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/delete_attachments",
            params: { attachment_ids: ["one", "two"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/delete_messages",
            params: { message_ids: ["one", "two"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/message",
            params: { message_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/message_address_limit",
            params: undefined,
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/messages",
            params: { message_ids: ["one", "two"], fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/put_attachment",
            params: {
                message_id: "sample",
                filename: "attachment.txt",
                content_type: "sample",
                description: "sample",
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/recipients",
            params: { message_id: "sample", fields: ["email", "status"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/recipients_group",
            params: { message_id: "sample", fields: ["emails"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/refresh_recipients",
            params: { message_id: "sample", email_source: "alt_preferred" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/retry_send_message",
            params: { message_id: "sample", lang: "en" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/send_message",
            params: { message_id: "sample", lang: "en" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/update_attachment",
            params: { attachment_id: "sample", description: "sample" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/update_message",
            params: {
                message_id: "sample",
                subject: "sample",
                from_inst_address_id: "null",
                content: "sample",
                content_format: "html",
                send_summary: false,
                send_to_myself: false,
                attachments_lifetime: 2,
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/update_recipients_group",
            params: {
                message_id: "sample",
                primary_group_ids: ["one", "two"],
                custom_group_ids: ["one", "two"],
                user_ids: ["one", "two"],
                emails: ["one", "two"],
                strict: false,
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/mailclient/user",
            params: { fields: ["id"], status: ["draft", "error"] },
            token: token,
            oauthCallback: undefined,
        },
    ])
})

test("MailclientService matches reviewed UJ authentication and transport metadata", () => {
    const fixture = JSON.parse(
        readFileSync(new URL("../fixtures/mailclient-contracts.json", import.meta.url), "utf8"),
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
    assert.equal(Object.keys(mailclientEndpoints).length, fixture.length)
    for (const expected of fixture) {
        const endpoint = Object.values(mailclientEndpoints).find(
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

test("mailclient attachments preserve bytes and explicit null address clears are serialized", async () => {
    const { HttpRequester } = await import("@/core/requester")
    const sent: { url: URL; init: RequestInit }[] = []
    const request = new HttpRequester({
        baseUrl: "https://apps.usos.uj.edu.pl",
        auth: {
            kind: "user",
            consumer: { key: "consumer", secret: "secret" },
            accessToken: { token: "context-token", secret: "token-secret" },
        },
        fetch: async (input, init = {}) => {
            sent.push({ url: new URL(input instanceof Request ? input.url : input), init })
            return Response.json({ attachment_id: "attachment" })
        },
    })
    const service = new MailclientService(request)
    await service.putAttachment({
        messageId: 7,
        data: new Blob([new Uint8Array([255, 0, 1])], { type: "application/octet-stream" }),
        filename: "document.bin",
        description: "",
    })
    assert.equal(sent[0]?.url.searchParams.get("description"), "")
    assert.equal(sent[0]?.url.searchParams.get("message_id"), "7")
    assert.equal(sent[0]?.init.method, "POST")
    assert.ok(sent[0]?.init.body instanceof FormData)
    const file = sent[0].init.body.get("data")
    assert.ok(file instanceof File)
    assert.equal(file.name, "document.bin")
    assert.deepEqual([...new Uint8Array(await file.arrayBuffer())], [255, 0, 1])
    await service.updateMessage({ messageId: 7, fromInstAddressId: null, sendSummary: false })
    assert.equal(sent[1]?.url.searchParams.get("from_inst_address_id"), "null")
    assert.equal(sent[1]?.url.searchParams.get("send_summary"), "false")
    await service.updateMessage({ messageId: 7 })
    assert.equal(sent[2]?.url.searchParams.has("from_inst_address_id"), false)
})

test("mailclient keeps defaults server-side and permits clearing recipient lists", async () => {
    const request = new MockRequestExecutor()
    const service = new MailclientService(request)
    await service.createMessage()
    await service.updateRecipientsGroup({ messageId: 0, userIds: [], emails: [], strict: false })
    assert.equal(request.calls[0]?.params !== undefined, true)
    assert.equal((request.calls[0]?.params as { subject?: string }).subject, undefined)
    assert.deepEqual(request.calls[1]?.params, {
        message_id: 0,
        primary_group_ids: undefined,
        custom_group_ids: undefined,
        user_ids: [],
        emails: [],
        strict: false,
    })
    await assert.rejects(() => service.createMessage({ subject: "x".repeat(201) }), RangeError)
    await assert.rejects(
        () =>
            service.putAttachment({
                messageId: 1,
                data: new Blob(["x"]),
                filename: "x".repeat(101),
            }),
        RangeError,
    )
    assert.equal(request.calls.length, 2)
})
