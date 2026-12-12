import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"
import type * as M from "@/services/mailing/types/models"

export interface MailingCheckMessageStatusOptions {
    messageId: UsosId
}

export interface MailingCheckMessageStatusParams {
    message_id: UsosId
}

export interface MailingCheckMessagesStatusOptions {
    messageIds: readonly UsosId[]
}

export interface MailingCheckMessagesStatusParams {
    message_ids: readonly UsosId[]
}

export interface MailingSendSimpleByTemplateOptions {
    subjectTemplate: string
    contentTemplate: string
    recipients: readonly M.MailingTemplateRecipient[]
    fromName?: string
    fromEmail?: string
    sendSummaryTo?: string
    lang?: "pl" | "en"
}

export interface MailingSendSimpleByTemplateParams {
    subject_template: string
    content_template: string
    recipients: string
    from_name?: string
    from_email?: string
    send_summary_to?: string
    lang?: "pl" | "en"
}

export interface MailingSendSimpleMessageOptions {
    subject: string
    content: string
    recipients: readonly string[]
    fromName?: string
    contentFormat?: M.MailingContentFormat
    fromEmail?: string
    sendSummaryTo?: string
    lang?: "pl" | "en"
}

export interface MailingSendSimpleMessageParams {
    subject: string
    content: string
    recipients: readonly string[]
    from_name?: string
    content_format?: M.MailingContentFormat
    from_email?: string
    send_summary_to?: string
    lang?: "pl" | "en"
}

export interface MailingSendSimpleMessagesOptions {
    paramSets: readonly M.MailingSimpleMessageInput[]
}

export interface MailingSendSimpleMessagesParams {
    param_sets: string
}

export interface MailingSystemStatusOptions {}

export type MailingSystemStatusParams = Record<string, never>
