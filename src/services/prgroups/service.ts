import type { RequestExecutor } from "@/core/requester"
import { prgroupsEndpoints } from "@/services/prgroups/endpoints"
import type * as T from "@/services/prgroups/types"

/** @beta */
export class PrgroupsService {
    public constructor(private readonly request: RequestExecutor) {}

    public async getAdminGroups(
        options: T.PrgroupsAdminOptions = {},
    ): Promise<T.PrgroupsAdminResult> {
        return await this.request.request(prgroupsEndpoints.admin, {
            params: {
                user_id: options.userId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async autoAssignUsers(
        options: T.PrgroupsAutoAssignUsersOptions,
    ): Promise<T.PrgroupsAutoAssignUsersResult> {
        return await this.request.request(prgroupsEndpoints.autoAssignUsers, {
            params: {
                descriptor_id: options.descriptorId,
            },
        })
    }

    public async createDescriptor(
        options: T.PrgroupsCreateDescriptorOptions,
    ): Promise<T.PrgroupsCreateDescriptorResult> {
        return await this.request.request(prgroupsEndpoints.createDescriptor, {
            params: {
                source: options.source,
                dry_run: options.dryRun,
            },
        })
    }

    public async deleteDescriptors(
        options: T.PrgroupsDeleteDescriptorsOptions,
    ): Promise<T.PrgroupsDeleteDescriptorsResult> {
        return await this.request.request(prgroupsEndpoints.deleteDescriptors, {
            params: {
                descriptor_ids: options.descriptorIds,
            },
        })
    }

    public async getDescriptor(
        options: T.PrgroupsDescriptorOptions,
    ): Promise<T.PrgroupsDescriptorResult> {
        return await this.request.request(prgroupsEndpoints.descriptor, {
            params: {
                descriptor_id: options.descriptorId,
                fields: options.fields,
            },
        })
    }

    public async getDescriptors(
        options: T.PrgroupsDescriptorsOptions,
    ): Promise<T.PrgroupsDescriptorsResult> {
        return await this.request.request(prgroupsEndpoints.descriptors, {
            params: {
                descriptor_ids: options.descriptorIds,
                fields: options.fields,
            },
        })
    }

    public async getAllDescriptors(
        options: T.PrgroupsDescriptorsAllOptions = {},
    ): Promise<T.PrgroupsDescriptorsAllResult> {
        return await this.request.request(prgroupsEndpoints.descriptorsAll, {
            params: {
                fields: options.fields,
            },
        })
    }

    public async getPrimaryGroup(
        options: T.PrgroupsPrimaryGroupOptions,
    ): Promise<T.PrgroupsPrimaryGroupResult> {
        return await this.request.request(prgroupsEndpoints.primaryGroup, {
            params: {
                primary_group_id: options.primaryGroupId,
                user_id: options.userId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getPrimaryGroups(
        options: T.PrgroupsPrimaryGroupsOptions,
    ): Promise<T.PrgroupsPrimaryGroupsResult> {
        return await this.request.request(prgroupsEndpoints.primaryGroups, {
            params: {
                primary_group_ids: options.primaryGroupIds,
                user_id: options.userId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** Returns the descriptor XML Schema as text. */
    public async getSchema(): Promise<T.PrgroupsSchemaResult> {
        return await this.request.request(prgroupsEndpoints.schema)
    }

    public async updateDescriptor(
        options: T.PrgroupsUpdateDescriptorOptions,
    ): Promise<T.PrgroupsUpdateDescriptorResult> {
        return await this.request.request(prgroupsEndpoints.updateDescriptor, {
            params: {
                descriptor_id: options.descriptorId,
                source: options.source,
                dry_run: options.dryRun,
            },
        })
    }

    public async updateUser(
        options: T.PrgroupsUpdateUserOptions,
    ): Promise<T.PrgroupsUpdateUserResult> {
        return await this.request.request(prgroupsEndpoints.updateUser, {
            params: {
                user_id: options.userId,
                primary_group_ids: options.primaryGroupIds,
            },
            token: options.accessToken,
        })
    }

    public async getUserGroups(options: T.PrgroupsUserOptions = {}): Promise<T.PrgroupsUserResult> {
        return await this.request.request(prgroupsEndpoints.user, {
            params: {
                user_id: options.userId,
                fields: options.fields,
                access: options.access,
            },
            token: options.accessToken,
        })
    }
}
