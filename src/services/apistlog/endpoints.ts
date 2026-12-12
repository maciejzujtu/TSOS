import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/apistlog/types"

export interface ApistlogEndpoints {
    raw: EndpointDefinition<T.ApistlogRawParams, T.ApistlogRawResult>
    formatted: EndpointDefinition<T.ApistlogFormattedParams, T.ApistlogFormattedResult>
}

export const apistlogEndpoints: ApistlogEndpoints = {
    raw: {
        path: "services/apistlog/raw",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    formatted: {
        path: "services/apistlog/formatted",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
}
