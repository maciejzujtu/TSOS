import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/csgroups/types"

export interface CsgroupsEndpoints {
    create: EndpointDefinition<T.CsgroupsCreateParams, T.CsgroupsCreateResult>
    customGroup: EndpointDefinition<T.CsgroupsCustomGroupParams, T.CsgroupsCustomGroupResult>
    customGroups: EndpointDefinition<T.CsgroupsCustomGroupsParams, T.CsgroupsCustomGroupsResult>
    delete: EndpointDefinition<T.CsgroupsDeleteParams, T.CsgroupsDeleteResult>
    update: EndpointDefinition<T.CsgroupsUpdateParams, T.CsgroupsUpdateResult>
    user: EndpointDefinition<T.CsgroupsUserParams, T.CsgroupsUserResult>
}

export const csgroupsEndpoints: CsgroupsEndpoints = {
    create: {
        path: "services/csgroups/create",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["studies", "mailclient"],
        },
    },
    customGroup: {
        path: "services/csgroups/custom_group",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["studies", "mailclient"],
        },
    },
    customGroups: {
        path: "services/csgroups/custom_groups",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["studies", "mailclient"],
        },
    },
    delete: {
        path: "services/csgroups/delete",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["studies", "mailclient"],
        },
    },
    update: {
        path: "services/csgroups/update",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["studies", "mailclient"],
        },
    },
    user: {
        path: "services/csgroups/user",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["studies", "mailclient"],
        },
    },
}
