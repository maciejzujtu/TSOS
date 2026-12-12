import type { AccessTokenCredentials } from "@/core/auth"
import type { LangDict, UsosId } from "@/types/common"

import type { Faculty } from "@/services/fac/types"
import type { User } from "@/services/users/types"

export interface Committee {
    name?: LangDict
    id?: UsosId
    faculty?: Faculty
    end_date?: string | null
    start_date?: string | null
    functions?: CommitteeFunction[]
    members?: CommitteeMember[]
}

export interface CommitteeFunction {
    id?: UsosId
    name?: LangDict
}

export interface CommitteeMember {
    user?: User
    committee_id?: UsosId
    function_id?: UsosId
    start_date?: string | null
    end_date?: string | null
    comment?: string | null
}

export type CommitteePrimaryFields =
    Exclude<keyof Committee, "functions" | "members"> | `faculty[${string}]`

export type CommitteeFields =
    keyof Committee | `faculty[${string}]` | `functions[${string}]` | `members[${string}]`
export type CommitteeFunctionFields = keyof CommitteeFunction
export type CommitteeMemberFields = keyof CommitteeMember | `user[${string}]`

export interface CommitteesCommitteeParams {
    id: UsosId
    fields?: readonly CommitteeFields[]
}

export interface CommitteesCommitteeOptions {
    id: UsosId
    fields?: readonly CommitteeFields[]
    accessToken?: AccessTokenCredentials
}

export type CommitteesCommitteeResult = Committee

export interface CommitteesCommitteesIndexParams {
    faculty_id?: string
    with_subfaculties?: boolean
    fields?: readonly CommitteePrimaryFields[]
}

export interface CommitteesCommitteesIndexOptions {
    facultyId?: string
    withSubfaculties?: boolean
    fields?: readonly CommitteePrimaryFields[]
    accessToken?: AccessTokenCredentials
}

export type CommitteesCommitteesIndexResult = Committee[]

export interface CommitteesFunctionParams {
    id: UsosId
    fields?: readonly CommitteeFunctionFields[]
}

export interface CommitteesFunctionOptions {
    id: UsosId
    fields?: readonly CommitteeFunctionFields[]
    accessToken?: AccessTokenCredentials
}

export type CommitteesFunctionResult = CommitteeFunction

export interface CommitteesMemberParams {
    committee_id: UsosId
    user_id?: UsosId
    fields?: readonly CommitteeMemberFields[]
}

export interface CommitteesMemberOptions {
    committeeId: UsosId
    userId?: UsosId
    fields?: readonly CommitteeMemberFields[]
}

export type CommitteesMemberResult = CommitteeMember
