import type { AccessTokenCredentials } from "@/core/auth"
import type { LangDict, UsosId } from "@/types/common"
import type {
    InstaddrAddress,
    InstaddrCreatedAddress,
    InstaddrDeletedAddresses,
    InstaddrEmptyResult,
    InstaddrAddressFields,
    InstaddrAddressPrimaryFields,
} from "@/services/instaddr/models"

export interface InstaddrAllParams {
    fields?: readonly InstaddrAddressPrimaryFields[]
}

export interface InstaddrAllOptions {
    fields?: readonly InstaddrAddressPrimaryFields[]
    accessToken?: AccessTokenCredentials
}

export type InstaddrAllResult = InstaddrAddress[]

export interface InstaddrCreateParams {
    name: LangDict
    email: string
    fac_id: string
}

export interface InstaddrCreateOptions {
    name: LangDict
    email: string
    facId: string
    accessToken?: AccessTokenCredentials
}

export type InstaddrCreateResult = InstaddrCreatedAddress

export interface InstaddrDeleteParams {
    inst_address_ids: readonly UsosId[]
}

export interface InstaddrDeleteOptions {
    instAddressIds: readonly UsosId[]
    accessToken?: AccessTokenCredentials
}

export type InstaddrDeleteResult = InstaddrDeletedAddresses

export interface InstaddrInstAddressParams {
    inst_address_id: UsosId
    fields?: readonly InstaddrAddressFields[]
}

export interface InstaddrInstAddressOptions {
    instAddressId: UsosId
    fields?: readonly InstaddrAddressFields[]
    accessToken?: AccessTokenCredentials
}

export type InstaddrInstAddressResult = InstaddrAddress

export interface InstaddrInstAddressesParams {
    inst_address_ids: readonly UsosId[]
    fields?: readonly InstaddrAddressFields[]
}

export interface InstaddrInstAddressesOptions {
    instAddressIds: readonly UsosId[]
    fields?: readonly InstaddrAddressFields[]
    accessToken?: AccessTokenCredentials
}

export type InstaddrInstAddressesResult = Record<string, InstaddrAddress | null>

export interface InstaddrUpdateParams {
    inst_address_id: UsosId
    name: LangDict
}

export interface InstaddrUpdateOptions {
    instAddressId: UsosId
    name: LangDict
    accessToken?: AccessTokenCredentials
}

export type InstaddrUpdateResult = InstaddrEmptyResult

export interface InstaddrUpdateUserParams {
    user_id: UsosId
    inst_address_ids: readonly UsosId[]
}

export interface InstaddrUpdateUserOptions {
    userId: UsosId
    instAddressIds: readonly UsosId[]
    accessToken?: AccessTokenCredentials
}

export type InstaddrUpdateUserResult = InstaddrEmptyResult

export interface InstaddrUserParams {
    fields?: readonly InstaddrAddressPrimaryFields[]
    user_id?: UsosId
}

export interface InstaddrUserOptions {
    fields?: readonly InstaddrAddressPrimaryFields[]
    userId?: UsosId
    accessToken?: AccessTokenCredentials
}

export type InstaddrUserResult = InstaddrAddress[]

export type * from "@/services/instaddr/models"
