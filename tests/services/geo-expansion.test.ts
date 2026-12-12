import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { GeoService, geoEndpoints } from "@/services/geo/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("geo expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new GeoService(request)
    await service.getBuilding({ buildingId: "item-1", fields: ["id"] })
    await service.getBuilding2({ buildingId: "item-1", langpref: "pl", fields: ["id"] })
    await service.getBuildingIndex({ fields: ["id"], facIds: ["1", "2"] })
    await service.getBuildings({ buildingIds: ["1", "2"], fields: ["id"] })
    await service.getBuildings2({ buildingIds: ["1", "2"], langpref: "pl", fields: ["id"] })
    await service.getRoom({
        roomId: "item-1",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getRooms({
        roomIds: ["1", "2"],
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getStaticMap({ lat: 50.0, long: 20.0, zoom: 0, width: 1, height: 800 })

    const expected = JSON.parse(
        await readFile(new URL("../fixtures/geo-expansion.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(geoEndpoints)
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
