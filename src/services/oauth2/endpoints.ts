import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/oauth2/types"

export interface OAuth2Endpoints {
    impersonatedToken: EndpointDefinition<T.OAuth2ImpersonatedTokenParams, T.OAuth2IssuedToken>
}

export const oauth2Endpoints: OAuth2Endpoints = {
    impersonatedToken: {
        path: "services/oauth2/impersonated_token",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
}
