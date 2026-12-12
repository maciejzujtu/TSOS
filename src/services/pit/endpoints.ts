import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/pit/types"

export interface PitEndpoints {
    fetchPdf: EndpointDefinition<T.PitFetchPdfParams, ArrayBuffer>
    pit: EndpointDefinition<T.PitPitParams, T.PitDeclaration>
    user: EndpointDefinition<T.PitUserParams, T.PitUser>
}

export const pitEndpoints: PitEndpoints = {
    fetchPdf: {
        path: "services/pit/fetch_pdf",
        method: "GET",
        response: "arrayBuffer",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    pit: {
        path: "services/pit/pit",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    user: {
        path: "services/pit/user",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
}
