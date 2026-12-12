import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/slips/types"

export interface SlipsEndpoints {
    addQuestion: EndpointDefinition<T.SlipsAddQuestionParams, T.SlipsAddQuestionResult>
    createTemplate: EndpointDefinition<T.SlipsCreateTemplateParams, T.SlipsCreateTemplateResult>
    deleteQuestion: EndpointDefinition<T.SlipsDeleteQuestionParams, T.SlipsDeleteQuestionResult>
    deleteSlip: EndpointDefinition<T.SlipsDeleteSlipParams, T.SlipsDeleteSlipResult>
    deleteTemplate: EndpointDefinition<T.SlipsDeleteTemplateParams, T.SlipsDeleteTemplateResult>
    issueSlip: EndpointDefinition<T.SlipsIssueSlipParams, T.SlipsIssueSlipResult>
    question: EndpointDefinition<T.SlipsQuestionParams, T.SlipsQuestionResult>
    questions: EndpointDefinition<T.SlipsQuestionsParams, T.SlipsQuestionsResult>
    searchAnswerer: EndpointDefinition<T.SlipsSearchAnswererParams, T.SlipsSearchAnswererResult>
    searchIssuer: EndpointDefinition<T.SlipsSearchIssuerParams, T.SlipsSearchIssuerResult>
    searchSlips: EndpointDefinition<T.SlipsSearchSlipsParams, T.SlipsSearchSlipsResult>
    searchTemplates: EndpointDefinition<T.SlipsSearchTemplatesParams, T.SlipsSearchTemplatesResult>
    slip: EndpointDefinition<T.SlipsSlipParams, T.SlipsSlipResult>
    slipquestion: EndpointDefinition<T.SlipsSlipquestionParams, T.SlipsSlipquestionResult>
    slipquestions: EndpointDefinition<T.SlipsSlipquestionsParams, T.SlipsSlipquestionsResult>
    slips: EndpointDefinition<T.SlipsSlipsParams, T.SlipsSlipsResult>
    template: EndpointDefinition<T.SlipsTemplateParams, T.SlipsTemplateResult>
    templates: EndpointDefinition<T.SlipsTemplatesParams, T.SlipsTemplatesResult>
    toBeAnswered: EndpointDefinition<T.SlipsToBeAnsweredParams, T.SlipsToBeAnsweredResult>
    trigger: EndpointDefinition<T.SlipsTriggerParams, T.SlipsTriggerResult>
    triggerIndex: EndpointDefinition<T.SlipsTriggerIndexParams, T.SlipsTriggerIndexResult>
    triggers: EndpointDefinition<T.SlipsTriggersParams, T.SlipsTriggersResult>
    updateQuestion: EndpointDefinition<T.SlipsUpdateQuestionParams, T.SlipsUpdateQuestionResult>
    updateSlip: EndpointDefinition<T.SlipsUpdateSlipParams, T.SlipsUpdateSlipResult>
    updateSlipquestion: EndpointDefinition<
        T.SlipsUpdateSlipquestionParams,
        T.SlipsUpdateSlipquestionResult
    >
    updateTemplate: EndpointDefinition<T.SlipsUpdateTemplateParams, T.SlipsUpdateTemplateResult>
    userRoles: EndpointDefinition<T.SlipsUserRolesParams, T.SlipsUserRolesResult>
}

export const slipsEndpoints: SlipsEndpoints = {
    addQuestion: {
        path: "services/slips/add_question",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips_admin"],
        },
    },
    createTemplate: {
        path: "services/slips/create_template",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips_admin"],
        },
    },
    deleteQuestion: {
        path: "services/slips/delete_question",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips_admin"],
        },
    },
    deleteSlip: {
        path: "services/slips/delete_slip",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    deleteTemplate: {
        path: "services/slips/delete_template",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips_admin"],
        },
    },
    issueSlip: {
        path: "services/slips/issue_slip",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    question: {
        path: "services/slips/question",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    questions: {
        path: "services/slips/questions",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    searchAnswerer: {
        path: "services/slips/search_answerer",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    searchIssuer: {
        path: "services/slips/search_issuer",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    searchSlips: {
        path: "services/slips/search_slips",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    searchTemplates: {
        path: "services/slips/search_templates",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    slip: {
        path: "services/slips/slip",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    slipquestion: {
        path: "services/slips/slipquestion",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    slipquestions: {
        path: "services/slips/slipquestions",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    slips: {
        path: "services/slips/slips",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    template: {
        path: "services/slips/template",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    templates: {
        path: "services/slips/templates",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    toBeAnswered: {
        path: "services/slips/to_be_answered",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    trigger: {
        path: "services/slips/trigger",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    triggerIndex: {
        path: "services/slips/trigger_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    triggers: {
        path: "services/slips/triggers",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    updateQuestion: {
        path: "services/slips/update_question",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips_admin"],
        },
    },
    updateSlip: {
        path: "services/slips/update_slip",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    updateSlipquestion: {
        path: "services/slips/update_slipquestion",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips"],
        },
    },
    updateTemplate: {
        path: "services/slips/update_template",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["slips_admin"],
        },
    },
    userRoles: {
        path: "services/slips/user_roles",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
}
