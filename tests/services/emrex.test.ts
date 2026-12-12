import assert from "node:assert/strict"
import test from "node:test"

import { EmrexService, emrexEndpoints } from "@/services/emrex/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("Emrex maps every documented endpoint and argument", async () => {
    const request = new MockRequestExecutor()
    const service = new EmrexService(request)
    const token = { token: "access", secret: "access-secret" }

    await service.deleteElmo({ blobId: "value-blob_id" })
    await service.getElmo({ blobId: "value-blob_id" })
    await service.putElmo({ elmo: "value-elmo" })
    await service.saveAsDocument({
        blobId: "value-blob_id",
        signature: "value-signature",
        releaseDate: "value-release_date",
        description: "value-description",
        accessToken: token,
    })

    const calls = request.calls.map((call) => ({
        path: call.path,
        params: Object.fromEntries(
            Object.entries(call.params ?? {}).filter(([, value]) => value !== undefined),
        ),
        ...(call.token === undefined ? {} : { token: call.token }),
    }))
    assert.deepEqual(calls, [
        {
            path: "services/emrex/delete_elmo",
            params: {
                blob_id: "value-blob_id",
            },
        },
        {
            path: "services/emrex/get_elmo",
            params: {
                blob_id: "value-blob_id",
            },
        },
        {
            path: "services/emrex/put_elmo",
            params: {
                elmo: "value-elmo",
            },
        },
        {
            path: "services/emrex/save_as_document",
            params: {
                blob_id: "value-blob_id",
                signature: "value-signature",
                release_date: "value-release_date",
                description: "value-description",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
    ])
})

test("Emrex preserves reviewed endpoint authentication contracts", () => {
    const contracts = {
        deleteElmo: {
            path: "services/emrex/delete_elmo",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        getElmo: {
            path: "services/emrex/get_elmo",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        putElmo: {
            path: "services/emrex/put_elmo",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        saveAsDocument: {
            path: "services/emrex/save_as_document",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
    }
    for (const [name, expected] of Object.entries(contracts)) {
        const endpoint = emrexEndpoints[name as keyof typeof emrexEndpoints]
        assert.equal(endpoint.path, expected.path)
        assert.deepEqual(endpoint.auth, expected.auth)
    }
})
