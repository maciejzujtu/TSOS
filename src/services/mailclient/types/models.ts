import type { Faculty } from "@/services/fac/types"
import type { User } from "@/services/users/types"
import type { LangDict, UsosId } from "@/types/common"

export type MailclientMessageStatus = "draft" | "pending" | "sent" | "error"
export type MailclientContentFormat = "plain" | "html"
export type MailclientEmptyResult = Record<string, never>
export type MailclientEmailSource =
    "primary_only" | "alt_only" | "primary_preferred" | "alt_preferred"

export interface MailclientAttachment {
    id?: UsosId
    filename?: string
    size?: number
    description?: string
    url?: string
}

export interface MailclientInstitutionalAddress {
    id?: UsosId
    name?: LangDict
    email?: string
    faculty?: Faculty
}

export interface MailclientMessage {
    id?: UsosId
    from_inst_address?: MailclientInstitutionalAddress | null
    subject?: string
    status?: MailclientMessageStatus
    date?: string
    send_summary?: boolean
    send_to_myself?: boolean
    content?: string
    content_format?: MailclientContentFormat
    attachments_lifetime?: number
    recipients_valid?: boolean
    recipients_count?: number
    emails_count?: number
    attachments?: MailclientAttachment[]
}

export interface MailclientCaseCategory {
    id?: UsosId
    name?: LangDict
    description?: LangDict
}

export interface MailclientCaseCategoryEmail {
    id?: UsosId
    email?: string
    email_description?: LangDict
    is_active?: boolean
    faculty?: Faculty
    case_category?: MailclientCaseCategory
}

export interface MailclientRecipient {
    email?: string | null
    user?: User | null
    status?: "pending" | "error" | "sent" | null
}

export interface MailclientPrimaryGroup {
    id?: string
    access?: "full" | "partial" | "none"
    auto_assigned?: boolean | "none"
    admin_access?: "full" | "partial"
    name?: LangDict
}

export interface MailclientCustomGroup {
    id?: UsosId
    name?: string
}

export interface MailclientRecipientsGroup {
    primary_groups?: MailclientPrimaryGroup[]
    custom_groups?: MailclientCustomGroup[]
    users?: User[]
    emails?: string[]
}

export interface MailclientCreatedMessage {
    message_id: UsosId
}
export interface MailclientCreatedAttachment {
    attachment_id: UsosId
}
export interface MailclientDeletedItems {
    matched: UsosId[]
}
export interface MailclientAddressLimit {
    limit: number | null
}

export type MailclientAttachmentField = keyof MailclientAttachment
export type MailclientMessagePrimaryField =
    "id" | "from_inst_address" | "subject" | "status" | "date" | `from_inst_address[${string}]`
export type MailclientMessageField =
    keyof MailclientMessage | `from_inst_address[${string}]` | `attachments[${string}]`
export type MailclientCaseCategoryField = keyof MailclientCaseCategory
export type MailclientCaseCategoryEmailField =
    keyof MailclientCaseCategoryEmail | `faculty[${string}]` | `case_category[${string}]`
export type MailclientRecipientField = keyof MailclientRecipient | `user[${string}]`
export type MailclientRecipientsGroupField =
    | keyof MailclientRecipientsGroup
    | `primary_groups[${string}]`
    | `custom_groups[${string}]`
    | `users[${string}]`
