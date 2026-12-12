import type { UsosId } from "@/types/common"
import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/mailing/types"

export interface MailingEndpoints {
    checkMessageStatus: EndpointDefinition<
        T.MailingCheckMessageStatusParams,
        T.MailingMessageStatus
    >
    checkMessagesStatus: EndpointDefinition<
        T.MailingCheckMessagesStatusParams,
        Record<string, T.MailingMessageCounts>
    >
    sendSimpleByTemplate: EndpointDefinition<T.MailingSendSimpleByTemplateParams, UsosId[]>
    sendSimpleMessage: EndpointDefinition<T.MailingSendSimpleMessageParams, T.MailingQueuedMessage>
    sendSimpleMessages: EndpointDefinition<T.MailingSendSimpleMessagesParams, (UsosId | false)[]>
    systemStatus: EndpointDefinition<T.MailingSystemStatusParams, T.MailingSystemStatus>
}

export const mailingEndpoints: MailingEndpoints = {
    checkMessageStatus: {
        path: "services/mailing/check_message_status",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    checkMessagesStatus: {
        path: "services/mailing/check_messages_status",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    sendSimpleByTemplate: {
        path: "services/mailing/send_simple_by_template",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    sendSimpleMessage: {
        path: "services/mailing/send_simple_message",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    sendSimpleMessages: {
        path: "services/mailing/send_simple_messages",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    systemStatus: {
        path: "services/mailing/system_status",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "ignored",
            sslRequired: false,
        },
    },
}
