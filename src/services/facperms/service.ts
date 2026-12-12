import type { RequestExecutor } from "@/core/requester"
import { facpermsEndpoints } from "@/services/facperms/endpoints"
import type * as T from "@/services/facperms/types"

/** @beta */
export class FacpermsService {
    public constructor(private readonly request: RequestExecutor) {}

    public async delete(options: T.FacpermsDeleteOptions): Promise<T.FacpermsDeleteResult> {
        return await this.request.request(facpermsEndpoints.delete, {
            params: {
                fpclass_id: options.fpclassId,
                user_id: options.userId,
                fac_id: options.facId,
            },
        })
    }

    public async getEffectiveFacultyIds(
        options: T.FacpermsEffectiveFacIdsOptions,
    ): Promise<T.FacpermsEffectiveFacIdsResult> {
        return await this.request.request(facpermsEndpoints.effectiveFacIds, {
            params: {
                fpclass_id: options.fpclassId,
                user_id: options.userId,
            },
        })
    }

    public async getPermissionClass(
        options: T.FacpermsFpclassOptions,
    ): Promise<T.FacpermsFpclassResult> {
        return await this.request.request(facpermsEndpoints.fpclass, {
            params: {
                fpclass_id: options.fpclassId,
                fields: options.fields,
            },
        })
    }

    public async getPermissionClassIndex(
        options: T.FacpermsFpclassIndexOptions,
    ): Promise<T.FacpermsFpclassIndexResult> {
        return await this.request.request(facpermsEndpoints.fpclassIndex, {
            params: {
                fields: options.fields,
            },
        })
    }

    public async getPermissionClasses(
        options: T.FacpermsFpclassesOptions,
    ): Promise<T.FacpermsFpclassesResult> {
        return await this.request.request(facpermsEndpoints.fpclasses, {
            params: {
                fpclass_ids: options.fpclassIds,
                fields: options.fields,
            },
        })
    }

    public async hasFacultyPermission(
        options: T.FacpermsHasFacpermOptions,
    ): Promise<T.FacpermsHasFacpermResult> {
        return await this.request.request(facpermsEndpoints.hasFacperm, {
            params: {
                fpclass_id: options.fpclassId,
                faculty_id: options.facultyId,
            },
            token: options.accessToken,
        })
    }

    public async replace(options: T.FacpermsReplaceOptions): Promise<T.FacpermsReplaceResult> {
        return await this.request.request(facpermsEndpoints.replace, {
            params: {
                fpclass_id: options.fpclassId,
                user_id: options.userId,
                fac_id: options.facId,
                with_subfaculties: options.withSubfaculties,
                auto_remove_redundant: options.autoRemoveRedundant,
            },
        })
    }

    public async getSelect(options: T.FacpermsSelectOptions): Promise<T.FacpermsSelectResult> {
        return await this.request.request(facpermsEndpoints.select, {
            params: {
                fields: options.fields,
                fpclass_ids: options.fpclassIds,
                user_ids: options.userIds,
                fac_ids: options.facIds,
            },
        })
    }
}
