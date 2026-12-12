import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"

export interface StudentProgrammeCredits {
    students_programme_id: UsosId
    used_external_credits: number
    course_credits: number
    external_course_credits: number
    decisions_credits: number
    diploma_credits: number
    // Upstream documents these breakdowns as dictionaries without their inner schema.
    paid_by_ministry: Readonly<Record<string, unknown>>
    paid_by_university: Readonly<Record<string, unknown>>
    paid_by_student: Readonly<Record<string, unknown>>
    paid_by_no_one: Readonly<Record<string, unknown>>
}

export interface CreditsStudentProgrammeParams {
    students_programme_id: UsosId
}

export interface CreditsStudentProgrammeOptions {
    studentsProgrammeId: UsosId
}

export type CreditsStudentProgrammeResult = StudentProgrammeCredits

export interface CreditsUsedSumParams {
    students_programme_id?: UsosId
    programme_id?: string
}

export interface CreditsUsedSumOptions {
    studentsProgrammeId?: UsosId
    programmeId?: string
    accessToken?: AccessTokenCredentials
}

export type CreditsUsedSumResult = number
