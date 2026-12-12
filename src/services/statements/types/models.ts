import type { Faculty } from "@/services/fac/types"
import type { StudentProgramme } from "@/services/progs/types"
import type { LangDict, UsosId } from "@/types/common"

export interface StatementRecord {
    id?: UsosId
    code?: string
    version?: string | number
    title?: LangDict
    content?: LangDict
    statement_type?: "clause" | "rules" | "pledge"
    effect_start_date?: string
    effect_end_date?: string | null
    can_be_rejected?: boolean
    faculty?: Faculty
}

export interface StatementDeclaration {
    id?: UsosId
    statement?: StatementRecord
    decision_date?: string | null
    decision?: "no_decision_yet" | "accepted" | "rejected" | "waived"
    students_programme?: StudentProgramme | null
    decision_deadline?: string | null
    effect_end_date?: string | null
}

export interface StatementUserStatus {
    allowed: boolean
    reason: "awaiting_declarations" | "no_pledge" | null
}
