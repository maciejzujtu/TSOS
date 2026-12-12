import type { SuccessResponse } from "@/types/common"
import type { RequestExecutor } from "@/core/requester"
import { blobboxEndpoints } from "@/services/blobbox/endpoints"
import type * as T from "@/services/blobbox/types"

export class BlobboxService {
    public constructor(private readonly request: RequestExecutor) {}

    public async getBlob(options: T.BlobboxBlobOptions): Promise<T.BlobboxBlob> {
        return await this.request.request(blobboxEndpoints.blob, {
            params: {
                blob_id: options.blobId,
                fields: options.fields,
            },
        })
    }

    public async getBlobs(
        options: T.BlobboxBlobsOptions,
    ): Promise<Record<string, T.BlobboxBlob | null>> {
        if (options.blobIds.length > 500) {
            throw new RangeError("blob_ids accepts at most 500 entries")
        }
        return await this.request.request(blobboxEndpoints.blobs, {
            params: {
                blob_ids: options.blobIds,
                fields: options.fields,
            },
        })
    }

    public async chmod(options: T.BlobboxChmodOptions): Promise<SuccessResponse> {
        if (
            typeof options.minAge === "number" &&
            (!Number.isInteger(options.minAge) || options.minAge < 0)
        ) {
            throw new RangeError("minAge must be a nonnegative integer or a documented sentinel")
        }
        if (
            typeof options.maxAge === "number" &&
            (!Number.isInteger(options.maxAge) || options.maxAge < 0)
        ) {
            throw new RangeError("maxAge must be a nonnegative integer or a documented sentinel")
        }
        return await this.request.request(blobboxEndpoints.chmod, {
            params: {
                blob_id: options.blobId,
                read_access: options.readAccess,
                min_age: options.minAge,
                max_age: options.maxAge,
            },
        })
    }

    public async getConsumerUsage(
        options: T.BlobboxConsumerOptions = {},
    ): Promise<T.BlobboxStorageUsage> {
        return await this.request.request(blobboxEndpoints.consumer, {
            params: {
                fields: options.fields,
            },
        })
    }

    public async deleteBlobs(options: T.BlobboxDeleteOptions): Promise<T.BlobboxDeletedBlobs> {
        if (options.blobIds.length > 500) {
            throw new RangeError("blob_ids accepts at most 500 entries")
        }
        return await this.request.request(blobboxEndpoints.delete, {
            params: {
                blob_ids: options.blobIds,
            },
        })
    }

    public async getContents(options: T.BlobboxGetOptions): Promise<ArrayBuffer> {
        return await this.request.request(blobboxEndpoints.get, {
            params: {
                blob_id: options.blobId,
            },
        })
    }

    /** @beta */
    public async inspectBlob(options: T.BlobboxInspectBlobOptions): Promise<T.BlobboxInspection> {
        return await this.request.request(blobboxEndpoints.inspectBlob, {
            params: {
                blob_id: options.blobId,
            },
        })
    }

    public async put(options: T.BlobboxPutOptions): Promise<T.BlobboxCreatedBlob> {
        if (
            typeof options.minAge === "number" &&
            (!Number.isInteger(options.minAge) || options.minAge < 0)
        ) {
            throw new RangeError("minAge must be a nonnegative integer or a documented sentinel")
        }
        if (
            typeof options.maxAge === "number" &&
            (!Number.isInteger(options.maxAge) || options.maxAge < 0)
        ) {
            throw new RangeError("maxAge must be a nonnegative integer or a documented sentinel")
        }
        const body = new FormData()
        const filename =
            options.filename ??
            (typeof File !== "undefined" && options.data instanceof File
                ? options.data.name
                : "upload")
        body.append("data", options.data, filename)
        return await this.request.request(blobboxEndpoints.put, {
            params: {
                read_access: options.readAccess,
                min_age: options.minAge,
                max_age: options.maxAge,
            },
            body,
            token: options.accessToken,
        })
    }

