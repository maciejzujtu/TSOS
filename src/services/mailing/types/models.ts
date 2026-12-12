import type { UsosId } from "@/types/common"

export type MailingRecipientStatus = "pending" | "sent" | "error"
export type MailingContentFormat = "plain" | "html"

export interface MailingMessageStatus {
    finished: boolean
    sent_successfully: boolean
    status_by_recipient: Record<string, MailingRecipientStatus>
}

export interface MailingMessageCounts {
    sent: number
    errors: number
    pending: number
}

export interface MailingQueuedMessage {
    success: true
    message_id: UsosId
}

export interface MailingSystemStatus {
    total_pending_message_count: number
    my_pending_message_count?: number
    daemon_running: boolean
}

export interface MailingTemplateRecipient {
    email: string
    vars: Readonly<Record<string, string | number>>
}

/** Wire parameter sets embedded in the API's JSON batch parameter. */
export interface MailingSimpleMessageInput {
    subject: string
    content: string
    recipients: string
    from_name?: string
    content_format?: MailingContentFormat
    from_email?: string
    send_summary_to?: string
    lang?: "pl" | "en"
}
