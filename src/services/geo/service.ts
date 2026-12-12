import type { RequestExecutor } from "@/core/requester"
import { geoEndpoints } from "@/services/geo/endpoints"
import type * as T from "@/services/geo/types"

export class GeoService {
    public constructor(private readonly request: RequestExecutor) {}

    /** @deprecated Use services/geo/building2. */
    public async getBuilding(options: T.GeoBuildingOptions): Promise<T.GeoBuildingResult> {
        return await this.request.request(geoEndpoints.building, {
            params: {
                building_id: options.buildingId,
                fields: options.fields,
            },
        })
    }

    public async getBuilding2(options: T.GeoBuilding2Options): Promise<T.GeoBuilding2Result> {
        return await this.request.request(geoEndpoints.building2, {
            params: {
                building_id: options.buildingId,
                langpref: options.langpref,
                fields: options.fields,
            },
        })
    }

    public async getBuildingIndex(
        options: T.GeoBuildingIndexOptions = {},
    ): Promise<T.GeoBuildingIndexResult> {
        return await this.request.request(geoEndpoints.buildingIndex, {
            params: {
                fields: options.fields,
                fac_ids: options.facIds,
            },
        })
    }

    /** @deprecated Use services/geo/buildings2. */
    public async getBuildings(options: T.GeoBuildingsOptions): Promise<T.GeoBuildingsResult> {
        return await this.request.request(geoEndpoints.buildings, {
            params: {
                building_ids: options.buildingIds,
                fields: options.fields,
            },
        })
    }

    public async getBuildings2(options: T.GeoBuildings2Options): Promise<T.GeoBuildings2Result> {
        return await this.request.request(geoEndpoints.buildings2, {
            params: {
                building_ids: options.buildingIds,
                langpref: options.langpref,
                fields: options.fields,
            },
        })
    }

    public async getRoom(options: T.GeoRoomOptions): Promise<T.GeoRoomResult> {
        return await this.request.request(geoEndpoints.room, {
            params: {
                room_id: options.roomId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getRooms(options: T.GeoRoomsOptions): Promise<T.GeoRoomsResult> {
        return await this.request.request(geoEndpoints.rooms, {
            params: {
                room_ids: options.roomIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getStaticMap(options: T.GeoStaticmapOptions): Promise<T.GeoStaticmapResult> {
        for (const [name, value, min, max] of [
            ["latitude", options.lat, -90, 90],
            ["longitude", options.long, -180, 180],
            ["zoom", options.zoom, 0, 18],
            ["width", options.width, 1, 800],
            ["height", options.height, 1, 800],
        ] as const) {
            if (value !== undefined && (!Number.isFinite(value) || value < min || value > max)) {
                throw new RangeError(`${name} must be between ${min} and ${max}`)
            }
        }
        for (const value of [options.zoom, options.width, options.height]) {
            if (value !== undefined && !Number.isInteger(value)) {
                throw new RangeError("map zoom and dimensions must be integers")
            }
        }
        return await this.request.request(geoEndpoints.staticmap, {
            params: {
                lat: options.lat,
                long: options.long,
                zoom: options.zoom,
                width: options.width,
                height: options.height,
            },
        })
    }
}
