import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"
import type {
    FacpermsPermissionClass,
    FacpermsPermissionRow,
    FacpermsMutationResult,
    FacpermsPermissionClassFields,
    FacpermsPermissionRowFields,
} from "@/services/facperms/models"

export interface FacpermsDeleteParams {
    fpclass_id: string
    user_id: UsosId
    fac_id: string
}

export interface FacpermsDeleteOptions {
    fpclassId: string
    userId: UsosId
    facId: string
}

export type FacpermsDeleteResult = FacpermsMutationResult

export interface FacpermsEffectiveFacIdsParams {
    fpclass_id: string
    user_id: UsosId
}

export interface FacpermsEffectiveFacIdsOptions {
    fpclassId: string
    userId: UsosId
}

export type FacpermsEffectiveFacIdsResult = string[]

export interface FacpermsFpclassParams {
    fpclass_id: string
    fields: readonly FacpermsPermissionClassFields[]
}

export interface FacpermsFpclassOptions {
    fpclassId: string
    fields: readonly FacpermsPermissionClassFields[]
}

export type FacpermsFpclassResult = FacpermsPermissionClass

export interface FacpermsFpclassIndexParams {
    fields: readonly FacpermsPermissionClassFields[]
}

export interface FacpermsFpclassIndexOptions {
    fields: readonly FacpermsPermissionClassFields[]
}

export type FacpermsFpclassIndexResult = FacpermsPermissionClass[]

export interface FacpermsFpclassesParams {
    fpclass_ids: readonly string[]
    fields: readonly FacpermsPermissionClassFields[]
}

export interface FacpermsFpclassesOptions {
    fpclassIds: readonly string[]
    fields: readonly FacpermsPermissionClassFields[]
}

export type FacpermsFpclassesResult = Record<string, FacpermsPermissionClass>

export interface FacpermsHasFacpermParams {
    fpclass_id: string
    faculty_id?: string
}

export interface FacpermsHasFacpermOptions {
    fpclassId: string
    facultyId?: string
    accessToken?: AccessTokenCredentials
}

export type FacpermsHasFacpermResult = boolean

export interface FacpermsReplaceParams {
    fpclass_id: string
    user_id: UsosId
    fac_id: string
    with_subfaculties: boolean
    auto_remove_redundant?: boolean
}

export interface FacpermsReplaceOptions {
    fpclassId: string
    userId: UsosId
    facId: string
    withSubfaculties: boolean
    autoRemoveRedundant?: boolean
}

export type FacpermsReplaceResult = FacpermsMutationResult

export interface FacpermsSelectParams {
    fields: readonly FacpermsPermissionRowFields[]
    fpclass_ids?: readonly string[]
    user_ids?: readonly UsosId[]
    fac_ids?: readonly string[]
}

export interface FacpermsSelectOptions {
    fields: readonly FacpermsPermissionRowFields[]
    fpclassIds?: readonly string[]
    userIds?: readonly UsosId[]
    facIds?: readonly string[]
}

export type FacpermsSelectResult = FacpermsPermissionRow[]

export type * from "@/services/facperms/models"
