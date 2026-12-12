import type { RequestExecutor } from "@/core/requester"
import { csgroupsEndpoints } from "@/services/csgroups/endpoints"
import type * as T from "@/services/csgroups/types"

export class CsgroupsService {
    public constructor(private readonly request: RequestExecutor) {}

    /** @beta */
    public async create(options: T.CsgroupsCreateOptions): Promise<T.CsgroupsCreateResult> {
        if (options.name !== undefined && options.name.length > 100) {
            throw new RangeError("custom group name must not exceed 100 characters")
        }
        return await this.request.request(csgroupsEndpoints.create, {
            params: {
                name: options.name,
                primary_group_ids: options.primaryGroupIds,
                custom_group_ids: options.customGroupIds,
                user_ids: options.userIds,
                emails: options.emails,
                strict: options.strict,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getCustomGroup(
        options: T.CsgroupsCustomGroupOptions,
    ): Promise<T.CsgroupsCustomGroupResult> {
        return await this.request.request(csgroupsEndpoints.customGroup, {
            params: {
                custom_group_id: options.customGroupId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getCustomGroups(
        options: T.CsgroupsCustomGroupsOptions,
    ): Promise<T.CsgroupsCustomGroupsResult> {
        return await this.request.request(csgroupsEndpoints.customGroups, {
            params: {
                custom_group_ids: options.customGroupIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async delete(options: T.CsgroupsDeleteOptions): Promise<T.CsgroupsDeleteResult> {
        return await this.request.request(csgroupsEndpoints.delete, {
            params: {
                custom_group_ids: options.customGroupIds,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async update(options: T.CsgroupsUpdateOptions): Promise<T.CsgroupsUpdateResult> {
        if (options.name !== undefined && options.name.length > 100) {
            throw new RangeError("custom group name must not exceed 100 characters")
        }
        return await this.request.request(csgroupsEndpoints.update, {
            params: {
                custom_group_id: options.customGroupId,
                name: options.name,
                primary_group_ids: options.primaryGroupIds,
                custom_group_ids: options.customGroupIds,
                user_ids: options.userIds,
                emails: options.emails,
                strict: options.strict,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getUser(options: T.CsgroupsUserOptions = {}): Promise<T.CsgroupsUserResult> {
        return await this.request.request(csgroupsEndpoints.user, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }
}
