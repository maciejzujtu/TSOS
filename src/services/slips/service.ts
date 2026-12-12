import type { RequestExecutor } from "@/core/requester"
import { slipsEndpoints } from "@/services/slips/endpoints"
import type * as T from "@/services/slips/types"

/** @beta */
export class SlipsService {
    public constructor(private readonly request: RequestExecutor) {}

    public async addQuestion(
        options: T.SlipsAddQuestionOptions,
    ): Promise<T.SlipsAddQuestionResult> {
        return await this.request.request(slipsEndpoints.addQuestion, {
            params: {
                tpl_id: options.tplId,
                question: options.question,
            },
            token: options.accessToken,
        })
    }

    public async createTemplate(
        options: T.SlipsCreateTemplateOptions,
    ): Promise<T.SlipsCreateTemplateResult> {
        return await this.request.request(slipsEndpoints.createTemplate, {
            params: {
                fac_id: options.facId,
                name: options.name,
                lang: options.lang,
            },
            token: options.accessToken,
        })
    }

    public async deleteQuestion(
        options: T.SlipsDeleteQuestionOptions,
    ): Promise<T.SlipsDeleteQuestionResult> {
        return await this.request.request(slipsEndpoints.deleteQuestion, {
            params: {
                question_id: options.questionId,
            },
            token: options.accessToken,
        })
    }

    public async deleteSlip(options: T.SlipsDeleteSlipOptions): Promise<T.SlipsDeleteSlipResult> {
        return await this.request.request(slipsEndpoints.deleteSlip, {
            params: {
                slip_id: options.slipId,
            },
            token: options.accessToken,
        })
    }

    public async deleteTemplate(
        options: T.SlipsDeleteTemplateOptions,
    ): Promise<T.SlipsDeleteTemplateResult> {
        return await this.request.request(slipsEndpoints.deleteTemplate, {
            params: {
                tpl_id: options.tplId,
            },
            token: options.accessToken,
        })
    }

    public async issueSlip(options: T.SlipsIssueSlipOptions): Promise<T.SlipsIssueSlipResult> {
        return await this.request.request(slipsEndpoints.issueSlip, {
            params: {
                tpl_id: options.tplId,
                client_user_id: options.clientUserId,
                student_programme_id: options.studentProgrammeId,
            },
            token: options.accessToken,
        })
    }

