import type { RequestExecutor } from "@/core/requester"
import { surveysEndpoints } from "@/services/surveys/endpoints"
import type * as T from "@/services/surveys/types"

export class SurveysService {
    public constructor(private readonly request: RequestExecutor) {}

    /** @deprecated Use services/surveys/fill_out2. */
    public async fillOut(options: T.SurveysFillOutOptions): Promise<T.SurveysFillOutResult> {
        return await this.request.request(surveysEndpoints.fillOut, {
            params: {
                survey_id: options.surveyId,
                answers: JSON.stringify(options.answers),
                comment: options.comment,
            },
            token: options.accessToken,
        })
    }

    /** @deprecated Use services/surveys/survey2. */
    public async getSurvey(options: T.SurveysSurveyOptions): Promise<T.SurveysSurveyResult> {
        return await this.request.request(surveysEndpoints.survey, {
            params: {
                survey_id: options.surveyId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @deprecated Use services/surveys/surveys2. */
    public async getSurveys(options: T.SurveysSurveysOptions): Promise<T.SurveysSurveysResult> {
        return await this.request.request(surveysEndpoints.surveys, {
            params: {
                survey_ids: options.surveyIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @deprecated Use services/surveys/surveys_about_me2. */
    public async getSurveysAboutMe(
        options: T.SurveysSurveysAboutMeOptions = {},
    ): Promise<T.SurveysSurveysAboutMeResult> {
        return await this.request.request(surveysEndpoints.surveysAboutMe, {
            params: {
                term_ids: options.termIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @deprecated Use services/surveys/surveys_to_fill2. */
    public async getSurveysToFill(
        options: T.SurveysSurveysToFillOptions = {},
    ): Promise<T.SurveysSurveysToFillResult> {
        return await this.request.request(surveysEndpoints.surveysToFill, {
            params: {
                include_filled_out: options.includeFilledOut,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async fillOut2(options: T.SurveysFillOut2Options): Promise<T.SurveysFillOut2Result> {
        return await this.request.request(surveysEndpoints.fillOut2, {
            params: {
                survey_id: options.surveyId,
                answers: JSON.stringify(options.answers),
                comment: options.comment === null ? "null" : options.comment,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getSurvey2(options: T.SurveysSurvey2Options): Promise<T.SurveysSurvey2Result> {
        return await this.request.request(surveysEndpoints.survey2, {
            params: {
                survey_id: options.surveyId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getSurveys2(options: T.SurveysSurveys2Options): Promise<T.SurveysSurveys2Result> {
        return await this.request.request(surveysEndpoints.surveys2, {
            params: {
                survey_ids: options.surveyIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getSurveysAboutMe2(
        options: T.SurveysSurveysAboutMe2Options = {},
    ): Promise<T.SurveysSurveysAboutMe2Result> {
        return await this.request.request(surveysEndpoints.surveysAboutMe2, {
            params: {
                term_ids: options.termIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getSurveysToFill2(
        options: T.SurveysSurveysToFill2Options = {},
    ): Promise<T.SurveysSurveysToFill2Result> {
        return await this.request.request(surveysEndpoints.surveysToFill2, {
            params: {
                include_filled_out: options.includeFilledOut,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }
}
