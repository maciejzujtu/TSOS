import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"

import type { CourseUnit } from "@/services/courses/types"
import type { User } from "@/services/users/types"
import type { AttendanceEntry, AttendanceMode, MeetingMode } from "@/services/attendance/types"

export interface AttendanceList2 {
    id?: UsosId
    course_unit?: CourseUnit
    group_number?: number | null
    date?: string
    has_any_entries?: boolean
    mode?: MeetingMode
}

export interface AttendanceSummary {
    student?: User
    attendances?: number
    absences?: number
    justified_absences?: number
    unknown?: number
    total_attendance?: number
    lists_number?: number
    has_unresolved_entries?: boolean
}

export interface StudentAttendance {
    list?: AttendanceList2
    attendance?: AttendanceEntry
}

export type AttendanceList2Fields = keyof AttendanceList2 | `course_unit[${string}]`
export type AttendanceSummaryFields = keyof AttendanceSummary | `student[${string}]`
export type StudentAttendanceFields =
    keyof StudentAttendance | `list[${string}]` | `attendance[${string}]`
export type AttendanceTarget = "all" | "unknown_status"
export type StudentAttendanceMode = "presence" | "absence" | "justified_absence"
export type CreatedAttendanceLists2 = Record<string, never> | { lists_number: number }

export interface AttendanceAttendanceList2Params {
    list_id: UsosId
    fields?: readonly AttendanceList2Fields[]
}

export interface AttendanceAttendanceList2Options {
    listId: UsosId
    fields?: readonly AttendanceList2Fields[]
    accessToken?: AccessTokenCredentials
}

export type AttendanceAttendanceList2Result = AttendanceList2

export interface AttendanceAttendanceLists2Params {
    list_ids: readonly UsosId[]
    fields?: readonly AttendanceList2Fields[]
}

export interface AttendanceAttendanceLists2Options {
    listIds: readonly UsosId[]
    fields?: readonly AttendanceList2Fields[]
    accessToken?: AccessTokenCredentials
}

export type AttendanceAttendanceLists2Result = Record<string, AttendanceList2 | null>

export interface AttendanceAttendanceSummariesParams {
    course_unit_id: string
    student_ids?: readonly UsosId[]
    fields?: readonly AttendanceSummaryFields[]
}

export interface AttendanceAttendanceSummariesOptions {
    courseUnitId: string
    studentIds?: readonly UsosId[]
    fields?: readonly AttendanceSummaryFields[]
    accessToken?: AccessTokenCredentials
}

export type AttendanceAttendanceSummariesResult = AttendanceSummary[]

export interface AttendanceCourseUnitParams {
    course_unit_id: string
    general_only?: boolean
    fields?: readonly AttendanceList2Fields[]
}

export interface AttendanceCourseUnitOptions {
    courseUnitId: string
    generalOnly?: boolean
    fields?: readonly AttendanceList2Fields[]
    accessToken?: AccessTokenCredentials
}

export type AttendanceCourseUnitResult = AttendanceList2[]

export interface AttendanceCreateFromTt2Params {
    course_unit_id: string
    group_numbers: readonly number[]
    default_mode: MeetingMode
    dry_run?: boolean
}

export interface AttendanceCreateFromTt2Options {
    courseUnitId: string
    groupNumbers: readonly number[]
    defaultMode: MeetingMode
    dryRun?: boolean
    accessToken?: AccessTokenCredentials
}

export type AttendanceCreateFromTt2Result = CreatedAttendanceLists2

export interface AttendanceDeleteAttendanceParams {
    list_id: UsosId
    student_id: UsosId
}

export interface AttendanceDeleteAttendanceOptions {
    listId: UsosId
    studentId: UsosId
    accessToken?: AccessTokenCredentials
}

export type AttendanceDeleteAttendanceResult = Record<string, never>

export interface AttendanceGroup2Params {
    course_unit_id: string
    group_number: number
    fields?: readonly AttendanceList2Fields[]
}

export interface AttendanceGroup2Options {
    courseUnitId: string
    groupNumber: number
    fields?: readonly AttendanceList2Fields[]
    accessToken?: AccessTokenCredentials
}

export type AttendanceGroup2Result = AttendanceList2[]

export interface AttendanceStudentAttendancesParams {
    course_unit_id: string
    student_id?: UsosId
    fields?: readonly StudentAttendanceFields[]
}

export interface AttendanceStudentAttendancesOptions {
    courseUnitId: string
    studentId?: UsosId
    fields?: readonly StudentAttendanceFields[]
    accessToken?: AccessTokenCredentials
}

export type AttendanceStudentAttendancesResult = Record<string, StudentAttendance>

export interface AttendanceUpdateAttendancesParams {
    list_id: UsosId
    attendance_mode: AttendanceMode
    target_group?: AttendanceTarget
}

export interface AttendanceUpdateAttendancesOptions {
    listId: UsosId
    attendanceMode: AttendanceMode
    targetGroup?: AttendanceTarget
    accessToken?: AccessTokenCredentials
}

export type AttendanceUpdateAttendancesResult = Record<string, never>

export interface AttendanceUpdateStudentAttendancesParams {
    course_unit_id: string
    attendance_mode: StudentAttendanceMode
    student_id?: UsosId
    target_lists?: AttendanceTarget
}

export interface AttendanceUpdateStudentAttendancesOptions {
    courseUnitId: string
    attendanceMode: StudentAttendanceMode
    studentId?: UsosId
    targetLists?: AttendanceTarget
    accessToken?: AccessTokenCredentials
}

export type AttendanceUpdateStudentAttendancesResult = Record<string, never>

export interface AttendanceUser2Params {
    fields?: readonly AttendanceList2Fields[]
}

export interface AttendanceUser2Options {
    fields?: readonly AttendanceList2Fields[]
    accessToken?: AccessTokenCredentials
}

export type AttendanceUser2Result = AttendanceList2[]
