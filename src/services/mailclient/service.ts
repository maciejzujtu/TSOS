import type { RequestExecutor } from "@/core/requester"
import { mailclientEndpoints } from "@/services/mailclient/endpoints"
import type * as T from "@/services/mailclient/types"

export class MailclientService {
    public constructor(private readonly request: RequestExecutor) {}

    public async getAttachment(
        options: T.MailclientAttachmentOptions,
    ): Promise<T.MailclientAttachment> {
        return await this.request.request(mailclientEndpoints.attachment, {
            params: {
                attachment_id: options.attachmentId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getAttachments(
        options: T.MailclientAttachmentsOptions,
    ): Promise<Record<string, T.MailclientAttachment | null>> {
        return await this.request.request(mailclientEndpoints.attachments, {
            params: {
                attachment_ids: options.attachmentIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getCaseCategory(
        options: T.MailclientCaseCategoryOptions,
    ): Promise<T.MailclientCaseCategory> {
        return await this.request.request(mailclientEndpoints.caseCategory, {
            params: {
                case_category_id: options.caseCategoryId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getCaseCategories(
        options: T.MailclientCasesCategoriesOptions = {},
    ): Promise<T.MailclientCaseCategoryEmail[]> {
        return await this.request.request(mailclientEndpoints.casesCategories, {
            params: {
                active_only: options.activeOnly,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async copyMessage(
        options: T.MailclientCopyMessageOptions,
    ): Promise<T.MailclientCreatedMessage> {
        return await this.request.request(mailclientEndpoints.copyMessage, {
            params: {
                message_id: options.messageId,
            },
            token: options.accessToken,
        })
    }

    public async createAndSendMessage(
        options: T.MailclientCreateAndSendMessageOptions,
    ): Promise<T.MailclientCreatedMessage> {
        if (Array.from(options.subject).length > 200) {
            throw new RangeError("subject exceeds 200 characters")
        }
        if (Array.from(options.content).length > 15000) {
            throw new RangeError("content exceeds 15000 characters")
        }
        return await this.request.request(mailclientEndpoints.createAndSendMessage, {
            params: {
                subject: options.subject,
                content: options.content,
                lang: options.lang,
                primary_group_ids: options.primaryGroupIds,
                custom_group_ids: options.customGroupIds,
                user_ids: options.userIds,
                emails: options.emails,
                send_summary: options.sendSummary,
                send_to_myself: options.sendToMyself,
                content_format: options.contentFormat,
            },
            token: options.accessToken,
        })
    }

    public async createMessage(
        options: T.MailclientCreateMessageOptions = {},
    ): Promise<T.MailclientCreatedMessage> {
        if (options.subject !== undefined && Array.from(options.subject).length > 200) {
            throw new RangeError("subject exceeds 200 characters")
        }
        if (options.content !== undefined && Array.from(options.content).length > 15000) {
            throw new RangeError("content exceeds 15000 characters")
        }
        return await this.request.request(mailclientEndpoints.createMessage, {
            params: {
                subject: options.subject,
                from_inst_address_id:
                    options.fromInstAddressId === null ? "null" : options.fromInstAddressId,
                content: options.content,
                content_format: options.contentFormat,
                send_summary: options.sendSummary,
                send_to_myself: options.sendToMyself,
                attachments_lifetime: options.attachmentsLifetime,
            },
            token: options.accessToken,
        })
    }

    public async deleteAttachments(
        options: T.MailclientDeleteAttachmentsOptions,
    ): Promise<T.MailclientDeletedItems> {
        return await this.request.request(mailclientEndpoints.deleteAttachments, {
            params: {
                attachment_ids: options.attachmentIds,
            },
            token: options.accessToken,
        })
    }

    public async deleteMessages(
        options: T.MailclientDeleteMessagesOptions,
    ): Promise<T.MailclientDeletedItems> {
        return await this.request.request(mailclientEndpoints.deleteMessages, {
            params: {
                message_ids: options.messageIds,
            },
            token: options.accessToken,
        })
    }

    public async getMessage(options: T.MailclientMessageOptions): Promise<T.MailclientMessage> {
        return await this.request.request(mailclientEndpoints.message, {
            params: {
                message_id: options.messageId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getMessageAddressLimit(
        options: T.MailclientMessageAddressLimitOptions = {},
    ): Promise<T.MailclientAddressLimit> {
        return await this.request.request(mailclientEndpoints.messageAddressLimit, {
            token: options.accessToken,
        })
    }

    public async getMessages(
        options: T.MailclientMessagesOptions,
    ): Promise<Record<string, T.MailclientMessage | null>> {
        return await this.request.request(mailclientEndpoints.messages, {
            params: {
                message_ids: options.messageIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async putAttachment(
        options: T.MailclientPutAttachmentOptions,
    ): Promise<T.MailclientCreatedAttachment> {
        if (options.filename !== undefined && Array.from(options.filename).length > 100) {
            throw new RangeError("filename exceeds 100 characters")
        }
        if (options.description !== undefined && Array.from(options.description).length > 200) {
            throw new RangeError("description exceeds 200 characters")
        }
        const body = new FormData()
        const filename =
            options.filename ??
            (typeof File !== "undefined" && options.data instanceof File
                ? options.data.name
                : "upload")
        if (Array.from(filename).length > 100) {
            throw new RangeError("filename exceeds 100 characters")
        }
        body.append("data", options.data, filename)
        return await this.request.request(mailclientEndpoints.putAttachment, {
            params: {
                message_id: options.messageId,
                filename: options.filename,
                content_type: options.contentType,
                description: options.description,
            },
            body,
            token: options.accessToken,
        })
    }

    public async getRecipients(
        options: T.MailclientRecipientsOptions,
    ): Promise<T.MailclientRecipient[]> {
        return await this.request.request(mailclientEndpoints.recipients, {
            params: {
                message_id: options.messageId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getRecipientsGroup(
        options: T.MailclientRecipientsGroupOptions,
    ): Promise<T.MailclientRecipientsGroup> {
        return await this.request.request(mailclientEndpoints.recipientsGroup, {
            params: {
                message_id: options.messageId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async refreshRecipients(
        options: T.MailclientRefreshRecipientsOptions,
    ): Promise<T.MailclientEmptyResult> {
        return await this.request.request(mailclientEndpoints.refreshRecipients, {
            params: {
                message_id: options.messageId,
                email_source: options.emailSource,
            },
            token: options.accessToken,
        })
    }

    public async retrySendMessage(
        options: T.MailclientRetrySendMessageOptions,
    ): Promise<T.MailclientEmptyResult> {
        return await this.request.request(mailclientEndpoints.retrySendMessage, {
            params: {
                message_id: options.messageId,
                lang: options.lang,
            },
            token: options.accessToken,
        })
    }

    public async sendMessage(
        options: T.MailclientSendMessageOptions,
    ): Promise<T.MailclientEmptyResult> {
        return await this.request.request(mailclientEndpoints.sendMessage, {
            params: {
                message_id: options.messageId,
                lang: options.lang,
            },
            token: options.accessToken,
        })
    }

    public async updateAttachment(
        options: T.MailclientUpdateAttachmentOptions,
    ): Promise<T.MailclientEmptyResult> {
        if (Array.from(options.description).length > 200) {
            throw new RangeError("description exceeds 200 characters")
        }
        return await this.request.request(mailclientEndpoints.updateAttachment, {
            params: {
                attachment_id: options.attachmentId,
                description: options.description,
            },
            token: options.accessToken,
        })
    }

    public async updateMessage(
        options: T.MailclientUpdateMessageOptions,
    ): Promise<T.MailclientEmptyResult> {
        if (options.subject !== undefined && Array.from(options.subject).length > 200) {
            throw new RangeError("subject exceeds 200 characters")
        }
        if (options.content !== undefined && Array.from(options.content).length > 15000) {
            throw new RangeError("content exceeds 15000 characters")
        }
        return await this.request.request(mailclientEndpoints.updateMessage, {
            params: {
                message_id: options.messageId,
                subject: options.subject,
                from_inst_address_id:
                    options.fromInstAddressId === null ? "null" : options.fromInstAddressId,
                content: options.content,
                content_format: options.contentFormat,
                send_summary: options.sendSummary,
                send_to_myself: options.sendToMyself,
                attachments_lifetime: options.attachmentsLifetime,
            },
            token: options.accessToken,
        })
    }

    public async updateRecipientsGroup(
        options: T.MailclientUpdateRecipientsGroupOptions,
    ): Promise<T.MailclientEmptyResult> {
        return await this.request.request(mailclientEndpoints.updateRecipientsGroup, {
            params: {
                message_id: options.messageId,
                primary_group_ids: options.primaryGroupIds,
                custom_group_ids: options.customGroupIds,
                user_ids: options.userIds,
                emails: options.emails,
                strict: options.strict,
            },
            token: options.accessToken,
        })
    }

    public async getUserMessages(
        options: T.MailclientUserOptions = {},
    ): Promise<T.MailclientMessage[]> {
        return await this.request.request(mailclientEndpoints.user, {
            params: {
                fields: options.fields,
                status: options.status,
            },
            token: options.accessToken,
        })
    }
}
