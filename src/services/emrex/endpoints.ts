import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/emrex/types"

export interface EmrexEndpoints {
    deleteElmo: EndpointDefinition<T.EmrexDeleteElmoParams, T.EmrexDeleteResult>
    getElmo: EndpointDefinition<T.EmrexGetElmoParams, string>
    putElmo: EndpointDefinition<T.EmrexPutElmoParams, T.EmrexStoredElmo>
    saveAsDocument: EndpointDefinition<T.EmrexSaveAsDocumentParams, T.EmrexDocument>
}

export const emrexEndpoints: EmrexEndpoints = {
    deleteElmo: {
        path: "services/emrex/delete_elmo",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    getElmo: {
        path: "services/emrex/get_elmo",
        method: "GET",
        response: "text",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    putElmo: {
        path: "services/emrex/put_elmo",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    saveAsDocument: {
        path: "services/emrex/save_as_document",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
}
