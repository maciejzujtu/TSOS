import type { RequestExecutor } from "@/core/requester"
import { instaddrEndpoints } from "@/services/instaddr/endpoints"
import type * as T from "@/services/instaddr/types"

/** @beta */
export class InstaddrService {
    public constructor(private readonly request: RequestExecutor) {}

    /** The current installation rejects user Tokens for this administrative operation. */
    public async getAllAddresses(options: T.InstaddrAllOptions = {}): Promise<T.InstaddrAllResult> {
        return await this.request.request(instaddrEndpoints.all, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** The current installation rejects user Tokens for this administrative operation. */
    public async create(options: T.InstaddrCreateOptions): Promise<T.InstaddrCreateResult> {
        return await this.request.request(instaddrEndpoints.create, {
            params: {
                name: options.name,
                email: options.email,
                fac_id: options.facId,
            },
            token: options.accessToken,
        })
    }

    /** The current installation rejects user Tokens for this administrative operation. */
    public async delete(options: T.InstaddrDeleteOptions): Promise<T.InstaddrDeleteResult> {
        return await this.request.request(instaddrEndpoints.delete, {
            params: {
                inst_address_ids: options.instAddressIds,
            },
            token: options.accessToken,
        })
    }

    public async getAddress(
        options: T.InstaddrInstAddressOptions,
    ): Promise<T.InstaddrInstAddressResult> {
        return await this.request.request(instaddrEndpoints.instAddress, {
            params: {
                inst_address_id: options.instAddressId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getAddresses(
        options: T.InstaddrInstAddressesOptions,
    ): Promise<T.InstaddrInstAddressesResult> {
        return await this.request.request(instaddrEndpoints.instAddresses, {
            params: {
                inst_address_ids: options.instAddressIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** The current installation rejects user Tokens for this administrative operation. */
    public async update(options: T.InstaddrUpdateOptions): Promise<T.InstaddrUpdateResult> {
        return await this.request.request(instaddrEndpoints.update, {
            params: {
                inst_address_id: options.instAddressId,
                name: options.name,
            },
            token: options.accessToken,
        })
    }

    /** The current installation rejects user Tokens for this administrative operation. */
    public async updateUser(
        options: T.InstaddrUpdateUserOptions,
    ): Promise<T.InstaddrUpdateUserResult> {
        return await this.request.request(instaddrEndpoints.updateUser, {
            params: {
                user_id: options.userId,
                inst_address_ids: options.instAddressIds,
            },
            token: options.accessToken,
        })
    }

    public async getUserAddresses(
        options: T.InstaddrUserOptions = {},
    ): Promise<T.InstaddrUserResult> {
        return await this.request.request(instaddrEndpoints.user, {
            params: {
                fields: options.fields,
                user_id: options.userId,
            },
            token: options.accessToken,
        })
    }
}
