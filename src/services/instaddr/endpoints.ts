import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/instaddr/types"

export interface InstaddrEndpoints {
    all: EndpointDefinition<T.InstaddrAllParams, T.InstaddrAllResult>
    create: EndpointDefinition<T.InstaddrCreateParams, T.InstaddrCreateResult>
    delete: EndpointDefinition<T.InstaddrDeleteParams, T.InstaddrDeleteResult>
    instAddress: EndpointDefinition<T.InstaddrInstAddressParams, T.InstaddrInstAddressResult>
    instAddresses: EndpointDefinition<T.InstaddrInstAddressesParams, T.InstaddrInstAddressesResult>
    update: EndpointDefinition<T.InstaddrUpdateParams, T.InstaddrUpdateResult>
    updateUser: EndpointDefinition<T.InstaddrUpdateUserParams, T.InstaddrUpdateUserResult>
    user: EndpointDefinition<T.InstaddrUserParams, T.InstaddrUserResult>
}

export const instaddrEndpoints: InstaddrEndpoints = {
    all: {
        path: "services/instaddr/all",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    create: {
        path: "services/instaddr/create",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    delete: {
        path: "services/instaddr/delete",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    instAddress: {
        path: "services/instaddr/inst_address",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    instAddresses: {
        path: "services/instaddr/inst_addresses",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    update: {
        path: "services/instaddr/update",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    updateUser: {
        path: "services/instaddr/update_user",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    user: {
        path: "services/instaddr/user",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
}
