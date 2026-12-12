import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"
import type {
    SlipsState,
    SlipsTemplateState,
    SlipsRole,
    SlipsTrigger,
    SlipsQuestion,
    SlipsTemplate,
    SlipsSlip,
    SlipsSlipQuestion,
    SlipsActionResult,
    SlipsUserRoles,
    SlipsSearchResult,
    SlipsPersonSearch,
    SlipsTemplateSearchItem,
    SlipsTriggerFields,
    SlipsQuestionFields,
    SlipsTemplateFields,
    SlipsSlipFields,
    SlipsSlipQuestionFields,
    SlipsPersonSearchFields,
    SlipsTemplateSearchFields,
    SlipsSlipOrder,
    SlipsTemplateOrder,
    SlipsAnswerOrder,
} from "@/services/slips/types/models"

export interface SlipsAddQuestionParams {
    tpl_id: UsosId
    question: string
}

export interface SlipsAddQuestionOptions {
    tplId: UsosId
    question: string
    accessToken?: AccessTokenCredentials
}

export type SlipsAddQuestionResult = SlipsActionResult<{ question_id: UsosId }>

export interface SlipsCreateTemplateParams {
    fac_id: string
    name: string
    lang?: "pl" | "en"
}

export interface SlipsCreateTemplateOptions {
    facId: string
    name: string
    lang?: "pl" | "en"
    accessToken?: AccessTokenCredentials
}

export type SlipsCreateTemplateResult = SlipsActionResult<{ tpl_id: UsosId }>

export interface SlipsDeleteQuestionParams {
    question_id: UsosId
}

export interface SlipsDeleteQuestionOptions {
    questionId: UsosId
    accessToken?: AccessTokenCredentials
}

export type SlipsDeleteQuestionResult = SlipsActionResult

export interface SlipsDeleteSlipParams {
    slip_id: UsosId
}

export interface SlipsDeleteSlipOptions {
    slipId: UsosId
    accessToken?: AccessTokenCredentials
}

export type SlipsDeleteSlipResult = SlipsActionResult

export interface SlipsDeleteTemplateParams {
    tpl_id: UsosId
}

export interface SlipsDeleteTemplateOptions {
    tplId: UsosId
    accessToken?: AccessTokenCredentials
}

export type SlipsDeleteTemplateResult = SlipsActionResult

export interface SlipsIssueSlipParams {
    tpl_id: UsosId
    client_user_id: UsosId
    student_programme_id?: UsosId
}

export interface SlipsIssueSlipOptions {
    tplId: UsosId
    clientUserId: UsosId
    studentProgrammeId?: UsosId
    accessToken?: AccessTokenCredentials
}

export type SlipsIssueSlipResult = SlipsActionResult<{ slip_id: UsosId }>

export interface SlipsQuestionParams {
    question_id: UsosId
    fields?: readonly SlipsQuestionFields[]
}

