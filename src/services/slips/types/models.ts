import type { Faculty } from "@/services/fac/types"
import type { StudentProgramme } from "@/services/progs/types"
import type { User } from "@/services/users/types"
import type { LangDict, UsosId } from "@/types/common"

export type SlipsState = "closed" | "active"
export type SlipsTemplateState = "draft" | "active" | "obsolete"
export type SlipsRole = "template_admin" | "issuer" | "answerer" | "client" | (string & {})
export type SlipsAnswerStatus = "pending" | "cleared" | "rejected" | "unclear"

export interface SlipsTrigger {
    id?: string
    name?: LangDict
    description_html?: LangDict
}

export interface SlipsQuestion {
    id?: UsosId
    tpl_id?: UsosId
    question?: string
    desc_for_answerers?: string
    answerers?: User[]
    is_included_by_default?: boolean
    can_client_answer?: boolean
    can_issuers_answer?: boolean
    can_issuers_assign_answerers?: boolean
    is_obsolete?: boolean
    regexp_cleared?: string
    regexp_rejected?: string
    quick_answers?: string
    can_i_delete?: boolean
    why_cant_i_delete?: LangDict | null
    triggers?: SlipsTrigger[]
}

export interface SlipsTemplate {
    id?: UsosId
    name?: string
    lang?: string
    desc_for_issuers?: string
    fac?: Pick<Faculty, "id" | "name">
    state?: SlipsTemplateState
    can_i_issue?: boolean
    why_cant_i_issue?: LangDict | null
    can_i_edit?: boolean
    why_cant_i_edit?: LangDict | null
    can_i_delete?: boolean
    why_cant_i_delete?: LangDict | null
    questions?: SlipsQuestion[]
    slips_stats?: { active: number; closed: number }
    connected_tpl_ids?: UsosId[]
    connected_tpl_ids_deep?: UsosId[]
    coordinators?: User[]
}

export interface SlipsSlip {
    id?: UsosId
    template?: SlipsTemplate
    connected_tpls?: SlipsTemplate[]
    issuer?: User
    client?: User
    student_programme?: StudentProgramme | null
    state?: SlipsState
    user_roles?: SlipsRole[]
    date_created?: string
    date_last_closed?: string | null
    issuers_comment?: string
    can_i_edit?: boolean
    why_cant_i_edit?: LangDict | null
    can_i_delete?: boolean
    why_cant_i_delete?: LangDict | null
    questions?: Record<string, SlipsSlipQuestion[]>
}

export interface SlipsSlipQuestion {
    id?: UsosId
    slip_id?: UsosId
    slip?: SlipsSlip
    question_id?: UsosId
    question?: SlipsQuestion
    extra_answerers?: User[]
    answerer?: User | null
    answerer_user_id?: string | null
    answer?: string | null
    answer_status?: SlipsAnswerStatus
    date_answered?: string | null
    can_i_answer?: boolean
    why_cant_i_answer?: LangDict | null
    can_i_remove_answer?: boolean
    why_cant_i_remove_answer?: LangDict | null
    can_i_change_extra_answerers?: boolean
    why_cant_i_change_extra_answerers?: LangDict | null
}

export interface SlipsUserMessages {
    generic_message?: LangDict
    fields?: Record<string, LangDict>
}

export type SlipsActionResult<Extra extends object = Record<never, never>> =
    ({ success: true } & Extra) | { success: false; user_messages: SlipsUserMessages }

export interface SlipsUserRoles {
    template_admin?: { has_role: boolean; faculties: Record<string, Faculty> }
    issuer?: { has_role: boolean; faculties: Record<string, Faculty> }
    answerer?: { has_role: boolean; is_default_answerer: boolean }
    client?: { has_role: boolean }
}

export interface SlipsSearchResult<Item> {
    items: Item[]
    next_page: boolean
    total: number
}

export interface SlipsPersonSearch {
    items?: Array<{ user?: User; match?: string }>
    next_page?: boolean
}

export type SlipsTemplateSearchItem = SlipsTemplate

export type SlipsTriggerFields = keyof SlipsTrigger
export type SlipsQuestionFields = keyof SlipsQuestion | `${"answerers" | "triggers"}[${string}]`
export type SlipsTemplateFields =
    keyof SlipsTemplate | `${"fac" | "questions" | "slips_stats" | "coordinators"}[${string}]`
export type SlipsSlipFields =
    | keyof SlipsSlip
    | `${"template" | "connected_tpls" | "issuer" | "client" | "student_programme" | "questions"}[${string}]`
export type SlipsSlipQuestionFields =
    keyof SlipsSlipQuestion | `${"slip" | "question" | "extra_answerers" | "answerer"}[${string}]`
export type SlipsPersonSearchFields = keyof SlipsPersonSearch | `items[${string}]`
export type SlipsTemplateSearchFields = SlipsTemplateFields
export type SlipsSlipOrder = "state" | "-state" | "date_created" | "-date_created"
export type SlipsTemplateOrder =
    "state" | "-state" | "can_i_edit" | "-can_i_edit" | "name" | "-name" | "fac.name" | "-fac.name"
export type SlipsAnswerOrder =
    | "slip.date_created"
    | "-slip.date_created"
    | "slip.client"
    | "-slip.client"
    | "question.question"
    | "-question.question"
