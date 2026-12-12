import type { AccessTokenCredentials } from "@/core/auth"
import type { LangDict } from "@/types/common"

import type { Group } from "@/services/groups/types"
import type { User } from "@/services/users/types"
import type { Faculty } from "@/services/fac/types"
import type { Programme } from "@/services/progs/types"

export interface SurveyPossibleAnswer {
    id: string
    display_text_html: string
}

export interface SurveyQuestion {
    id: string
    number: string
    level: number
    display_text_html: string
    possible_answers: SurveyPossibleAnswer[]
}

export interface SurveyQuestion2 extends SurveyQuestion {
    allow_comment: boolean
    comment_length: number | null
}

export interface Survey {
    id?: string
    survey_type?: "course" | "general"
    name?: LangDict
    headline_html?: string
    start_date?: string | null
    end_date?: string | null
    can_i_fill_out?: boolean
    did_i_fill_out?: boolean
    group?: Group | null
    groups_conducted?: Group[]
    lecturer?: User | null
    faculty?: Faculty
    programme?: Programme | null
    filled_out_count?: number | null
    entitled_count?: number | null
    can_i_view_results?: boolean
    why_cant_i_view_results?: LangDict | null
    questions?: SurveyQuestion[]
}

export interface Survey2 extends Omit<Survey, "questions"> {
    questions?: SurveyQuestion2[]
    has_final_comment?: boolean
}

export interface SurveyAnswer2 {
    answers: readonly string[]
    comment: string | null
}

export type SurveyFields =
    | keyof Survey
    | `group[${string}]`
    | `groups_conducted[${string}]`
    | `lecturer[${string}]`
    | `faculty[${string}]`
    | `programme[${string}]`
export type Survey2Fields = keyof Survey2 | SurveyFields

export interface SurveysFillOutParams {
    survey_id: string
    answers: string
    comment?: string
}

export interface SurveysFillOutOptions {
    surveyId: string
    answers: Readonly<Record<string, string>>
    comment?: string
    accessToken?: AccessTokenCredentials
}

export type SurveysFillOutResult = Record<string, never>

export interface SurveysSurveyParams {
    survey_id: string
    fields?: readonly SurveyFields[]
}

export interface SurveysSurveyOptions {
    surveyId: string
    fields?: readonly SurveyFields[]
    accessToken?: AccessTokenCredentials
}

export type SurveysSurveyResult = Survey

export interface SurveysSurveysParams {
    survey_ids: readonly string[]
    fields?: readonly SurveyFields[]
}

export interface SurveysSurveysOptions {
    surveyIds: readonly string[]
    fields?: readonly SurveyFields[]
    accessToken?: AccessTokenCredentials
}

export type SurveysSurveysResult = Record<string, Survey>

export interface SurveysSurveysAboutMeParams {
    term_ids?: readonly string[]
    fields?: readonly SurveyFields[]
}

export interface SurveysSurveysAboutMeOptions {
    termIds?: readonly string[]
    fields?: readonly SurveyFields[]
    accessToken?: AccessTokenCredentials
}

export type SurveysSurveysAboutMeResult = Survey[]

export interface SurveysSurveysToFillParams {
    include_filled_out?: boolean
    fields?: readonly SurveyFields[]
}

export interface SurveysSurveysToFillOptions {
    includeFilledOut?: boolean
    fields?: readonly SurveyFields[]
    accessToken?: AccessTokenCredentials
}

export type SurveysSurveysToFillResult = Survey[]

export interface SurveysFillOut2Params {
    survey_id: string
    answers: string
    comment?: string
}

export interface SurveysFillOut2Options {
    surveyId: string
    answers: Readonly<Record<string, SurveyAnswer2>>
    comment?: string | null
    accessToken?: AccessTokenCredentials
}

export type SurveysFillOut2Result = Record<string, never>

export interface SurveysSurvey2Params {
    survey_id: string
    fields?: readonly Survey2Fields[]
}

export interface SurveysSurvey2Options {
    surveyId: string
    fields?: readonly Survey2Fields[]
    accessToken?: AccessTokenCredentials
}

export type SurveysSurvey2Result = Survey2

export interface SurveysSurveys2Params {
    survey_ids: readonly string[]
    fields?: readonly Survey2Fields[]
}

export interface SurveysSurveys2Options {
    surveyIds: readonly string[]
    fields?: readonly Survey2Fields[]
    accessToken?: AccessTokenCredentials
}

export type SurveysSurveys2Result = Record<string, Survey2>

export interface SurveysSurveysAboutMe2Params {
    term_ids?: readonly string[]
    fields?: readonly Survey2Fields[]
}

export interface SurveysSurveysAboutMe2Options {
    termIds?: readonly string[]
    fields?: readonly Survey2Fields[]
    accessToken?: AccessTokenCredentials
}

export type SurveysSurveysAboutMe2Result = Survey2[]

export interface SurveysSurveysToFill2Params {
    include_filled_out?: boolean
    fields?: readonly Survey2Fields[]
}

export interface SurveysSurveysToFill2Options {
    includeFilledOut?: boolean
    fields?: readonly Survey2Fields[]
    accessToken?: AccessTokenCredentials
}

export type SurveysSurveysToFill2Result = Survey2[]