    public async getQuestion(options: T.SlipsQuestionOptions): Promise<T.SlipsQuestionResult> {
        return await this.request.request(slipsEndpoints.question, {
            params: {
                question_id: options.questionId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getQuestions(options: T.SlipsQuestionsOptions): Promise<T.SlipsQuestionsResult> {
        return await this.request.request(slipsEndpoints.questions, {
            params: {
                question_ids: options.questionIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async searchAnswerer(
        options: T.SlipsSearchAnswererOptions,
    ): Promise<T.SlipsSearchAnswererResult> {
        if (
            options.num !== undefined &&
            (!Number.isInteger(options.num) || options.num < 1 || options.num > 20)
        ) {
            throw new RangeError("num must be an integer between 1 and 20")
        }
        if (
            options.start !== undefined &&
            (!Number.isInteger(options.start) || options.start < 0)
        ) {
            throw new RangeError("start must be a nonnegative integer")
        }
        return await this.request.request(slipsEndpoints.searchAnswerer, {
            params: {
                lang: options.lang,
                fields: options.fields,
                query: options.query,
                num: options.num,
                start: options.start,
            },
            token: options.accessToken,
        })
    }

    public async searchIssuer(
        options: T.SlipsSearchIssuerOptions,
    ): Promise<T.SlipsSearchIssuerResult> {
        if (
            options.num !== undefined &&
            (!Number.isInteger(options.num) || options.num < 1 || options.num > 20)
        ) {
            throw new RangeError("num must be an integer between 1 and 20")
        }
        if (
            options.start !== undefined &&
            (!Number.isInteger(options.start) || options.start < 0)
        ) {
            throw new RangeError("start must be a nonnegative integer")
        }
        return await this.request.request(slipsEndpoints.searchIssuer, {
            params: {
                lang: options.lang,
                fields: options.fields,
                query: options.query,
                num: options.num,
                start: options.start,
            },
            token: options.accessToken,
        })
    }

    public async searchSlips(
        options: T.SlipsSearchSlipsOptions,
    ): Promise<T.SlipsSearchSlipsResult> {
        if (
            options.num !== undefined &&
            (!Number.isInteger(options.num) || options.num < 1 || options.num > 100)
        ) {
            throw new RangeError("num must be an integer between 1 and 100")
        }
        if (
            options.start !== undefined &&
            (!Number.isInteger(options.start) || options.start < 0)
        ) {
            throw new RangeError("start must be a nonnegative integer")
        }
        return await this.request.request(slipsEndpoints.searchSlips, {
            params: {
                langpref: options.langpref,
                fields: options.fields,
                tpl_fields: options.tplFields,
                my_role: options.myRole,
                issued_by: options.issuedBy,
                issued_for: options.issuedFor,
                state: options.state,
                tpl_ids: options.tplIds,
                fac_ids: options.facIds,
                programme_ids: options.programmeIds,
                num: options.num,
                start: options.start,
                order_by: options.orderBy,
            },
            token: options.accessToken,
        })
    }

    public async searchTemplates(
        options: T.SlipsSearchTemplatesOptions,
    ): Promise<T.SlipsSearchTemplatesResult> {
        if (
            options.num !== undefined &&
            (!Number.isInteger(options.num) || options.num < 1 || options.num > 100)
        ) {
            throw new RangeError("num must be an integer between 1 and 100")
        }
        if (
            options.start !== undefined &&
            (!Number.isInteger(options.start) || options.start < 0)
        ) {
            throw new RangeError("start must be a nonnegative integer")
        }
        return await this.request.request(slipsEndpoints.searchTemplates, {
            params: {
                langpref: options.langpref,
                query: options.query,
                fields: options.fields,
                issuable_only: options.issuableOnly,
                editable_only: options.editableOnly,
                fac_ids: options.facIds,
                num: options.num,
                start: options.start,
                order_by: options.orderBy,
            },
            token: options.accessToken,
        })
    }

    public async getSlip(options: T.SlipsSlipOptions): Promise<T.SlipsSlipResult> {
        return await this.request.request(slipsEndpoints.slip, {
            params: {
                slip_id: options.slipId,
                fields: options.fields,
                tpl_fields: options.tplFields,
                ctpl_fields: options.ctplFields,
                ctpl_q_fields: options.ctplQFields,
                sq_fields: options.sqFields,
                sq_q_fields: options.sqQFields,
            },
            token: options.accessToken,
        })
    }

    public async getSlipQuestion(
        options: T.SlipsSlipquestionOptions,
    ): Promise<T.SlipsSlipquestionResult> {
        return await this.request.request(slipsEndpoints.slipquestion, {
            params: {
                sq_id: options.sqId,
                fields: options.fields,
                slip_fields: options.slipFields,
                question_fields: options.questionFields,
            },
            token: options.accessToken,
        })
    }

    public async getSlipQuestions(
        options: T.SlipsSlipquestionsOptions,
    ): Promise<T.SlipsSlipquestionsResult> {
        return await this.request.request(slipsEndpoints.slipquestions, {
            params: {
                sq_ids: options.sqIds,
                fields: options.fields,
                question_fields: options.questionFields,
                slip_fields: options.slipFields,
            },
            token: options.accessToken,
        })
    }

    public async getSlips(options: T.SlipsSlipsOptions): Promise<T.SlipsSlipsResult> {
        return await this.request.request(slipsEndpoints.slips, {
            params: {
                slip_ids: options.slipIds,
                fields: options.fields,
                tpl_fields: options.tplFields,
                ctpl_fields: options.ctplFields,
                ctpl_q_fields: options.ctplQFields,
                sq_fields: options.sqFields,
                sq_q_fields: options.sqQFields,
            },
            token: options.accessToken,
        })
    }

    public async getTemplate(options: T.SlipsTemplateOptions): Promise<T.SlipsTemplateResult> {
        return await this.request.request(slipsEndpoints.template, {
            params: {
                tpl_id: options.tplId,
                fields: options.fields,
                question_fields: options.questionFields,
            },
            token: options.accessToken,
        })
    }

    public async getTemplates(options: T.SlipsTemplatesOptions): Promise<T.SlipsTemplatesResult> {
        return await this.request.request(slipsEndpoints.templates, {
            params: {
                tpl_ids: options.tplIds,
                fields: options.fields,
                question_fields: options.questionFields,
            },
            token: options.accessToken,
        })
    }

    public async getToBeAnswered(
        options: T.SlipsToBeAnsweredOptions,
    ): Promise<T.SlipsToBeAnsweredResult> {
        if (
            options.num !== undefined &&
            (!Number.isInteger(options.num) || options.num < 1 || options.num > 100)
        ) {
            throw new RangeError("num must be an integer between 1 and 100")
        }
        if (
            options.start !== undefined &&
            (!Number.isInteger(options.start) || options.start < 0)
        ) {
            throw new RangeError("start must be a nonnegative integer")
        }
        return await this.request.request(slipsEndpoints.toBeAnswered, {
            params: {
                langpref: options.langpref,
                unanswered_before: options.unansweredBefore,
                answer_filter: options.answerFilter,
                fields: options.fields,
                question_fields: options.questionFields,
                slip_fields: options.slipFields,
                num: options.num,
                start: options.start,
                order_by: options.orderBy,
            },
            token: options.accessToken,
        })
    }

    public async getTrigger(options: T.SlipsTriggerOptions): Promise<T.SlipsTriggerResult> {
        return await this.request.request(slipsEndpoints.trigger, {
            params: {
                trigger_id: options.triggerId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getTriggerIndex(
        options: T.SlipsTriggerIndexOptions = {},
    ): Promise<T.SlipsTriggerIndexResult> {
        return await this.request.request(slipsEndpoints.triggerIndex, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getTriggers(options: T.SlipsTriggersOptions): Promise<T.SlipsTriggersResult> {
        return await this.request.request(slipsEndpoints.triggers, {
            params: {
                trigger_ids: options.triggerIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async updateQuestion(
        options: T.SlipsUpdateQuestionOptions,
    ): Promise<T.SlipsUpdateQuestionResult> {
        return await this.request.request(slipsEndpoints.updateQuestion, {
            params: {
                question_id: options.questionId,
                question: options.question,
                desc_for_answerers: options.descForAnswerers,
                is_meaning_changed: options.isMeaningChanged,
                answerers: options.answerers,
                is_included_by_default: options.isIncludedByDefault,
                can_client_answer: options.canClientAnswer,
                can_issuers_answer: options.canIssuersAnswer,
                can_issuers_assign_answerers: options.canIssuersAssignAnswerers,
                is_obsolete: options.isObsolete,
                regexp_cleared: options.regexpCleared,
                regexp_rejected: options.regexpRejected,
                quick_answers: options.quickAnswers,
                trigger_ids: options.triggerIds,
            },
            token: options.accessToken,
        })
    }

    public async updateSlip(options: T.SlipsUpdateSlipOptions): Promise<T.SlipsUpdateSlipResult> {
        return await this.request.request(slipsEndpoints.updateSlip, {
            params: {
                slip_id: options.slipId,
                state: options.state,
                student_programme_id: options.studentProgrammeId,
                issuers_comment: options.issuersComment,
                question_ids: options.questionIds,
            },
            token: options.accessToken,
        })
    }

    public async updateSlipQuestion(
        options: T.SlipsUpdateSlipquestionOptions,
    ): Promise<T.SlipsUpdateSlipquestionResult> {
        return await this.request.request(slipsEndpoints.updateSlipquestion, {
            params: {
                sq_id: options.sqId,
                answer: options.answer,
                extra_answerers: options.extraAnswerers,
            },
            token: options.accessToken,
        })
    }

    public async updateTemplate(
        options: T.SlipsUpdateTemplateOptions,
    ): Promise<T.SlipsUpdateTemplateResult> {
        return await this.request.request(slipsEndpoints.updateTemplate, {
            params: {
                tpl_id: options.tplId,
                fac_id: options.facId,
                name: options.name,
                lang: options.lang,
                state: options.state,
                desc_for_issuers: options.descForIssuers,
                questions_order: options.questionsOrder,
                connected_tpl_ids: options.connectedTplIds,
            },
            token: options.accessToken,
        })
    }

    public async getUserRoles(
        options: T.SlipsUserRolesOptions = {},
    ): Promise<T.SlipsUserRolesResult> {
        return await this.request.request(slipsEndpoints.userRoles, {
            token: options.accessToken,
        })
    }
}
