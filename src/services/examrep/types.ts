import type { AccessTokenCredentials } from "@/core/auth"
import type { Course, LegacyCourseUnit } from "@/services/courses/types"
import type { Grade, GradeType } from "@/services/grades/types"
import type { CourseId, CourseUnitId, LangDict, TermId, UserId, UsosId } from "@/types/common"

/** The USOS API may return additional installation-specific fields. */
export type ExamrepCourseEditionFields =
    | "course_exam"
    | "course_units_exams"
    | `${string}[${string}]`
export interface ExamrepCourseEditionResult {
    course_exam?: ExamrepExamResult | null
    course_units_exams?: Record<CourseUnitId, ExamrepExamResult>
}

export interface ExamrepCourseEditionParams {
    "course_id": string | number
    "term_id": string | number
    "fields"?: readonly ExamrepCourseEditionFields[]
}

export interface ExamrepCourseEditionOptions {
    courseId: string | number
    termId: string | number
    fields?: readonly ExamrepCourseEditionFields[]
    /** Overrides the token in the client context when this endpoint accepts one. */
    accessToken?: AccessTokenCredentials
}

export type ExamrepCourseEdition2Fields =
    | "course_exams"
    | "course_units_exams"
    | `${string}[${string}]`
export interface ExamrepCourseEdition2Result {
    course_exams?: ExamrepExamResult[] | null
    course_units_exams?: Record<CourseUnitId, ExamrepExamResult[]>
}

export interface ExamrepCourseEdition2Params {
    "course_id": string | number
    "term_id": string | number
    "fields"?: readonly ExamrepCourseEdition2Fields[]
}

export interface ExamrepCourseEdition2Options {
    courseId: string | number
    termId: string | number
    fields?: readonly ExamrepCourseEdition2Fields[]
    /** Overrides the token in the client context when this endpoint accepts one. */
    accessToken?: AccessTokenCredentials
}

export type ExamrepExamFields =
    | "id"
    | "description"
    | "type_id"
    | "type_description"
    | "counts_into_average"
    | "grade_type"
    | "term_id"
    | "is_editable"
    | "course_unit"
    | "course"
    | "sessions"
    | "grades_distribution"
    | `${string}[${string}]`
export interface ExamrepExamResult {
    id?: UsosId
    description?: LangDict
    type_id?: UsosId
    type_description?: LangDict
    counts_into_average?: boolean
    grade_type?: GradeType
    term_id?: TermId
    is_editable?: boolean
    course_unit?: LegacyCourseUnit | null
    course?: Course
    /** Upstream references exam_session but does not specify the outer container. */
    sessions?: unknown
    grades_distribution?: ExamrepGradeDistribution[]
}

export interface ExamrepExamParams {
    "id": string | number
    "fields"?: readonly ExamrepExamFields[]
}

export interface ExamrepExamOptions {
    id: string | number
    fields?: readonly ExamrepExamFields[]
    /** Overrides the token in the client context when this endpoint accepts one. */
    accessToken?: AccessTokenCredentials
}

export type ExamrepExamSessionFields =
    | "number"
    | "examrep_id"
    | "status"
    | "description"
    | "deadline"
    | "is_editable"
    | "grades"
    | "issuer_grades"
    | `${string}[${string}]`
export interface ExamrepExamSessionResult {
    number?: number
    examrep_id?: UsosId
    /** Upstream does not specify the status representation or possible values. */
    status?: unknown
    description?: LangDict
    deadline?: string
    is_editable?: boolean
    grades?: Record<UserId, Grade | null>
    /** Upstream references grade but does not specify whether this is one grade or a collection. */
    issuer_grades?: unknown
}

export interface ExamrepExamSessionParams {
    "exam_id": string | number
    "number": number
    "fields"?: readonly ExamrepExamSessionFields[]
}

export interface ExamrepExamSessionOptions {
    examId: string | number
    number: number
    fields?: readonly ExamrepExamSessionFields[]
    /** Overrides the token in the client context when this endpoint accepts one. */
    accessToken?: AccessTokenCredentials
}

export type ExamrepUserFields = string

export interface ExamrepUserParams {
    "term_ids": readonly (string | number)[]
    "fields"?: readonly ExamrepUserFields[]
}

export interface ExamrepUserOptions {
    termIds: readonly (string | number)[]
    fields?: readonly ExamrepUserFields[]
    /** Overrides the token in the client context when this endpoint accepts one. */
    accessToken?: AccessTokenCredentials
}

export type ExamrepUser2Fields = string

export interface ExamrepUser2Params {
    "fields"?: readonly ExamrepUser2Fields[]
    "term_ids"?: readonly (string | number)[]
}

export interface ExamrepUser2Options {
    fields?: readonly ExamrepUser2Fields[]
    termIds?: readonly (string | number)[]
    /** Overrides the token in the client context when this endpoint accepts one. */
    accessToken?: AccessTokenCredentials
}

export interface ExamrepGradeDistribution {
    grade_symbol: string
    percentage: number
}

export interface ExamrepUserCourseExams {
    course_grades: ExamrepExamResult[]
    course_units_grades: Record<CourseUnitId, ExamrepExamResult>
}

export type ExamrepUserResult = Record<TermId, Record<CourseId, ExamrepUserCourseExams[]>>
export type ExamrepUser2Result = Record<TermId, Record<CourseId, ExamrepExamResult[]>>
