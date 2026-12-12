import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/facperms/types"

export interface FacpermsEndpoints {
    delete: EndpointDefinition<T.FacpermsDeleteParams, T.FacpermsDeleteResult>
    effectiveFacIds: EndpointDefinition<
        T.FacpermsEffectiveFacIdsParams,
        T.FacpermsEffectiveFacIdsResult
    >
    fpclass: EndpointDefinition<T.FacpermsFpclassParams, T.FacpermsFpclassResult>
    fpclassIndex: EndpointDefinition<T.FacpermsFpclassIndexParams, T.FacpermsFpclassIndexResult>
    fpclasses: EndpointDefinition<T.FacpermsFpclassesParams, T.FacpermsFpclassesResult>
    hasFacperm: EndpointDefinition<T.FacpermsHasFacpermParams, T.FacpermsHasFacpermResult>
    replace: EndpointDefinition<T.FacpermsReplaceParams, T.FacpermsReplaceResult>
    select: EndpointDefinition<T.FacpermsSelectParams, T.FacpermsSelectResult>
}

export const facpermsEndpoints: FacpermsEndpoints = {
    delete: {
        path: "services/facperms/delete",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    effectiveFacIds: {
        path: "services/facperms/effective_fac_ids",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    fpclass: {
        path: "services/facperms/fpclass",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: false,
        },
    },
    fpclassIndex: {
        path: "services/facperms/fpclass_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: false,
        },
    },
    fpclasses: {
        path: "services/facperms/fpclasses",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: false,
        },
    },
    hasFacperm: {
        path: "services/facperms/has_facperm",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    replace: {
        path: "services/facperms/replace",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    select: {
        path: "services/facperms/select",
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
