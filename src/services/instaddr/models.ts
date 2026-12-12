import type { Faculty } from "@/services/fac/types"
import type { User } from "@/services/users/types"
import type { LangDict, UsosId } from "@/types/common"

export interface InstaddrAddress {
    id?: UsosId
    name?: LangDict
    email?: string
    faculty?: Faculty
    assigned_users?: User[]
}

export interface InstaddrCreatedAddress {
    inst_address_id: UsosId
}

export interface InstaddrDeletedAddresses {
    matched: UsosId[]
}

export type InstaddrEmptyResult = Record<string, never>
export type InstaddrAddressPrimaryFields =
    Exclude<keyof InstaddrAddress, "assigned_users"> | `faculty[${string}]`

export type InstaddrAddressFields =
    keyof InstaddrAddress | `${"faculty" | "assigned_users"}[${string}]`
