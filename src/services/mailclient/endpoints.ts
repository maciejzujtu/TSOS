import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/mailclient/types"

export interface MailclientEndpoints {
    attachment: EndpointDefinition<T.MailclientAttachmentParams, T.MailclientAttachment>
    attachments: EndpointDefinition<
        T.MailclientAttachmentsParams,
        Record<string, T.MailclientAttachment | null>
    >
    caseCategory: EndpointDefinition<T.MailclientCaseCategoryParams, T.MailclientCaseCategory>
    casesCategories: EndpointDefinition<
        T.MailclientCasesCategoriesParams,
        T.MailclientCaseCategoryEmail[]
    >
    copyMessage: EndpointDefinition<T.MailclientCopyMessageParams, T.MailclientCreatedMessage>
    createAndSendMessage: EndpointDefinition<
        T.MailclientCreateAndSendMessageParams,
        T.MailclientCreatedMessage
    >
    createMessage: EndpointDefinition<T.MailclientCreateMessageParams, T.MailclientCreatedMessage>
    deleteAttachments: EndpointDefinition<
        T.MailclientDeleteAttachmentsParams,
        T.MailclientDeletedItems
    >
    deleteMessages: EndpointDefinition<T.MailclientDeleteMessagesParams, T.MailclientDeletedItems>
    message: EndpointDefinition<T.MailclientMessageParams, T.MailclientMessage>
    messageAddressLimit: EndpointDefinition<
        T.MailclientMessageAddressLimitParams,
        T.MailclientAddressLimit
    >
    messages: EndpointDefinition<
        T.MailclientMessagesParams,
        Record<string, T.MailclientMessage | null>
    >
    putAttachment: EndpointDefinition<
        T.MailclientPutAttachmentParams,
        T.MailclientCreatedAttachment
    >
    recipients: EndpointDefinition<T.MailclientRecipientsParams, T.MailclientRecipient[]>
    recipientsGroup: EndpointDefinition<
        T.MailclientRecipientsGroupParams,
        T.MailclientRecipientsGroup
    >
    refreshRecipients: EndpointDefinition<
        T.MailclientRefreshRecipientsParams,
        T.MailclientEmptyResult
    >
    retrySendMessage: EndpointDefinition<
        T.MailclientRetrySendMessageParams,
        T.MailclientEmptyResult
    >
    sendMessage: EndpointDefinition<T.MailclientSendMessageParams, T.MailclientEmptyResult>
    updateAttachment: EndpointDefinition<
        T.MailclientUpdateAttachmentParams,
        T.MailclientEmptyResult
    >
    updateMessage: EndpointDefinition<T.MailclientUpdateMessageParams, T.MailclientEmptyResult>
    updateRecipientsGroup: EndpointDefinition<
        T.MailclientUpdateRecipientsGroupParams,
        T.MailclientEmptyResult
    >
    user: EndpointDefinition<T.MailclientUserParams, T.MailclientMessage[]>
}

export const mailclientEndpoints: MailclientEndpoints = {
    attachment: {
        path: "services/mailclient/attachment",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    attachments: {
        path: "services/mailclient/attachments",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    caseCategory: {
        path: "services/mailclient/case_category",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    casesCategories: {
        path: "services/mailclient/cases_categories",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    copyMessage: {
        path: "services/mailclient/copy_message",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    createAndSendMessage: {
        path: "services/mailclient/create_and_send_message",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
            scopes: ["mailclient"],
        },
    },
    createMessage: {
        path: "services/mailclient/create_message",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    deleteAttachments: {
        path: "services/mailclient/delete_attachments",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    deleteMessages: {
        path: "services/mailclient/delete_messages",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    message: {
        path: "services/mailclient/message",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    messageAddressLimit: {
        path: "services/mailclient/message_address_limit",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    messages: {
        path: "services/mailclient/messages",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    putAttachment: {
        path: "services/mailclient/put_attachment",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    recipients: {
        path: "services/mailclient/recipients",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    recipientsGroup: {
        path: "services/mailclient/recipients_group",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    refreshRecipients: {
        path: "services/mailclient/refresh_recipients",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    retrySendMessage: {
        path: "services/mailclient/retry_send_message",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    sendMessage: {
        path: "services/mailclient/send_message",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    updateAttachment: {
        path: "services/mailclient/update_attachment",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    updateMessage: {
        path: "services/mailclient/update_message",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    updateRecipientsGroup: {
        path: "services/mailclient/update_recipients_group",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
    user: {
        path: "services/mailclient/user",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["mailclient"],
        },
    },
}
