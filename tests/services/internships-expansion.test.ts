import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { InternshipsService, internshipsEndpoints } from "@/services/internships/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("internships expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new InternshipsService(request)
    await service.createCompany({
        namePl: "item-1",
        country: "item-1",
        nameEn: "item-1",
        nip: "item-1",
        parentCompanyId: "item-1",
        www: "item-1",
        email: "item-1",
        street: "item-1",
        buildingNumber: "item-1",
        apartmentNumber: "item-1",
        postalCode: "item-1",
        foreignPostalCode: "item-1",
        city: "item-1",
        phoneNumber: "item-1",
        facId: "item-1",
    })
    await service.updateCompany({
        companyId: "item-1",
        namePl: "item-1",
        nameEn: "item-1",
        nip: "item-1",
        parentCompanyId: "item-1",
        www: "item-1",
        email: "item-1",
        street: "item-1",
        buildingNumber: "item-1",
        apartmentNumber: "item-1",
        postalCode: "item-1",
        foreignPostalCode: "item-1",
        city: "item-1",
        country: "item-1",
        phoneNumber: "item-1",
    })

    const expected = JSON.parse(
        await readFile(new URL("../fixtures/internships-expansion.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(internshipsEndpoints)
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
