import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/prgroups/types"

export interface PrgroupsEndpoints {
    admin: EndpointDefinition<T.PrgroupsAdminParams, T.PrgroupsAdminResult>
    autoAssignUsers: EndpointDefinition<
        T.PrgroupsAutoAssignUsersParams,
        T.PrgroupsAutoAssignUsersResult
    >
    createDescriptor: EndpointDefinition<
        T.PrgroupsCreateDescriptorParams,
        T.PrgroupsCreateDescriptorResult
    >
    deleteDescriptors: EndpointDefinition<
        T.PrgroupsDeleteDescriptorsParams,
        T.PrgroupsDeleteDescriptorsResult
    >
    descriptor: EndpointDefinition<T.PrgroupsDescriptorParams, T.PrgroupsDescriptorResult>
    descriptors: EndpointDefinition<T.PrgroupsDescriptorsParams, T.PrgroupsDescriptorsResult>
    descriptorsAll: EndpointDefinition<
        T.PrgroupsDescriptorsAllParams,
        T.PrgroupsDescriptorsAllResult
    >
    primaryGroup: EndpointDefinition<T.PrgroupsPrimaryGroupParams, T.PrgroupsPrimaryGroupResult>
    primaryGroups: EndpointDefinition<T.PrgroupsPrimaryGroupsParams, T.PrgroupsPrimaryGroupsResult>
    schema: EndpointDefinition<T.PrgroupsSchemaParams, T.PrgroupsSchemaResult>
    updateDescriptor: EndpointDefinition<
        T.PrgroupsUpdateDescriptorParams,
        T.PrgroupsUpdateDescriptorResult
    >
    updateUser: EndpointDefinition<T.PrgroupsUpdateUserParams, T.PrgroupsUpdateUserResult>
    user: EndpointDefinition<T.PrgroupsUserParams, T.PrgroupsUserResult>
}

export const prgroupsEndpoints: PrgroupsEndpoints = {
    admin: {
        path: "services/prgroups/admin",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["studies"],
        },
    },
    autoAssignUsers: {
        path: "services/prgroups/auto_assign_users",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    createDescriptor: {
        path: "services/prgroups/create_descriptor",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    deleteDescriptors: {
        path: "services/prgroups/delete_descriptors",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    descriptor: {
        path: "services/prgroups/descriptor",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    descriptors: {
        path: "services/prgroups/descriptors",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    descriptorsAll: {
        path: "services/prgroups/descriptors_all",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    primaryGroup: {
        path: "services/prgroups/primary_group",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["studies"],
        },
    },
    primaryGroups: {
        path: "services/prgroups/primary_groups",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["studies"],
        },
    },
    schema: {
        path: "services/prgroups/schema",
        method: "GET",
        response: "text",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    updateDescriptor: {
        path: "services/prgroups/update_descriptor",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    updateUser: {
        path: "services/prgroups/update_user",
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
        path: "services/prgroups/user",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["studies"],
        },
    },
}
