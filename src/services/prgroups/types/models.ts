import type { User } from "@/services/users/types"
import type { LangDict } from "@/types/common"

export type PrgroupsAccess = "full" | "partial" | "none"

export interface PrgroupsPrimaryGroup {
    id?: string
    access?: PrgroupsAccess
    auto_assigned?: boolean | "none"
    admin_access?: "full" | "partial"
    name?: LangDict
    subgroups?: PrgroupsPrimaryGroup[]
    subgroups_deep?: PrgroupsPrimaryGroup[]
    users?: User[] | null
}

export interface PrgroupsDescriptor {
    id?: string
    name?: LangDict
    source?: string
    assigned_users?: User[]
    auto_assigned_users?: User[]
}

export interface PrgroupsCreatedDescriptor {
    descriptor_id: string
}

export interface PrgroupsDeletedDescriptors {
    matched: string[]
}

export type PrgroupsEmptyResult = Record<string, never>
export type PrgroupsPrimaryGroupPrimaryFields =
    "id" | "access" | "auto_assigned" | "admin_access" | "name"
export type PrgroupsDescriptorPrimaryFields = "id" | "name"

export type PrgroupsPrimaryGroupFields =
    keyof PrgroupsPrimaryGroup | `${"subgroups" | "subgroups_deep" | "users"}[${string}]`
export type PrgroupsDescriptorFields =
    keyof PrgroupsDescriptor | `${"assigned_users" | "auto_assigned_users"}[${string}]`
