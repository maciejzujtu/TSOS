import type { SuccessResponse } from "@/types/common"
import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/blobbox/types"

export interface BlobboxEndpoints {
    blob: EndpointDefinition<T.BlobboxBlobParams, T.BlobboxBlob>
    blobs: EndpointDefinition<T.BlobboxBlobsParams, Record<string, T.BlobboxBlob | null>>
    chmod: EndpointDefinition<T.BlobboxChmodParams, SuccessResponse>
    consumer: EndpointDefinition<T.BlobboxConsumerParams, T.BlobboxStorageUsage>
    delete: EndpointDefinition<T.BlobboxDeleteParams, T.BlobboxDeletedBlobs>
    get: EndpointDefinition<T.BlobboxGetParams, ArrayBuffer>
    inspectBlob: EndpointDefinition<T.BlobboxInspectBlobParams, T.BlobboxInspection>
    put: EndpointDefinition<T.BlobboxPutParams, T.BlobboxCreatedBlob>
    putBase64: EndpointDefinition<T.BlobboxPutBase64Params, T.BlobboxCreatedBlob>
    putSha1: EndpointDefinition<T.BlobboxPutSha1Params, T.BlobboxCreatedBlob>
    putText: EndpointDefinition<T.BlobboxPutTextParams, T.BlobboxCreatedBlob>
    putUnsigned: EndpointDefinition<T.BlobboxPutUnsignedParams, SuccessResponse>
    user: EndpointDefinition<T.BlobboxUserParams, T.BlobboxStorageUsage>
    users: EndpointDefinition<T.BlobboxUsersParams, Record<string, T.BlobboxStorageUsage | null>>
    usersAll: EndpointDefinition<
        T.BlobboxUsersAllParams,
        Record<string, T.BlobboxStorageUsage | null>
    >
}

export const blobboxEndpoints: BlobboxEndpoints = {
    blob: {
        path: "services/blobbox/blob",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    blobs: {
        path: "services/blobbox/blobs",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    chmod: {
        path: "services/blobbox/chmod",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    consumer: {
        path: "services/blobbox/consumer",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    delete: {
        path: "services/blobbox/delete",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    get: {
        path: "services/blobbox/get",
        method: "GET",
        response: "arrayBuffer",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: false,
        },
    },
    inspectBlob: {
        path: "services/blobbox/inspect_blob",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "ignored",
            sslRequired: false,
        },
    },
    put: {
        path: "services/blobbox/put",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            administrativeOnly: true,
            sslRequired: true,
        },
    },
    putBase64: {
        path: "services/blobbox/put_base64",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    putSha1: {
        path: "services/blobbox/put_sha1",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    putText: {
        path: "services/blobbox/put_text",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    putUnsigned: {
        path: "services/blobbox/put_unsigned",
        method: "POST",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    user: {
        path: "services/blobbox/user",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    users: {
        path: "services/blobbox/users",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    usersAll: {
        path: "services/blobbox/users_all",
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
