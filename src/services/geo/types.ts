import type { AccessTokenCredentials } from "@/core/auth"
import type { LangDict, Language, UsosId } from "@/types/common"

import type { Faculty } from "@/services/fac/types"
import type { User } from "@/services/users/types"
import type { PhoneNumber } from "@/services/phones/types"

export interface GeoLocation {
    long: number
    lat: number
}

export interface LegacyBuilding {
    id?: UsosId
    name?: string
    location?: null
}

export type BuildingMapSize =
    "100x100" | "200x200" | "300x300" | "400x200" | "600x300" | "800x400" | "1000x250"

export interface Building {
    id?: UsosId
    name?: LangDict
    profile_url?: string
    postal_address?: string | null
    campus_name?: LangDict | null
    erp_id?: string | null
    hr_id?: string | null
    location?: GeoLocation | null
    marker_style?: { color?: string }
    phone_numbers?: string[]
    static_map_urls?: Partial<Record<BuildingMapSize, string | null>>
    photo_urls?: { screen?: string | null }
    related_faculties?: Faculty[]
    all_phone_numbers?: PhoneNumber[]
    rooms?: GeoRoom[]
}

export interface RoomAttribute {
    id: UsosId
    description: LangDict
    count: number | null
}

export interface GeoRoom {
    id?: UsosId
    number?: string
    building_id?: UsosId
    building_name?: LangDict
    building?: Building
    type?: "D" | "P"
    capacity?: number | null
    attributes?: RoomAttribute[]
    staff?: User[]
}

export type LegacyBuildingFields = keyof LegacyBuilding
export type BuildingPrimaryFields =
    | Exclude<keyof Building, "related_faculties" | "all_phone_numbers" | "rooms">
    | `static_map_urls[${string}]`
    | `photo_urls[${string}]`

export type BuildingFields =
    | keyof Building
    | `static_map_urls[${string}]`
    | `photo_urls[${string}]`
    | `related_faculties[${string}]`
    | `rooms[${string}]`
    | `all_phone_numbers[${string}]`
export type GeoRoomFields = keyof GeoRoom | `building[${string}]` | `staff[${string}]`

export interface GeoBuildingParams {
    building_id: UsosId
    fields?: readonly LegacyBuildingFields[]
}

export interface GeoBuildingOptions {
    buildingId: UsosId
    fields?: readonly LegacyBuildingFields[]
}

export type GeoBuildingResult = LegacyBuilding

export interface GeoBuilding2Params {
    building_id: UsosId
    langpref?: Language
    fields?: readonly BuildingFields[]
}

export interface GeoBuilding2Options {
    buildingId: UsosId
    langpref?: Language
    fields?: readonly BuildingFields[]
}

export type GeoBuilding2Result = Building

export interface GeoBuildingIndexParams {
    fields?: readonly BuildingPrimaryFields[]
    fac_ids?: readonly string[]
}

export interface GeoBuildingIndexOptions {
    fields?: readonly BuildingPrimaryFields[]
    facIds?: readonly string[]
}

export type GeoBuildingIndexResult = Building[]

export interface GeoBuildingsParams {
    building_ids: readonly UsosId[]
    fields?: readonly LegacyBuildingFields[]
}

export interface GeoBuildingsOptions {
    buildingIds: readonly UsosId[]
    fields?: readonly LegacyBuildingFields[]
}

export type GeoBuildingsResult = Record<string, LegacyBuilding>

export interface GeoBuildings2Params {
    building_ids: readonly UsosId[]
    langpref?: Language
    fields?: readonly BuildingFields[]
}

export interface GeoBuildings2Options {
    buildingIds: readonly UsosId[]
    langpref?: Language
    fields?: readonly BuildingFields[]
}

export type GeoBuildings2Result = Record<string, Building>

export interface GeoRoomParams {
    room_id: UsosId
    fields?: readonly GeoRoomFields[]
}

export interface GeoRoomOptions {
    roomId: UsosId
    fields?: readonly GeoRoomFields[]
    accessToken?: AccessTokenCredentials
}

export type GeoRoomResult = GeoRoom

export interface GeoRoomsParams {
    room_ids: readonly UsosId[]
    fields?: readonly GeoRoomFields[]
}

export interface GeoRoomsOptions {
    roomIds: readonly UsosId[]
    fields?: readonly GeoRoomFields[]
    accessToken?: AccessTokenCredentials
}

export type GeoRoomsResult = Record<string, GeoRoom>

export interface GeoStaticmapParams {
    lat: number
    long: number
    zoom?: number
    width?: number
    height?: number
}

export interface GeoStaticmapOptions {
    lat: number
    long: number
    zoom?: number
    width?: number
    height?: number
}

export type GeoStaticmapResult = ArrayBuffer
