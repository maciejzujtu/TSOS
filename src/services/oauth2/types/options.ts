import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"

export interface OAuth2ImpersonatedTokenParams {
    scopes: readonly string[]
    user_id?: UsosId
}

export interface OAuth2ImpersonatedTokenOptions {
    scopes: readonly string[]
    userId?: UsosId
    accessToken?: AccessTokenCredentials
}
