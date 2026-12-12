import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"
import type {
    PrgroupsAccess,
    PrgroupsPrimaryGroup,
    PrgroupsDescriptor,
    PrgroupsCreatedDescriptor,
    PrgroupsDeletedDescriptors,
    PrgroupsEmptyResult,
    PrgroupsPrimaryGroupFields,
    PrgroupsDescriptorFields,
    PrgroupsDescriptorPrimaryFields,
    PrgroupsPrimaryGroupPrimaryFields,
} from "@/services/prgroups/types/models"

export interface PrgroupsAdminParams {
    user_id?: UsosId
    fields?: readonly PrgroupsPrimaryGroupFields[]
}

export interface PrgroupsAdminOptions {
    userId?: UsosId
    fields?: readonly PrgroupsPrimaryGroupFields[]
    accessToken?: AccessTokenCredentials
}

export type PrgroupsAdminResult = PrgroupsPrimaryGroup[]

export interface PrgroupsAutoAssignUsersParams {
    descriptor_id: string
}

export interface PrgroupsAutoAssignUsersOptions {
    descriptorId: string
}

export type PrgroupsAutoAssignUsersResult = PrgroupsEmptyResult

export interface PrgroupsCreateDescriptorParams {
    source: string
    dry_run?: boolean
}

export interface PrgroupsCreateDescriptorOptions {
    source: string
    dryRun?: boolean
}

export type PrgroupsCreateDescriptorResult = PrgroupsCreatedDescriptor

export interface PrgroupsDeleteDescriptorsParams {
    descriptor_ids: readonly string[]
}

export interface PrgroupsDeleteDescriptorsOptions {
    descriptorIds: readonly string[]
}

export type PrgroupsDeleteDescriptorsResult = PrgroupsDeletedDescriptors

export interface PrgroupsDescriptorParams {
    descriptor_id: string
    fields?: readonly PrgroupsDescriptorFields[]
}

export interface PrgroupsDescriptorOptions {
    descriptorId: string
    fields?: readonly PrgroupsDescriptorFields[]
}

export type PrgroupsDescriptorResult = PrgroupsDescriptor

export interface PrgroupsDescriptorsParams {
    descriptor_ids: readonly string[]
    fields?: readonly PrgroupsDescriptorPrimaryFields[]
}

export interface PrgroupsDescriptorsOptions {
    descriptorIds: readonly string[]
    fields?: readonly PrgroupsDescriptorPrimaryFields[]
}

export type PrgroupsDescriptorsResult = Record<string, PrgroupsDescriptor | null>

export interface PrgroupsDescriptorsAllParams {
    fields?: readonly PrgroupsDescriptorPrimaryFields[]
}

export interface PrgroupsDescriptorsAllOptions {
    fields?: readonly PrgroupsDescriptorPrimaryFields[]
}

export type PrgroupsDescriptorsAllResult = PrgroupsDescriptor[]

export interface PrgroupsPrimaryGroupParams {
    primary_group_id: string
    user_id?: UsosId
    fields?: readonly PrgroupsPrimaryGroupFields[]
}

export interface PrgroupsPrimaryGroupOptions {
    primaryGroupId: string
    userId?: UsosId
    fields?: readonly PrgroupsPrimaryGroupFields[]
    accessToken?: AccessTokenCredentials
}

export type PrgroupsPrimaryGroupResult = PrgroupsPrimaryGroup

export interface PrgroupsPrimaryGroupsParams {
    primary_group_ids: readonly string[]
    user_id?: UsosId
    fields?: readonly PrgroupsPrimaryGroupFields[]
}

export interface PrgroupsPrimaryGroupsOptions {
    primaryGroupIds: readonly string[]
    userId?: UsosId
    fields?: readonly PrgroupsPrimaryGroupFields[]
    accessToken?: AccessTokenCredentials
}

export type PrgroupsPrimaryGroupsResult = Record<string, PrgroupsPrimaryGroup | null>

export type PrgroupsSchemaParams = Record<string, never>

export type PrgroupsSchemaOptions = Record<string, never>

export type PrgroupsSchemaResult = string

export interface PrgroupsUpdateDescriptorParams {
    descriptor_id: string
    source: string
    dry_run?: boolean
}

export interface PrgroupsUpdateDescriptorOptions {
    descriptorId: string
    source: string
    dryRun?: boolean
}

export type PrgroupsUpdateDescriptorResult = PrgroupsEmptyResult

export interface PrgroupsUpdateUserParams {
    user_id: UsosId
    primary_group_ids: readonly string[]
}

export interface PrgroupsUpdateUserOptions {
    userId: UsosId
    primaryGroupIds: readonly string[]
    accessToken?: AccessTokenCredentials
}

export type PrgroupsUpdateUserResult = PrgroupsEmptyResult

export interface PrgroupsUserParams {
    user_id?: UsosId
    fields?: readonly PrgroupsPrimaryGroupPrimaryFields[]
    access?: PrgroupsAccess
}

export interface PrgroupsUserOptions {
    userId?: UsosId
    fields?: readonly PrgroupsPrimaryGroupPrimaryFields[]
    access?: PrgroupsAccess
    accessToken?: AccessTokenCredentials
}

export type PrgroupsUserResult = PrgroupsPrimaryGroup[]
