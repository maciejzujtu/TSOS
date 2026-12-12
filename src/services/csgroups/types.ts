import type { AccessTokenCredentials } from "@/core/auth"
import type { LangDict, UsosId } from "@/types/common"

import type { User } from "@/services/users/types"

export interface CustomPrimaryGroupReference {
    id?: UsosId
    name?: LangDict
    access?: "full" | "partial" | "none"
    auto_assigned?: boolean | "none"
    admin_access?: "full" | "partial"
}

export interface CustomGroup {
    id?: UsosId
    name?: string
    primary_groups?: CustomPrimaryGroupReference[]
    custom_groups?: Pick<CustomGroup, "id" | "name">[]
    users?: User[]
    emails?: string[]
}

export type CustomGroupPrimaryFields = "id" | "name"

export type CustomGroupFields =
    | keyof CustomGroup
    | `primary_groups[${string}]`
    | `custom_groups[${string}]`
    | `users[${string}]`

export interface CsgroupsCreateParams {
    name: string
    primary_group_ids?: readonly UsosId[]
    custom_group_ids?: readonly UsosId[]
    user_ids?: readonly UsosId[]
    emails?: readonly string[]
    strict?: boolean
}

export interface CsgroupsCreateOptions {
    name: string
    primaryGroupIds?: readonly UsosId[]
    customGroupIds?: readonly UsosId[]
    userIds?: readonly UsosId[]
    emails?: readonly string[]
    strict?: boolean
    accessToken?: AccessTokenCredentials
}

export type CsgroupsCreateResult = { custom_group_id: UsosId }

export interface CsgroupsCustomGroupParams {
    custom_group_id: UsosId
    fields?: readonly CustomGroupFields[]
}

export interface CsgroupsCustomGroupOptions {
    customGroupId: UsosId
    fields?: readonly CustomGroupFields[]
    accessToken?: AccessTokenCredentials
}

export type CsgroupsCustomGroupResult = CustomGroup

export interface CsgroupsCustomGroupsParams {
    custom_group_ids: readonly UsosId[]
    fields?: readonly CustomGroupPrimaryFields[]
}

export interface CsgroupsCustomGroupsOptions {
    customGroupIds: readonly UsosId[]
    fields?: readonly CustomGroupPrimaryFields[]
    accessToken?: AccessTokenCredentials
}

export type CsgroupsCustomGroupsResult = Record<string, CustomGroup | null>

export interface CsgroupsDeleteParams {
    custom_group_ids: readonly UsosId[]
}

export interface CsgroupsDeleteOptions {
    customGroupIds: readonly UsosId[]
    accessToken?: AccessTokenCredentials
}

export type CsgroupsDeleteResult = { matched: UsosId[] }

export interface CsgroupsUpdateParams {
    custom_group_id: UsosId
    name?: string
    primary_group_ids?: readonly UsosId[]
    custom_group_ids?: readonly UsosId[]
    user_ids?: readonly UsosId[]
    emails?: readonly string[]
    strict?: boolean
}

export interface CsgroupsUpdateOptions {
    customGroupId: UsosId
    name?: string
    primaryGroupIds?: readonly UsosId[]
    customGroupIds?: readonly UsosId[]
    userIds?: readonly UsosId[]
    emails?: readonly string[]
    strict?: boolean
    accessToken?: AccessTokenCredentials
}

export type CsgroupsUpdateResult = Record<string, never>

export interface CsgroupsUserParams {
    fields?: readonly CustomGroupPrimaryFields[]
}

export interface CsgroupsUserOptions {
    fields?: readonly CustomGroupPrimaryFields[]
    accessToken?: AccessTokenCredentials
}

export type CsgroupsUserResult = CustomGroup[]
