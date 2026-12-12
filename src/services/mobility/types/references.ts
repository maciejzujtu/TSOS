import type { Faculty } from "@/services/fac/types"
import type { StudentProgramme } from "@/services/progs/types"
import type { Term } from "@/services/terms/types"
import type { User } from "@/services/users/types"
import type { LangDict, UsosId } from "@/types/common"
import type { MobilityLearningAgreement } from "@/services/mobility/types/agreements"

export type MobilityId = UsosId
export type MobilityEmptyResult = Record<string, never>
export type MobilityChangeKind = "updated" | "deleted"
export type MobilityComponentKind =
    "points" | "internal_course" | "external_course" | "mobility_window"
export type MobilityAgreementKind = "semester" | "blended" | "doctoral"
export type MobilityAgreementStatus =
    "editable" | "decision_editable" | "coordinator_approved" | "approved"
export type MobilityVersionStatus =
    | "new"
    | "coordinator_edits"
    | "student_approved"
    | "coordinator_approved"
    | "approved_locally"
    | "approved"
    | "cancelled"
    | "rejected"
    | "virtual"

export interface MobilityLanguage {
    id?: UsosId
    name?: LangDict
    iso_code?: string
}

export interface MobilityPointsType {
    id?: UsosId
    description?: LangDict
}

export interface MobilityChangeReason {
    id?: UsosId
    type?: MobilityChangeKind
    description?: string
}

export interface MobilityExternalUser {
    id?: UsosId
    first_name?: string
    last_name?: string
    email?: string
    institution?: MobilityInstitution
}

export interface MobilityInstitution {
    id?: UsosId
    name?: LangDict
    type?:
        | "state_institution"
        | "private_institution"
        | "high_school"
        | "foreign_institution"
        | "external_institution"
        | "examination_board"
    erasmus_code?: string
    country_name?: string
    assigned_users?: MobilityExternalUser[]
}

export interface MobilityRecord {
    id?: MobilityId
    user?: User
    faculty?: Faculty
    term?: Term
    state?: "in_preparation" | "active" | "reserve" | "resignation"
    role?: "student" | "coordinator"
    receiving_institution?: MobilityInstitution
    why_cannot_create_la?: LangDict | null
    esi?: string
    start_date?: string
    end_date?: string
    extended_date?: string | null
    isced_code?: string
    declared_language?: MobilityLanguage
    declared_language_level?: string
    contact_person?: MobilityExternalUser
    mobility_window?: unknown
    learning_agreements?: MobilityLearningAgreement[]
    application_programme?: StudentProgramme
    application_year_of_study?: number
    student_programme?: StudentProgramme
    year_of_study?: number
    supervisor?: User
    organizational_supervisor?: User
}

export interface MobilityPage {
    count: number
    num_pages: number
    object_list: MobilityRecord[]
}

export interface MobilityCourseSearchResult {
    items: Array<{ id: UsosId; name: LangDict; ects_credits: number; match: string }>
    next_page: boolean
}
