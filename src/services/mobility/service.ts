import type { RequestExecutor } from "@/core/requester"
import { mobilityEndpoints } from "@/services/mobility/endpoints"
import type * as T from "@/services/mobility/types"

export class MobilityService {
    public constructor(private readonly request: RequestExecutor) {}

    public async getApproval(options: T.MobilityApprovalOptions): Promise<T.MobilityApproval> {
        return await this.request.request(mobilityEndpoints.approval, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async approve(options: T.MobilityApproveOptions): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.approve, {
            params: {
                version_id: options.versionId,
            },
            token: options.accessToken,
        })
    }

    public async cancelApprovals(
        options: T.MobilityCancelApprovalsOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.cancelApprovals, {
            params: {
                version_id: options.versionId,
            },
            token: options.accessToken,
        })
    }

    public async cancelVersion(options: T.MobilityCancelVersionOptions): Promise<T.MobilityId> {
        return await this.request.request(mobilityEndpoints.cancelVersion, {
            params: {
                version_id: options.versionId,
            },
            token: options.accessToken,
        })
    }

    public async getChangeReason(
        options: T.MobilityChangeReasonOptions,
    ): Promise<T.MobilityChangeReason> {
        return await this.request.request(mobilityEndpoints.changeReason, {
            params: {
                id: options.id,
                fields: options.fields,
            },
        })
    }

    public async getChangeReasons(
        options: T.MobilityChangeReasonsOptions,
    ): Promise<T.MobilityChangeReason[]> {
        return await this.request.request(mobilityEndpoints.changeReasons, {
            params: {
                type: options.type,
                fields: options.fields,
            },
        })
    }

    public async getComponent(options: T.MobilityComponentOptions): Promise<T.MobilityComponent> {
        return await this.request.request(mobilityEndpoints.component, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getCoordinatorMobilities(
        options: T.MobilityCoordinatorOptions = {},
    ): Promise<T.MobilityRecord[] | T.MobilityPage> {
        if (options.page !== undefined && options.perPage === undefined) {
            throw new TypeError("page requires perPage")
        }
        for (const value of [options.page, options.perPage]) {
            if (value !== undefined && (!Number.isInteger(value) || value < 1)) {
                throw new RangeError("page and perPage must be positive integers")
            }
        }
        return await this.request.request(mobilityEndpoints.coordinator, {
            params: {
                fields: options.fields,
                la_status: options.laStatus,
                latest_version_status: options.latestVersionStatus,
                faculty_id: options.facultyId,
                country_name: options.countryName,
                receiving_institution_name: options.receivingInstitutionName,
                term_id: options.termId,
                isced: options.isced,
                user_id: options.userId,
                supervisor_id: options.supervisorId,
                organizational_supervisor_id: options.organizationalSupervisorId,
                order_by: options.orderBy,
                page: options.page,
                per_page: options.perPage,
            },
            token: options.accessToken,
        })
    }

    public async createCnr(options: T.MobilityCreateCnrOptions): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.createCnr, {
            params: {
                la_id: options.laId,
            },
            token: options.accessToken,
        })
    }

    public async createComponent(
        options: T.MobilityCreateComponentOptions,
    ): Promise<T.MobilityComponent> {
        if (options.copyFrom === undefined && options.type === undefined) {
            throw new TypeError("createComponent requires type when copyFrom is not supplied")
        }
        return await this.request.request(mobilityEndpoints.createComponent, {
            params: {
                version_id: options.versionId,
                copy_from: options.copyFrom,
                type: options.type,
                la_table: options.laTable,
                course_id: options.courseId,
                points_type_id: options.pointsTypeId,
                points_count: options.pointsCount,
                los_id: options.losId,
                los_code: options.losCode,
                course_name: options.courseName,
                loi_id: options.loiId,
                courses_time: options.coursesTime,
                ects_credits: options.ectsCredits,
                recognition_conditions: options.recognitionConditions,
                short_description: options.shortDescription,
                changes_description: options.changesDescription,
                added_reason_id: options.addedReasonId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async createDraft(options: T.MobilityCreateDraftOptions): Promise<T.MobilityId> {
        return await this.request.request(mobilityEndpoints.createDraft, {
            params: {
                la_id: options.laId,
                copy_from_final_version: options.copyFromFinalVersion,
                copy_from: options.copyFrom,
            },
            token: options.accessToken,
        })
    }

    public async createExternalUser(
        options: T.MobilityCreateExternalUserOptions,
    ): Promise<T.MobilityExternalUser> {
        return await this.request.request(mobilityEndpoints.createExternalUser, {
            params: {
                first_name: options.firstName,
                last_name: options.lastName,
                email: options.email,
                mobility_id: options.mobilityId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async createLearningAgreement(
        options: T.MobilityCreateLaOptions,
    ): Promise<T.MobilityId> {
        return await this.request.request(mobilityEndpoints.createLa, {
            params: {
                mobility_id: options.mobilityId,
                mobility_type: options.mobilityType,
                eqf_level: options.eqfLevel,
            },
            token: options.accessToken,
        })
    }

    public async getDecision(options: T.MobilityDecisionOptions): Promise<T.MobilityDecision> {
        return await this.request.request(mobilityEndpoints.decision, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getDecisionPoints(
        options: T.MobilityDecisionPointsOptions,
    ): Promise<T.MobilityDecisionPoints> {
        return await this.request.request(mobilityEndpoints.decisionPoints, {
            params: {
                id: options.id,
                decision_id: options.decisionId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getDecisionCourse(
        options: T.MobilityDecisionsCourseOptions,
    ): Promise<T.MobilityDecisionCourse> {
        return await this.request.request(mobilityEndpoints.decisionsCourse, {
            params: {
                id: options.id,
                decision_id: options.decisionId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async deleteComponent(
        options: T.MobilityDeleteComponentOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.deleteComponent, {
            params: {
                component_id: options.componentId,
                removed_reason_id: options.removedReasonId,
                changes_description: options.changesDescription,
            },
            token: options.accessToken,
        })
    }

    public async deleteDecisionsCourse(
        options: T.MobilityDeleteDecisionsCourseOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.deleteDecisionsCourse, {
            params: {
                id: options.id,
            },
            token: options.accessToken,
        })
    }

    public async deleteDecisionsPoints(
        options: T.MobilityDeleteDecisionsPointsOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.deleteDecisionsPoints, {
            params: {
                id: options.id,
            },
            token: options.accessToken,
        })
    }

    public async deleteExternalCourse(
        options: T.MobilityDeleteExternalCourseOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.deleteExternalCourse, {
            params: {
                id: options.id,
            },
            token: options.accessToken,
        })
    }

    public async deleteExternalUnit(
        options: T.MobilityDeleteExternalUnitOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.deleteExternalUnit, {
            params: {
                external_course_id: options.externalCourseId,
                decision_id: options.decisionId,
                classtype_id: options.classtypeId,
            },
            token: options.accessToken,
        })
    }

    public async deleteLearningAgreement(
        options: T.MobilityDeleteLaOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.deleteLa, {
            params: {
                la_id: options.laId,
            },
            token: options.accessToken,
        })
    }

    public async deleteVersion(options: T.MobilityDeleteVersionOptions): Promise<T.MobilityId> {
        return await this.request.request(mobilityEndpoints.deleteVersion, {
            params: {
                version_id: options.versionId,
            },
            token: options.accessToken,
        })
    }

    public async getExternalCourse(
        options: T.MobilityExternalCourseOptions,
    ): Promise<T.MobilityExternalCourse> {
        return await this.request.request(mobilityEndpoints.externalCourse, {
            params: {
                id: options.id,
                decision_id: options.decisionId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getExternalCourseUnit(
        options: T.MobilityExternalCourseUnitOptions,
    ): Promise<T.MobilityExternalCourseUnit> {
        return await this.request.request(mobilityEndpoints.externalCourseUnit, {
            params: {
                external_course_id: options.externalCourseId,
                decision_id: options.decisionId,
                classtype_id: options.classtypeId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getExternalUser(
        options: T.MobilityExternalUserOptions,
    ): Promise<T.MobilityExternalUser> {
        return await this.request.request(mobilityEndpoints.externalUser, {
            params: {
                id: options.id,
                fields: options.fields,
            },
        })
    }

    /** @beta */
    public async fetchPdf(options: T.MobilityFetchPdfOptions): Promise<ArrayBuffer> {
        return await this.request.request(mobilityEndpoints.fetchPdf, {
            params: {
                mobility_id: options.mobilityId,
            },
            token: options.accessToken,
        })
    }

    public async getInstitution(
        options: T.MobilityInstitutionOptions,
    ): Promise<T.MobilityInstitution> {
        return await this.request.request(mobilityEndpoints.institution, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getLearningAgreement(
        options: T.MobilityLaOptions,
    ): Promise<T.MobilityLearningAgreement> {
        return await this.request.request(mobilityEndpoints.la, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async linkLearningAgreementToDecision(
        options: T.MobilityLaToDecisionOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.laToDecision, {
            params: {
                la_id: options.laId,
                decision_id: options.decisionId,
            },
            token: options.accessToken,
        })
    }

    public async getLearningAgreementVersion(
        options: T.MobilityLaVersionOptions,
    ): Promise<T.MobilityVersion> {
        return await this.request.request(mobilityEndpoints.laVersion, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getLanguage(options: T.MobilityLanguageOptions): Promise<T.MobilityLanguage> {
        return await this.request.request(mobilityEndpoints.language, {
            params: {
                id: options.id,
                fields: options.fields,
            },
        })
    }

    public async getLanguagesIndex(
        options: T.MobilityLanguagesIndexOptions = {},
    ): Promise<T.MobilityLanguage[]> {
        return await this.request.request(mobilityEndpoints.languagesIndex, {
            params: {
                fields: options.fields,
            },
        })
    }

    public async getMobility(options: T.MobilityMobilityOptions): Promise<T.MobilityRecord> {
        return await this.request.request(mobilityEndpoints.mobility, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getPointsType(
        options: T.MobilityPointsTypeOptions,
    ): Promise<T.MobilityPointsType> {
        return await this.request.request(mobilityEndpoints.pointsType, {
            params: {
                id: options.id,
                fields: options.fields,
            },
        })
    }

    public async getPointsTypeIndex(
        options: T.MobilityPointsTypeIndexOptions = {},
    ): Promise<T.MobilityPointsType[]> {
        return await this.request.request(mobilityEndpoints.pointsTypeIndex, {
            params: {
                fields: options.fields,
            },
        })
    }

    public async searchCourses(
        options: T.MobilitySearchCourseOptions,
    ): Promise<T.MobilityCourseSearchResult> {
        return await this.request.request(mobilityEndpoints.searchCourse, {
            params: {
                query: options.query,
                lang: options.lang,
                num: options.num,
                mobility_id: options.mobilityId,
            },
            token: options.accessToken,
        })
    }

    public async getStudentMobilities(
        options: T.MobilityStudentOptions = {},
    ): Promise<T.MobilityRecord[]> {
        return await this.request.request(mobilityEndpoints.student, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async updateComponent(
        options: T.MobilityUpdateComponentOptions,
    ): Promise<T.MobilityComponent> {
        return await this.request.request(mobilityEndpoints.updateComponent, {
            params: {
                component_id: options.componentId,
                course_id: options.courseId,
                points_type_id: options.pointsTypeId,
                points_count: options.pointsCount,
                los_id: options.losId,
                los_code: options.losCode,
                course_name: options.courseName,
                loi_id: options.loiId,
                courses_time: options.coursesTime,
                ects_credits: options.ectsCredits,
                recognition_conditions: options.recognitionConditions,
                short_description: options.shortDescription,
                changes_description: options.changesDescription,
                added_reason_id: options.addedReasonId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async updateDecision(
        options: T.MobilityUpdateDecisionOptions,
    ): Promise<T.MobilityDecision> {
        return await this.request.request(mobilityEndpoints.updateDecision, {
            params: {
                id: options.id,
                term_id: options.termId,
                la_id: options.laId,
                decision_type: options.decisionType,
                decision_date: options.decisionDate,
                deadline_date: options.deadlineDate,
                stage_id: options.stageId,
                comment: options.comment,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async updateDecisionCourse(
        options: T.MobilityUpdateDecisionCourseOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.updateDecisionCourse, {
            params: {
                id: options.id,
                decision_id: options.decisionId,
                decision_type: options.decisionType,
                comment: options.comment,
            },
            token: options.accessToken,
        })
    }

    public async updateDecisionPoints(
        options: T.MobilityUpdateDecisionPointsOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.updateDecisionPoints, {
            params: {
                id: options.id,
                decision_id: options.decisionId,
                decision_type: options.decisionType,
                comment: options.comment,
            },
            token: options.accessToken,
        })
    }

    public async updateExternalCourse(
        options: T.MobilityUpdateExternalCourseOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.updateExternalCourse, {
            params: {
                id: options.id,
                decision_id: options.decisionId,
                grade: options.grade,
                name_en: options.nameEn,
                language_id: options.languageId,
                comment: options.comment,
                ects_credits: options.ectsCredits,
                grades_count: options.gradesCount,
                grades_sum: options.gradesSum,
            },
            token: options.accessToken,
        })
    }

    public async updateExternalUnit(
        options: T.MobilityUpdateExternalUnitOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.updateExternalUnit, {
            params: {
                external_course_id: options.externalCourseId,
                decision_id: options.decisionId,
                classtype_id: options.classtypeId,
                grade: options.grade,
                hours_count: options.hoursCount,
            },
            token: options.accessToken,
        })
    }

    public async updateExternalUser(
        options: T.MobilityUpdateExternalUserOptions,
    ): Promise<T.MobilityExternalUser> {
        return await this.request.request(mobilityEndpoints.updateExternalUser, {
            params: {
                id: options.id,
                first_name: options.firstName,
                last_name: options.lastName,
                email: options.email,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async updateLearningAgreement(
        options: T.MobilityUpdateLaOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.updateLa, {
            params: {
                la_id: options.laId,
                eqf_level: options.eqfLevel,
                learning_outcomes_url: options.learningOutcomesUrl,
                provisions_url: options.provisionsUrl,
            },
            token: options.accessToken,
        })
    }

    public async updateLearningAgreementStatus(
        options: T.MobilityUpdateLaStatusOptions,
    ): Promise<T.MobilityEmptyResult> {
        return await this.request.request(mobilityEndpoints.updateLaStatus, {
            params: {
                la_id: options.laId,
                status: options.status,
            },
            token: options.accessToken,
        })
    }

    public async updateMobility(
        options: T.MobilityUpdateMobilityOptions,
    ): Promise<T.MobilityRecord> {
        return await this.request.request(mobilityEndpoints.updateMobility, {
            params: {
                id: options.id,
                start_date: options.startDate,
                end_date: options.endDate,
                contact_person_id: options.contactPersonId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async updateStatus(options: T.MobilityUpdateStatusOptions): Promise<null> {
        return await this.request.request(mobilityEndpoints.updateStatus, {
            params: {
                version_id: options.versionId,
                status: options.status,
            },
        })
    }
}
