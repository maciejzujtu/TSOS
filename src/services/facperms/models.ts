import type { Faculty } from "@/services/fac/types"
import type { User } from "@/services/users/types"
import type { LangDict } from "@/types/common"

export interface FacpermsPermissionClass {
    id?: string
    title?: LangDict
    summary?: LangDict
}

export interface FacpermsPermissionRow {
    fpclass?: FacpermsPermissionClass
    user?: User
    faculty?: Faculty
    with_subfaculties?: boolean
}

export interface FacpermsUserMessages {
    generic_message?: LangDict
    fields?: Record<string, LangDict>
}

export type FacpermsMutationResult =
    { success: true; existed: boolean } | { success: false; user_messages: FacpermsUserMessages }

export type FacpermsPermissionClassFields = keyof FacpermsPermissionClass
export type FacpermsPermissionRowFields =
    keyof FacpermsPermissionRow | `${"fpclass" | "user" | "faculty"}[${string}]`
