import type { UsosId } from "@/types/common"
import type { RequestExecutor } from "@/core/requester"
import { mailingEndpoints } from "@/services/mailing/endpoints"
import type * as T from "@/services/mailing/types"

export class MailingService {
    public constructor(private readonly request: RequestExecutor) {}

    public async checkMessageStatus(
        options: T.MailingCheckMessageStatusOptions,
    ): Promise<T.MailingMessageStatus> {
        return await this.request.request(mailingEndpoints.checkMessageStatus, {
            params: {
                message_id: options.messageId,
            },
        })
    }

    public async checkMessagesStatus(
        options: T.MailingCheckMessagesStatusOptions,
    ): Promise<Record<string, T.MailingMessageCounts>> {
        return await this.request.request(mailingEndpoints.checkMessagesStatus, {
            params: {
                message_ids: options.messageIds,
            },
        })
    }

    public async sendSimpleByTemplate(
        options: T.MailingSendSimpleByTemplateOptions,
    ): Promise<UsosId[]> {
        if (options.fromName !== undefined && Array.from(options.fromName).length > 100) {
            throw new RangeError("from_name exceeds 100 characters")
        }
        if (options.fromEmail !== undefined && Array.from(options.fromEmail).length > 100) {
            throw new RangeError("from_email exceeds 100 characters")
        }
        return await this.request.request(mailingEndpoints.sendSimpleByTemplate, {
            params: {
                subject_template: options.subjectTemplate,
                content_template: options.contentTemplate,
                recipients: JSON.stringify(options.recipients),
                from_name: options.fromName,
                from_email: options.fromEmail,
                send_summary_to: options.sendSummaryTo,
                lang: options.lang,
            },
        })
    }

    public async sendSimpleMessage(
        options: T.MailingSendSimpleMessageOptions,
    ): Promise<T.MailingQueuedMessage> {
        if (Array.from(options.subject).length > 200) {
            throw new RangeError("subject exceeds 200 characters")
        }
        if (Array.from(options.content).length > 15000) {
            throw new RangeError("content exceeds 15000 characters")
        }
        if (options.fromName !== undefined && Array.from(options.fromName).length > 100) {
            throw new RangeError("from_name exceeds 100 characters")
        }
        if (options.fromEmail !== undefined && Array.from(options.fromEmail).length > 100) {
            throw new RangeError("from_email exceeds 100 characters")
        }
        return await this.request.request(mailingEndpoints.sendSimpleMessage, {
            params: {
                subject: options.subject,
                content: options.content,
                recipients: options.recipients,
                from_name: options.fromName,
                content_format: options.contentFormat,
                from_email: options.fromEmail,
                send_summary_to: options.sendSummaryTo,
                lang: options.lang,
            },
        })
    }

    public async sendSimpleMessages(
        options: T.MailingSendSimpleMessagesOptions,
    ): Promise<(UsosId | false)[]> {
        return await this.request.request(mailingEndpoints.sendSimpleMessages, {
            params: {
                param_sets: JSON.stringify(options.paramSets),
            },
        })
    }

    public async getSystemStatus(
        options: T.MailingSystemStatusOptions = {},
    ): Promise<T.MailingSystemStatus> {
        return await this.request.request(mailingEndpoints.systemStatus, {})
    }
}
