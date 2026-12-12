import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"
import type { PitDeclaration, PitUser } from "@/services/pit/types/models"

export type PitDeclarationFields = keyof PitDeclaration | `user[${string}]`

export type PitUserFields = keyof PitUser | `pits[${string}]`

export interface PitFetchPdfParams {
    id: UsosId
}

export interface PitFetchPdfOptions {
    id: UsosId
    accessToken?: AccessTokenCredentials
}

export interface PitPitParams {
    id: UsosId
    fields: readonly PitDeclarationFields[]
}

export interface PitPitOptions {
    id: UsosId
    fields: readonly PitDeclarationFields[]
    accessToken?: AccessTokenCredentials
}

export interface PitUserParams {
    fields: readonly PitUserFields[]
}

export interface PitUserOptions {
    fields: readonly PitUserFields[]
    accessToken?: AccessTokenCredentials
}
