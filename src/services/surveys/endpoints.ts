import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/surveys/types"

export interface SurveysEndpoints {
    fillOut: EndpointDefinition<T.SurveysFillOutParams, T.SurveysFillOutResult>
    survey: EndpointDefinition<T.SurveysSurveyParams, T.SurveysSurveyResult>
    surveys: EndpointDefinition<T.SurveysSurveysParams, T.SurveysSurveysResult>
    surveysAboutMe: EndpointDefinition<T.SurveysSurveysAboutMeParams, T.SurveysSurveysAboutMeResult>
    surveysToFill: EndpointDefinition<T.SurveysSurveysToFillParams, T.SurveysSurveysToFillResult>
    fillOut2: EndpointDefinition<T.SurveysFillOut2Params, T.SurveysFillOut2Result>
    survey2: EndpointDefinition<T.SurveysSurvey2Params, T.SurveysSurvey2Result>
    surveys2: EndpointDefinition<T.SurveysSurveys2Params, T.SurveysSurveys2Result>
    surveysAboutMe2: EndpointDefinition<
        T.SurveysSurveysAboutMe2Params,
        T.SurveysSurveysAboutMe2Result
    >
    surveysToFill2: EndpointDefinition<T.SurveysSurveysToFill2Params, T.SurveysSurveysToFill2Result>
}

export const surveysEndpoints: SurveysEndpoints = {
    fillOut: {
        path: "services/surveys/fill_out",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["surveys_filling"],
        },
    },
    survey: {
        path: "services/surveys/survey",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    surveys: {
        path: "services/surveys/surveys",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    surveysAboutMe: {
        path: "services/surveys/surveys_about_me",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["surveys_reports"],
        },
    },
    surveysToFill: {
        path: "services/surveys/surveys_to_fill",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["surveys_filling"],
        },
    },
    fillOut2: {
        path: "services/surveys/fill_out2",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["surveys_filling"],
        },
    },
    survey2: {
        path: "services/surveys/survey2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    surveys2: {
        path: "services/surveys/surveys2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    surveysAboutMe2: {
        path: "services/surveys/surveys_about_me2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["surveys_reports"],
        },
    },
    surveysToFill2: {
        path: "services/surveys/surveys_to_fill2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["surveys_filling"],
        },
    },
}
