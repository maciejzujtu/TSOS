import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"
import type * as M from "@/services/mailclient/types/models"

export interface MailclientAttachmentOptions {
    attachmentId: UsosId
    fields?: readonly M.MailclientAttachmentField[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientAttachmentParams {
    attachment_id: UsosId
    fields?: readonly M.MailclientAttachmentField[]
}

export interface MailclientAttachmentsOptions {
    attachmentIds: readonly UsosId[]
    fields?: readonly M.MailclientAttachmentField[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientAttachmentsParams {
    attachment_ids: readonly UsosId[]
    fields?: readonly M.MailclientAttachmentField[]
}

export interface MailclientCaseCategoryOptions {
    caseCategoryId: UsosId
    fields?: readonly M.MailclientCaseCategoryField[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientCaseCategoryParams {
    case_category_id: UsosId
    fields?: readonly M.MailclientCaseCategoryField[]
}

export interface MailclientCasesCategoriesOptions {
    activeOnly?: boolean
    fields?: readonly M.MailclientCaseCategoryEmailField[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientCasesCategoriesParams {
    active_only?: boolean
    fields?: readonly M.MailclientCaseCategoryEmailField[]
}

export interface MailclientCopyMessageOptions {
    messageId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MailclientCopyMessageParams {
    message_id: UsosId
}

export interface MailclientCreateAndSendMessageOptions {
    subject: string
    content: string
    lang?: "pl" | "en"
    primaryGroupIds?: readonly string[]
    customGroupIds?: readonly UsosId[]
    userIds?: readonly UsosId[]
    emails?: readonly string[]
    sendSummary?: boolean
    sendToMyself?: boolean
    contentFormat?: M.MailclientContentFormat
    accessToken?: AccessTokenCredentials
}

export interface MailclientCreateAndSendMessageParams {
    subject: string
    content: string
    lang?: "pl" | "en"
    primary_group_ids?: readonly string[]
    custom_group_ids?: readonly UsosId[]
    user_ids?: readonly UsosId[]
    emails?: readonly string[]
    send_summary?: boolean
    send_to_myself?: boolean
    content_format?: M.MailclientContentFormat
}

export interface MailclientCreateMessageOptions {
    subject?: string
    fromInstAddressId?: UsosId | null
    content?: string
    contentFormat?: M.MailclientContentFormat
    sendSummary?: boolean
    sendToMyself?: boolean
    attachmentsLifetime?: number
    accessToken?: AccessTokenCredentials
}

export interface MailclientCreateMessageParams {
    subject?: string
    from_inst_address_id?: UsosId | "null"
    content?: string
    content_format?: M.MailclientContentFormat
    send_summary?: boolean
    send_to_myself?: boolean
    attachments_lifetime?: number
}

export interface MailclientDeleteAttachmentsOptions {
    attachmentIds: readonly UsosId[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientDeleteAttachmentsParams {
    attachment_ids: readonly UsosId[]
}

export interface MailclientDeleteMessagesOptions {
    messageIds: readonly UsosId[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientDeleteMessagesParams {
    message_ids: readonly UsosId[]
}

export interface MailclientMessageOptions {
    messageId: UsosId
    fields?: readonly M.MailclientMessageField[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientMessageParams {
    message_id: UsosId
    fields?: readonly M.MailclientMessageField[]
}

export interface MailclientMessageAddressLimitOptions {
    accessToken?: AccessTokenCredentials
}

export type MailclientMessageAddressLimitParams = Record<string, never>

export interface MailclientMessagesOptions {
    messageIds: readonly UsosId[]
    fields?: readonly M.MailclientMessagePrimaryField[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientMessagesParams {
    message_ids: readonly UsosId[]
    fields?: readonly M.MailclientMessagePrimaryField[]
}

export interface MailclientPutAttachmentOptions {
    messageId: UsosId
    data: Blob
    filename?: string
    contentType?: string
    description?: string
    accessToken?: AccessTokenCredentials
}

export interface MailclientPutAttachmentParams {
    message_id: UsosId
    filename?: string
    content_type?: string
    description?: string
}

export interface MailclientRecipientsOptions {
    messageId: UsosId
    fields: readonly M.MailclientRecipientField[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientRecipientsParams {
    message_id: UsosId
    fields: readonly M.MailclientRecipientField[]
}

export interface MailclientRecipientsGroupOptions {
    messageId: UsosId
    fields: readonly M.MailclientRecipientsGroupField[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientRecipientsGroupParams {
    message_id: UsosId
    fields: readonly M.MailclientRecipientsGroupField[]
}

export interface MailclientRefreshRecipientsOptions {
    messageId: UsosId
    emailSource?: M.MailclientEmailSource
    accessToken?: AccessTokenCredentials
}

export interface MailclientRefreshRecipientsParams {
    message_id: UsosId
    email_source?: M.MailclientEmailSource
}

export interface MailclientRetrySendMessageOptions {
    messageId: UsosId
    lang?: "pl" | "en"
    accessToken?: AccessTokenCredentials
}

export interface MailclientRetrySendMessageParams {
    message_id: UsosId
    lang?: "pl" | "en"
}

export interface MailclientSendMessageOptions {
    messageId: UsosId
    lang?: "pl" | "en"
    accessToken?: AccessTokenCredentials
}

export interface MailclientSendMessageParams {
    message_id: UsosId
    lang?: "pl" | "en"
}

export interface MailclientUpdateAttachmentOptions {
    attachmentId: UsosId
    description: string
    accessToken?: AccessTokenCredentials
}

export interface MailclientUpdateAttachmentParams {
    attachment_id: UsosId
    description: string
}

export interface MailclientUpdateMessageOptions {
    messageId: UsosId
    subject?: string
    fromInstAddressId?: UsosId | null
    content?: string
    contentFormat?: M.MailclientContentFormat
    sendSummary?: boolean
    sendToMyself?: boolean
    attachmentsLifetime?: number
    accessToken?: AccessTokenCredentials
}

export interface MailclientUpdateMessageParams {
    message_id: UsosId
    subject?: string
    from_inst_address_id?: UsosId | "null"
    content?: string
    content_format?: M.MailclientContentFormat
    send_summary?: boolean
    send_to_myself?: boolean
    attachments_lifetime?: number
}

export interface MailclientUpdateRecipientsGroupOptions {
    messageId: UsosId
    primaryGroupIds?: readonly string[]
    customGroupIds?: readonly UsosId[]
    userIds?: readonly UsosId[]
    emails?: readonly string[]
    strict?: boolean
    accessToken?: AccessTokenCredentials
}

export interface MailclientUpdateRecipientsGroupParams {
    message_id: UsosId
    primary_group_ids?: readonly string[]
    custom_group_ids?: readonly UsosId[]
    user_ids?: readonly UsosId[]
    emails?: readonly string[]
    strict?: boolean
}

export interface MailclientUserOptions {
    fields?: readonly M.MailclientMessagePrimaryField[]
    status?: readonly M.MailclientMessageStatus[]
    accessToken?: AccessTokenCredentials
}

export interface MailclientUserParams {
    fields?: readonly M.MailclientMessagePrimaryField[]
    status?: readonly M.MailclientMessageStatus[]
}