    public async putBase64(options: T.BlobboxPutBase64Options): Promise<T.BlobboxCreatedBlob> {
        if (
            typeof options.minAge === "number" &&
            (!Number.isInteger(options.minAge) || options.minAge < 0)
        ) {
            throw new RangeError("minAge must be a nonnegative integer or a documented sentinel")
        }
        if (
            typeof options.maxAge === "number" &&
            (!Number.isInteger(options.maxAge) || options.maxAge < 0)
        ) {
            throw new RangeError("maxAge must be a nonnegative integer or a documented sentinel")
        }
        return await this.request.request(blobboxEndpoints.putBase64, {
            params: {
                data: options.data,
                read_access: options.readAccess,
                min_age: options.minAge,
                max_age: options.maxAge,
            },
            token: options.accessToken,
        })
    }

    public async putSha1(options: T.BlobboxPutSha1Options): Promise<T.BlobboxCreatedBlob> {
        if (
            typeof options.minAge === "number" &&
            (!Number.isInteger(options.minAge) || options.minAge < 0)
        ) {
            throw new RangeError("minAge must be a nonnegative integer or a documented sentinel")
        }
        if (
            typeof options.maxAge === "number" &&
            (!Number.isInteger(options.maxAge) || options.maxAge < 0)
        ) {
            throw new RangeError("maxAge must be a nonnegative integer or a documented sentinel")
        }
        return await this.request.request(blobboxEndpoints.putSha1, {
            params: {
                sha1: options.sha1,
                datasize: options.datasize,
                read_access: options.readAccess,
                min_age: options.minAge,
                max_age: options.maxAge,
            },
            token: options.accessToken,
        })
    }

    public async putText(options: T.BlobboxPutTextOptions): Promise<T.BlobboxCreatedBlob> {
        if (
            typeof options.minAge === "number" &&
            (!Number.isInteger(options.minAge) || options.minAge < 0)
        ) {
            throw new RangeError("minAge must be a nonnegative integer or a documented sentinel")
        }
        if (
            typeof options.maxAge === "number" &&
            (!Number.isInteger(options.maxAge) || options.maxAge < 0)
        ) {
            throw new RangeError("maxAge must be a nonnegative integer or a documented sentinel")
        }
        return await this.request.request(blobboxEndpoints.putText, {
            params: {
                data: options.data,
                read_access: options.readAccess,
                min_age: options.minAge,
                max_age: options.maxAge,
            },
            token: options.accessToken,
        })
    }

    public async putUnsigned(options: T.BlobboxPutUnsignedOptions): Promise<SuccessResponse> {
        const body = new FormData()
        const filename =
            options.filename ??
            (typeof File !== "undefined" && options.data instanceof File
                ? options.data.name
                : "upload")
        body.append("data", options.data, filename)
        return await this.request.request(blobboxEndpoints.putUnsigned, {
            body,
        })
    }

    public async getUserUsage(options: T.BlobboxUserOptions): Promise<T.BlobboxStorageUsage> {
        return await this.request.request(blobboxEndpoints.user, {
            params: {
                user_id: options.userId,
                fields: options.fields,
            },
        })
    }

    public async getUsersUsage(
        options: T.BlobboxUsersOptions,
    ): Promise<Record<string, T.BlobboxStorageUsage | null>> {
        if (options.userIds.length > 500) {
            throw new RangeError("user_ids accepts at most 500 entries")
        }
        return await this.request.request(blobboxEndpoints.users, {
            params: {
                user_ids: options.userIds,
                fields: options.fields,
            },
        })
    }

    public async getAllUsersUsage(
        options: T.BlobboxUsersAllOptions = {},
    ): Promise<Record<string, T.BlobboxStorageUsage | null>> {
        return await this.request.request(blobboxEndpoints.usersAll, {
            params: {
                fields: options.fields,
            },
        })
    }
}
