import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/geo/types"

export interface GeoEndpoints {
    building: EndpointDefinition<T.GeoBuildingParams, T.GeoBuildingResult>
    building2: EndpointDefinition<T.GeoBuilding2Params, T.GeoBuilding2Result>
    buildingIndex: EndpointDefinition<T.GeoBuildingIndexParams, T.GeoBuildingIndexResult>
    buildings: EndpointDefinition<T.GeoBuildingsParams, T.GeoBuildingsResult>
    buildings2: EndpointDefinition<T.GeoBuildings2Params, T.GeoBuildings2Result>
    room: EndpointDefinition<T.GeoRoomParams, T.GeoRoomResult>
    rooms: EndpointDefinition<T.GeoRoomsParams, T.GeoRoomsResult>
    staticmap: EndpointDefinition<T.GeoStaticmapParams, T.GeoStaticmapResult>
}

export const geoEndpoints: GeoEndpoints = {
    building: {
        path: "services/geo/building",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    building2: {
        path: "services/geo/building2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    buildingIndex: {
        path: "services/geo/building_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    buildings: {
        path: "services/geo/buildings",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    buildings2: {
        path: "services/geo/buildings2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    room: {
        path: "services/geo/room",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "optional",
            sslRequired: false,
        },
    },
    rooms: {
        path: "services/geo/rooms",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "optional",
            sslRequired: false,
        },
    },
    staticmap: {
        path: "services/geo/staticmap",
        method: "GET",
        response: "arrayBuffer",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
}
