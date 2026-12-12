import type { SuccessResponse } from "@/types/common"
import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/fileshare/types"

export interface FileshareEndpoints {
    createLink: EndpointDefinition<T.FileshareCreateLinkParams, T.FileshareLink>
    parseLink: EndpointDefinition<T.FileshareParseLinkParams, T.FileshareParsedLink>
    set404: EndpointDefinition<T.FileshareSet404Params, SuccessResponse>
}

export const fileshareEndpoints: FileshareEndpoints = {
    createLink: {
        path: "services/fileshare/create_link",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    parseLink: {
        path: "services/fileshare/parse_link",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    set404: {
        path: "services/fileshare/set_404",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
}
