import type { ClassType, Course } from "@/services/courses/types"
import type { Stage, StudentProgramme } from "@/services/progs/types"
import type { Term } from "@/services/terms/types"
import type { LangDict, UsosId } from "@/types/common"
import type { MobilityLanguage, MobilityRecord } from "@/services/mobility/types/references"

export interface MobilityDecision {
    id?: UsosId
    students_programme?: StudentProgramme
    stage?: Stage
    term?: Term
    state?: string
    decision_type?: string
    decision_date?: string
    deadline_date?: string
    substate?: string
    mobility?: MobilityRecord
    why_cannot_import?: LangDict | null
    comment?: string
    is_empty?: boolean
    external_courses?: MobilityExternalCourse[]
    decision_points?: MobilityDecisionPoints[]
    decisions_courses?: MobilityDecisionCourse[]
}

export interface MobilityDecisionPoints {
    id?: UsosId
    points_type_id?: UsosId
    count?: number
    decision_type?: string
    comment?: string
}

export interface MobilityDecisionCourse {
    id?: UsosId
    course?: Course
    decision_type?: string
    credits?: number
    achievements?: string
    comment?: string
}

export interface MobilityExternalCourse {
    id?: UsosId
    name?: string
    name_en?: string
    language?: MobilityLanguage
    comment?: string
    term?: Term
    is_passed?: boolean
    code?: string
    ects_credits?: number
    status?: string
    grade?: string | number
    grades_count?: number
    grades_sum?: number
    units?: MobilityExternalCourseUnit[]
}

export interface MobilityExternalCourseUnit {
    grade?: string | number
    hours_count?: number
    classtype?: ClassType
}