export interface SlipsQuestionOptions {
    questionId: UsosId
    fields?: readonly SlipsQuestionFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsQuestionResult = SlipsQuestion

export interface SlipsQuestionsParams {
    question_ids: readonly UsosId[]
    fields?: readonly SlipsQuestionFields[]
}

export interface SlipsQuestionsOptions {
    questionIds: readonly UsosId[]
    fields?: readonly SlipsQuestionFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsQuestionsResult = Record<string, SlipsQuestion | null>

export interface SlipsSearchAnswererParams {
    lang: "pl" | "en"
    fields?: readonly SlipsPersonSearchFields[]
    query?: string
    num?: number
    start?: number
}

export interface SlipsSearchAnswererOptions {
    lang: "pl" | "en"
    fields?: readonly SlipsPersonSearchFields[]
    query?: string
    num?: number
    start?: number
    accessToken?: AccessTokenCredentials
}

export type SlipsSearchAnswererResult = SlipsPersonSearch

export interface SlipsSearchIssuerParams {
    lang: "pl" | "en"
    fields?: readonly SlipsPersonSearchFields[]
    query?: string
    num?: number
    start?: number
}

export interface SlipsSearchIssuerOptions {
    lang: "pl" | "en"
    fields?: readonly SlipsPersonSearchFields[]
    query?: string
    num?: number
    start?: number
    accessToken?: AccessTokenCredentials
}

export type SlipsSearchIssuerResult = SlipsPersonSearch

export interface SlipsSearchSlipsParams {
    langpref: "pl" | "en"
    fields?: readonly SlipsSlipFields[]
    /** @deprecated Use a nested fields selector. */
    tpl_fields?: readonly SlipsTemplateFields[]
    my_role?: readonly SlipsRole[]
    issued_by?: readonly UsosId[]
    issued_for?: readonly UsosId[]
    state?: readonly SlipsState[]
    tpl_ids?: readonly UsosId[]
    fac_ids?: readonly string[]
    programme_ids?: readonly string[]
    num?: number
    start?: number
    order_by?: readonly SlipsSlipOrder[]
}

export interface SlipsSearchSlipsOptions {
    langpref: "pl" | "en"
    fields?: readonly SlipsSlipFields[]
    /** @deprecated Use a nested fields selector. */
    tplFields?: readonly SlipsTemplateFields[]
    myRole?: readonly SlipsRole[]
    issuedBy?: readonly UsosId[]
    issuedFor?: readonly UsosId[]
    state?: readonly SlipsState[]
    tplIds?: readonly UsosId[]
    facIds?: readonly string[]
    programmeIds?: readonly string[]
    num?: number
    start?: number
    orderBy?: readonly SlipsSlipOrder[]
    accessToken?: AccessTokenCredentials
}

export type SlipsSearchSlipsResult = SlipsSearchResult<SlipsSlip>

export interface SlipsSearchTemplatesParams {
    langpref: "pl" | "en"
    query?: string
    fields?: readonly SlipsTemplateSearchFields[]
    issuable_only?: boolean
    editable_only?: boolean
    fac_ids?: readonly string[]
    num?: number
    start?: number
    order_by?: readonly SlipsTemplateOrder[]
}

export interface SlipsSearchTemplatesOptions {
    langpref: "pl" | "en"
    query?: string
    fields?: readonly SlipsTemplateSearchFields[]
    issuableOnly?: boolean
    editableOnly?: boolean
    facIds?: readonly string[]
    num?: number
    start?: number
    orderBy?: readonly SlipsTemplateOrder[]
    accessToken?: AccessTokenCredentials
}

export type SlipsSearchTemplatesResult = SlipsSearchResult<SlipsTemplateSearchItem>

export interface SlipsSlipParams {
    slip_id: UsosId
    fields?: readonly SlipsSlipFields[]
    /** @deprecated Use a nested fields selector. */
    tpl_fields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    ctpl_fields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    ctpl_q_fields?: readonly SlipsQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    sq_fields?: readonly SlipsSlipQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    sq_q_fields?: readonly SlipsQuestionFields[]
}

export interface SlipsSlipOptions {
    slipId: UsosId
    fields?: readonly SlipsSlipFields[]
    /** @deprecated Use a nested fields selector. */
    tplFields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    ctplFields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    ctplQFields?: readonly SlipsQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    sqFields?: readonly SlipsSlipQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    sqQFields?: readonly SlipsQuestionFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsSlipResult = SlipsSlip

export interface SlipsSlipquestionParams {
    sq_id: UsosId
    fields?: readonly SlipsSlipQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    slip_fields?: readonly SlipsSlipFields[]
    /** @deprecated Use a nested fields selector. */
    question_fields?: readonly SlipsQuestionFields[]
}

export interface SlipsSlipquestionOptions {
    sqId: UsosId
    fields?: readonly SlipsSlipQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    slipFields?: readonly SlipsSlipFields[]
    /** @deprecated Use a nested fields selector. */
    questionFields?: readonly SlipsQuestionFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsSlipquestionResult = SlipsSlipQuestion

export interface SlipsSlipquestionsParams {
    sq_ids: readonly UsosId[]
    fields?: readonly SlipsSlipQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    question_fields?: readonly SlipsQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    slip_fields?: readonly SlipsSlipFields[]
}

export interface SlipsSlipquestionsOptions {
    sqIds: readonly UsosId[]
    fields?: readonly SlipsSlipQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    questionFields?: readonly SlipsQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    slipFields?: readonly SlipsSlipFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsSlipquestionsResult = Record<string, SlipsSlipQuestion | null>

export interface SlipsSlipsParams {
    slip_ids: readonly UsosId[]
    fields?: readonly SlipsSlipFields[]
    /** @deprecated Use a nested fields selector. */
    tpl_fields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    ctpl_fields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    ctpl_q_fields?: readonly SlipsQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    sq_fields?: readonly SlipsSlipQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    sq_q_fields?: readonly SlipsQuestionFields[]
}

export interface SlipsSlipsOptions {
    slipIds: readonly UsosId[]
    fields?: readonly SlipsSlipFields[]
    /** @deprecated Use a nested fields selector. */
    tplFields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    ctplFields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    ctplQFields?: readonly SlipsQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    sqFields?: readonly SlipsSlipQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    sqQFields?: readonly SlipsQuestionFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsSlipsResult = Record<string, SlipsSlip | null>

export interface SlipsTemplateParams {
    tpl_id: UsosId
    fields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    question_fields?: readonly SlipsQuestionFields[]
}

export interface SlipsTemplateOptions {
    tplId: UsosId
    fields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    questionFields?: readonly SlipsQuestionFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsTemplateResult = SlipsTemplate

export interface SlipsTemplatesParams {
    tpl_ids: readonly UsosId[]
    fields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    question_fields?: readonly SlipsQuestionFields[]
}

export interface SlipsTemplatesOptions {
    tplIds: readonly UsosId[]
    fields?: readonly SlipsTemplateFields[]
    /** @deprecated Use a nested fields selector. */
    questionFields?: readonly SlipsQuestionFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsTemplatesResult = Record<string, SlipsTemplate | null>

export interface SlipsToBeAnsweredParams {
    langpref: "pl" | "en"
    unanswered_before?: string
    answer_filter?: string
    fields?: readonly SlipsSlipQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    question_fields?: readonly SlipsQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    slip_fields?: readonly SlipsSlipFields[]
    num?: number
    start?: number
    order_by?: readonly SlipsAnswerOrder[]
}

export interface SlipsToBeAnsweredOptions {
    langpref: "pl" | "en"
    unansweredBefore?: string
    answerFilter?: string
    fields?: readonly SlipsSlipQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    questionFields?: readonly SlipsQuestionFields[]
    /** @deprecated Use a nested fields selector. */
    slipFields?: readonly SlipsSlipFields[]
    num?: number
    start?: number
    orderBy?: readonly SlipsAnswerOrder[]
    accessToken?: AccessTokenCredentials
}

export type SlipsToBeAnsweredResult = SlipsSearchResult<SlipsSlipQuestion>

export interface SlipsTriggerParams {
    trigger_id: string
    fields?: readonly SlipsTriggerFields[]
}

export interface SlipsTriggerOptions {
    triggerId: string
    fields?: readonly SlipsTriggerFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsTriggerResult = SlipsTrigger

export interface SlipsTriggerIndexParams {
    fields?: readonly SlipsTriggerFields[]
}

export interface SlipsTriggerIndexOptions {
    fields?: readonly SlipsTriggerFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsTriggerIndexResult = SlipsTrigger[]

export interface SlipsTriggersParams {
    trigger_ids: readonly string[]
    fields?: readonly SlipsTriggerFields[]
}

export interface SlipsTriggersOptions {
    triggerIds: readonly string[]
    fields?: readonly SlipsTriggerFields[]
    accessToken?: AccessTokenCredentials
}

export type SlipsTriggersResult = Record<string, SlipsTrigger | null>

export interface SlipsUpdateQuestionParams {
    question_id: UsosId
    question?: string
    desc_for_answerers?: string
    is_meaning_changed?: boolean
    answerers?: readonly UsosId[]
    is_included_by_default?: boolean
    can_client_answer?: boolean
    can_issuers_answer?: boolean
    can_issuers_assign_answerers?: boolean
    is_obsolete?: boolean
    regexp_cleared?: string
    regexp_rejected?: string
    quick_answers?: string
    trigger_ids?: readonly string[]
}

export interface SlipsUpdateQuestionOptions {
    questionId: UsosId
    question?: string
    descForAnswerers?: string
    isMeaningChanged?: boolean
    answerers?: readonly UsosId[]
    isIncludedByDefault?: boolean
    canClientAnswer?: boolean
    canIssuersAnswer?: boolean
    canIssuersAssignAnswerers?: boolean
    isObsolete?: boolean
    regexpCleared?: string
    regexpRejected?: string
    quickAnswers?: string
    triggerIds?: readonly string[]
    accessToken?: AccessTokenCredentials
}

export type SlipsUpdateQuestionResult = SlipsActionResult<{ question_id?: UsosId }>

export interface SlipsUpdateSlipParams {
    slip_id: UsosId
    state?: SlipsState
    student_programme_id?: UsosId
    issuers_comment?: string
    question_ids?: readonly UsosId[]
}

export interface SlipsUpdateSlipOptions {
    slipId: UsosId
    state?: SlipsState
    studentProgrammeId?: UsosId
    issuersComment?: string
    questionIds?: readonly UsosId[]
    accessToken?: AccessTokenCredentials
}

export type SlipsUpdateSlipResult = SlipsActionResult

export interface SlipsUpdateSlipquestionParams {
    sq_id: UsosId
    answer?: string
    extra_answerers?: readonly UsosId[]
}

export interface SlipsUpdateSlipquestionOptions {
    sqId: UsosId
    answer?: string
    extraAnswerers?: readonly UsosId[]
    accessToken?: AccessTokenCredentials
}

export type SlipsUpdateSlipquestionResult = SlipsActionResult

export interface SlipsUpdateTemplateParams {
    tpl_id: UsosId
    fac_id?: string
    name?: string
    lang?: "pl" | "en"
    state?: SlipsTemplateState
    desc_for_issuers?: string
    questions_order?: readonly UsosId[]
    connected_tpl_ids?: readonly UsosId[]
}

export interface SlipsUpdateTemplateOptions {
    tplId: UsosId
    facId?: string
    name?: string
    lang?: "pl" | "en"
    state?: SlipsTemplateState
    descForIssuers?: string
    questionsOrder?: readonly UsosId[]
    connectedTplIds?: readonly UsosId[]
    accessToken?: AccessTokenCredentials
}

export type SlipsUpdateTemplateResult = SlipsActionResult

export type SlipsUserRolesParams = Record<string, never>

export interface SlipsUserRolesOptions {
    accessToken?: AccessTokenCredentials
}

export type SlipsUserRolesResult = SlipsUserRoles
