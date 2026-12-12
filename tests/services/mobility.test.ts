import assert from "node:assert/strict"
import test from "node:test"

import { MobilityService, mobilityEndpoints } from "@/services/mobility/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("Mobility maps every documented endpoint and argument", async () => {
    const request = new MockRequestExecutor()
    const service = new MobilityService(request)
    const token = { token: "access", secret: "access-secret" }

    await service.getApproval({ id: "value-id", fields: ["id"], accessToken: token })
    await service.approve({ versionId: "value-version_id", accessToken: token })
    await service.cancelApprovals({ versionId: "value-version_id", accessToken: token })
    await service.cancelVersion({ versionId: "value-version_id", accessToken: token })
    await service.getChangeReason({ id: "value-id", fields: ["id"] })
    await service.getChangeReasons({ type: "updated", fields: ["id"] })
    await service.getComponent({ id: "value-id", fields: ["id"], accessToken: token })
    await service.getCoordinatorMobilities({
        fields: ["id"],
        laStatus: "value-la_status",
        latestVersionStatus: "value-latest_version_status",
        facultyId: "value-faculty_id",
        countryName: "value-country_name",
        receivingInstitutionName: "value-receiving_institution_name",
        termId: "value-term_id",
        isced: "value-isced",
        userId: "value-user_id",
        supervisorId: "value-supervisor_id",
        organizationalSupervisorId: "value-organizational_supervisor_id",
        orderBy: "value-order_by",
        page: 2,
        perPage: 2,
        accessToken: token,
    })
    await service.createCnr({ laId: "value-la_id", accessToken: token })
    await service.createComponent({
        versionId: "value-version_id",
        copyFrom: "value-copy_from",
        type: "points",
        laTable: "A",
        courseId: "value-course_id",
        pointsTypeId: "value-points_type_id",
        pointsCount: 2,
        losId: "value-los_id",
        losCode: "value-los_code",
        courseName: "value-course_name",
        loiId: "value-loi_id",
        coursesTime: "value-courses_time",
        ectsCredits: 2,
        recognitionConditions: "value-recognition_conditions",
        shortDescription: "value-short_description",
        changesDescription: "value-changes_description",
        addedReasonId: "value-added_reason_id",
        fields: ["id"],
        accessToken: token,
    })
    await service.createDraft({
        laId: "value-la_id",
        copyFromFinalVersion: false,
        copyFrom: "value-copy_from",
        accessToken: token,
    })
    await service.createExternalUser({
        firstName: "value-first_name",
        lastName: "value-last_name",
        email: "value-email",
        mobilityId: "value-mobility_id",
        fields: ["id"],
        accessToken: token,
    })
    await service.createLearningAgreement({
        mobilityId: "value-mobility_id",
        mobilityType: "semester",
        eqfLevel: "value-eqf_level",
        accessToken: token,
    })
    await service.getDecision({ id: "value-id", fields: ["id"], accessToken: token })
    await service.getDecisionPoints({
        id: "value-id",
        decisionId: "value-decision_id",
        fields: ["id"],
        accessToken: token,
    })
    await service.getDecisionCourse({
        id: "value-id",
        decisionId: "value-decision_id",
        fields: ["id"],
        accessToken: token,
    })
    await service.deleteComponent({
        componentId: "value-component_id",
        removedReasonId: "value-removed_reason_id",
        changesDescription: "value-changes_description",
        accessToken: token,
    })
    await service.deleteDecisionsCourse({ id: "value-id", accessToken: token })
    await service.deleteDecisionsPoints({ id: "value-id", accessToken: token })
    await service.deleteExternalCourse({ id: "value-id", accessToken: token })
    await service.deleteExternalUnit({
        externalCourseId: "value-external_course_id",
        decisionId: "value-decision_id",
        classtypeId: "value-classtype_id",
        accessToken: token,
    })
    await service.deleteLearningAgreement({ laId: "value-la_id", accessToken: token })
    await service.deleteVersion({ versionId: "value-version_id", accessToken: token })
    await service.getExternalCourse({
        id: "value-id",
        decisionId: "value-decision_id",
        fields: ["id"],
        accessToken: token,
    })
    await service.getExternalCourseUnit({
        externalCourseId: "value-external_course_id",
        decisionId: "value-decision_id",
        classtypeId: "value-classtype_id",
        fields: ["grade"],
        accessToken: token,
    })
    await service.getExternalUser({ id: "value-id", fields: ["id"] })
    await service.fetchPdf({ mobilityId: "value-mobility_id", accessToken: token })
    await service.getInstitution({ id: "value-id", fields: ["id"], accessToken: token })
    await service.getLearningAgreement({ id: "value-id", fields: ["id"], accessToken: token })
    await service.linkLearningAgreementToDecision({
        laId: "value-la_id",
        decisionId: "value-decision_id",
        accessToken: token,
    })
    await service.getLearningAgreementVersion({
        id: "value-id",
        fields: ["id"],
        accessToken: token,
    })
    await service.getLanguage({ id: "value-id", fields: ["id"] })
    await service.getLanguagesIndex({ fields: ["id"] })
    await service.getMobility({ id: "value-id", fields: ["id"], accessToken: token })
    await service.getPointsType({ id: "value-id", fields: ["id"] })
    await service.getPointsTypeIndex({ fields: ["id"] })
    await service.searchCourses({
        query: "value-query",
        lang: "en",
        num: 2,
        mobilityId: "value-mobility_id",
        accessToken: token,
    })
    await service.getStudentMobilities({ fields: ["id"], accessToken: token })
    await service.updateComponent({
        componentId: "value-component_id",
        courseId: "value-course_id",
        pointsTypeId: "value-points_type_id",
        pointsCount: 2,
        losId: "value-los_id",
        losCode: "value-los_code",
        courseName: "value-course_name",
        loiId: "value-loi_id",
        coursesTime: "value-courses_time",
        ectsCredits: 2,
        recognitionConditions: "value-recognition_conditions",
        shortDescription: "value-short_description",
        changesDescription: "value-changes_description",
        addedReasonId: "value-added_reason_id",
        fields: ["id"],
        accessToken: token,
    })
    await service.updateDecision({
        id: "value-id",
        termId: "value-term_id",
        laId: "value-la_id",
        decisionType: "substitution",
        decisionDate: "value-decision_date",
        deadlineDate: "value-deadline_date",
        stageId: "value-stage_id",
        comment: "value-comment",
        fields: ["id"],
        accessToken: token,
    })
    await service.updateDecisionCourse({
        id: "value-id",
        decisionId: "value-decision_id",
        decisionType: "value-decision_type",
        comment: "value-comment",
        accessToken: token,
    })
    await service.updateDecisionPoints({
        id: "value-id",
        decisionId: "value-decision_id",
        decisionType: "value-decision_type",
        comment: "value-comment",
        accessToken: token,
    })
    await service.updateExternalCourse({
        id: "value-id",
        decisionId: "value-decision_id",
        grade: "value-grade",
        nameEn: "value-name_en",
        languageId: "value-language_id",
        comment: "value-comment",
        ectsCredits: 2,
        gradesCount: 2,
        gradesSum: 2,
        accessToken: token,
    })
    await service.updateExternalUnit({
        externalCourseId: "value-external_course_id",
        decisionId: "value-decision_id",
        classtypeId: "value-classtype_id",
        grade: "value-grade",
        hoursCount: 2,
        accessToken: token,
    })
    await service.updateExternalUser({
        id: "value-id",
        firstName: "value-first_name",
        lastName: "value-last_name",
        email: "value-email",
        fields: ["id"],
        accessToken: token,
    })
    await service.updateLearningAgreement({
        laId: "value-la_id",
        eqfLevel: "value-eqf_level",
        learningOutcomesUrl: "value-learning_outcomes_url",
        provisionsUrl: "value-provisions_url",
        accessToken: token,
    })
    await service.updateLearningAgreementStatus({
        laId: "value-la_id",
        status: "editable",
        accessToken: token,
    })
    await service.updateMobility({
        id: "value-id",
        startDate: "value-start_date",
        endDate: "value-end_date",
        contactPersonId: "value-contact_person_id",
        fields: ["id"],
        accessToken: token,
    })
    await service.updateStatus({ versionId: "value-version_id", status: "new" })

    const calls = request.calls.map((call) => ({
        path: call.path,
        params: Object.fromEntries(
            Object.entries(call.params ?? {}).filter(([, value]) => value !== undefined),
        ),
        ...(call.token === undefined ? {} : { token: call.token }),
    }))
    assert.deepEqual(calls, [
        {
            path: "services/mobility/approval",
            params: {
                id: "value-id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/approve",
            params: {
                version_id: "value-version_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/cancel_approvals",
            params: {
                version_id: "value-version_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/cancel_version",
            params: {
                version_id: "value-version_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/change_reason",
            params: {
                id: "value-id",
                fields: ["id"],
            },
        },
        {
            path: "services/mobility/change_reasons",
            params: {
                type: "updated",
                fields: ["id"],
            },
        },
        {
            path: "services/mobility/component",
            params: {
                id: "value-id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/coordinator",
            params: {
                fields: ["id"],
                la_status: "value-la_status",
                latest_version_status: "value-latest_version_status",
                faculty_id: "value-faculty_id",
                country_name: "value-country_name",
                receiving_institution_name: "value-receiving_institution_name",
                term_id: "value-term_id",
                isced: "value-isced",
                user_id: "value-user_id",
                supervisor_id: "value-supervisor_id",
                organizational_supervisor_id: "value-organizational_supervisor_id",
                order_by: "value-order_by",
                page: 2,
                per_page: 2,
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/create_cnr",
            params: {
                la_id: "value-la_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/create_component",
            params: {
                version_id: "value-version_id",
                copy_from: "value-copy_from",
                type: "points",
                la_table: "A",
                course_id: "value-course_id",
                points_type_id: "value-points_type_id",
                points_count: 2,
                los_id: "value-los_id",
                los_code: "value-los_code",
                course_name: "value-course_name",
                loi_id: "value-loi_id",
                courses_time: "value-courses_time",
                ects_credits: 2,
                recognition_conditions: "value-recognition_conditions",
                short_description: "value-short_description",
                changes_description: "value-changes_description",
                added_reason_id: "value-added_reason_id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/create_draft",
            params: {
                la_id: "value-la_id",
                copy_from_final_version: false,
                copy_from: "value-copy_from",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/create_external_user",
            params: {
                first_name: "value-first_name",
                last_name: "value-last_name",
                email: "value-email",
                mobility_id: "value-mobility_id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/create_la",
            params: {
                mobility_id: "value-mobility_id",
                mobility_type: "semester",
                eqf_level: "value-eqf_level",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/decision",
            params: {
                id: "value-id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/decision_points",
            params: {
                id: "value-id",
                decision_id: "value-decision_id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/decisions_course",
            params: {
                id: "value-id",
                decision_id: "value-decision_id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/delete_component",
            params: {
                component_id: "value-component_id",
                removed_reason_id: "value-removed_reason_id",
                changes_description: "value-changes_description",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/delete_decisions_course",
            params: {
                id: "value-id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/delete_decisions_points",
            params: {
                id: "value-id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/delete_external_course",
            params: {
                id: "value-id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/delete_external_unit",
            params: {
                external_course_id: "value-external_course_id",
                decision_id: "value-decision_id",
                classtype_id: "value-classtype_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/delete_la",
            params: {
                la_id: "value-la_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/delete_version",
            params: {
                version_id: "value-version_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/external_course",
            params: {
                id: "value-id",
                decision_id: "value-decision_id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/external_course_unit",
            params: {
                external_course_id: "value-external_course_id",
                decision_id: "value-decision_id",
                classtype_id: "value-classtype_id",
                fields: ["grade"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/external_user",
            params: {
                id: "value-id",
                fields: ["id"],
            },
        },
        {
            path: "services/mobility/fetch_pdf",
            params: {
                mobility_id: "value-mobility_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/institution",
            params: {
                id: "value-id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/la",
            params: {
                id: "value-id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/la_to_decision",
            params: {
                la_id: "value-la_id",
                decision_id: "value-decision_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/la_version",
            params: {
                id: "value-id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/language",
            params: {
                id: "value-id",
                fields: ["id"],
            },
        },
        {
            path: "services/mobility/languages_index",
            params: {
                fields: ["id"],
            },
        },
        {
            path: "services/mobility/mobility",
            params: {
                id: "value-id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/points_type",
            params: {
                id: "value-id",
                fields: ["id"],
            },
        },
        {
            path: "services/mobility/points_type_index",
            params: {
                fields: ["id"],
            },
        },
        {
            path: "services/mobility/search_course",
            params: {
                query: "value-query",
                lang: "en",
                num: 2,
                mobility_id: "value-mobility_id",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/student",
            params: {
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_component",
            params: {
                component_id: "value-component_id",
                course_id: "value-course_id",
                points_type_id: "value-points_type_id",
                points_count: 2,
                los_id: "value-los_id",
                los_code: "value-los_code",
                course_name: "value-course_name",
                loi_id: "value-loi_id",
                courses_time: "value-courses_time",
                ects_credits: 2,
                recognition_conditions: "value-recognition_conditions",
                short_description: "value-short_description",
                changes_description: "value-changes_description",
                added_reason_id: "value-added_reason_id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_decision",
            params: {
                id: "value-id",
                term_id: "value-term_id",
                la_id: "value-la_id",
                decision_type: "substitution",
                decision_date: "value-decision_date",
                deadline_date: "value-deadline_date",
                stage_id: "value-stage_id",
                comment: "value-comment",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_decision_course",
            params: {
                id: "value-id",
                decision_id: "value-decision_id",
                decision_type: "value-decision_type",
                comment: "value-comment",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_decision_points",
            params: {
                id: "value-id",
                decision_id: "value-decision_id",
                decision_type: "value-decision_type",
                comment: "value-comment",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_external_course",
            params: {
                id: "value-id",
                decision_id: "value-decision_id",
                grade: "value-grade",
                name_en: "value-name_en",
                language_id: "value-language_id",
                comment: "value-comment",
                ects_credits: 2,
                grades_count: 2,
                grades_sum: 2,
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_external_unit",
            params: {
                external_course_id: "value-external_course_id",
                decision_id: "value-decision_id",
                classtype_id: "value-classtype_id",
                grade: "value-grade",
                hours_count: 2,
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_external_user",
            params: {
                id: "value-id",
                first_name: "value-first_name",
                last_name: "value-last_name",
                email: "value-email",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_la",
            params: {
                la_id: "value-la_id",
                eqf_level: "value-eqf_level",
                learning_outcomes_url: "value-learning_outcomes_url",
                provisions_url: "value-provisions_url",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_la_status",
            params: {
                la_id: "value-la_id",
                status: "editable",
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_mobility",
            params: {
                id: "value-id",
                start_date: "value-start_date",
                end_date: "value-end_date",
                contact_person_id: "value-contact_person_id",
                fields: ["id"],
            },
            token: {
                token: "access",
                secret: "access-secret",
            },
        },
        {
            path: "services/mobility/update_status",
            params: {
                version_id: "value-version_id",
                status: "new",
            },
        },
    ])
})

test("Mobility preserves reviewed endpoint authentication contracts", () => {
    const contracts = {
        approval: {
            path: "services/mobility/approval",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        approve: {
            path: "services/mobility/approve",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        cancelApprovals: {
            path: "services/mobility/cancel_approvals",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        cancelVersion: {
            path: "services/mobility/cancel_version",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        changeReason: {
            path: "services/mobility/change_reason",
            auth: {
                consumer: "ignored",
                token: "ignored",
                sslRequired: true,
            },
        },
        changeReasons: {
            path: "services/mobility/change_reasons",
            auth: {
                consumer: "ignored",
                token: "ignored",
                sslRequired: true,
            },
        },
        component: {
            path: "services/mobility/component",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        coordinator: {
            path: "services/mobility/coordinator",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        createCnr: {
            path: "services/mobility/create_cnr",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        createComponent: {
            path: "services/mobility/create_component",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        createDraft: {
            path: "services/mobility/create_draft",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        createExternalUser: {
            path: "services/mobility/create_external_user",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        createLa: {
            path: "services/mobility/create_la",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        decision: {
            path: "services/mobility/decision",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        decisionPoints: {
            path: "services/mobility/decision_points",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        decisionsCourse: {
            path: "services/mobility/decisions_course",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        deleteComponent: {
            path: "services/mobility/delete_component",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        deleteDecisionsCourse: {
            path: "services/mobility/delete_decisions_course",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        deleteDecisionsPoints: {
            path: "services/mobility/delete_decisions_points",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        deleteExternalCourse: {
            path: "services/mobility/delete_external_course",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        deleteExternalUnit: {
            path: "services/mobility/delete_external_unit",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        deleteLa: {
            path: "services/mobility/delete_la",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        deleteVersion: {
            path: "services/mobility/delete_version",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        externalCourse: {
            path: "services/mobility/external_course",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        externalCourseUnit: {
            path: "services/mobility/external_course_unit",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        externalUser: {
            path: "services/mobility/external_user",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
            },
        },
        fetchPdf: {
            path: "services/mobility/fetch_pdf",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        institution: {
            path: "services/mobility/institution",
            auth: {
                consumer: "optional",
                token: "optional",
                sslRequired: false,
            },
        },
        la: {
            path: "services/mobility/la",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        laToDecision: {
            path: "services/mobility/la_to_decision",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        laVersion: {
            path: "services/mobility/la_version",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        language: {
            path: "services/mobility/language",
            auth: {
                consumer: "ignored",
                token: "ignored",
                sslRequired: true,
            },
        },
        languagesIndex: {
            path: "services/mobility/languages_index",
            auth: {
                consumer: "ignored",
                token: "ignored",
                sslRequired: true,
            },
        },
        mobility: {
            path: "services/mobility/mobility",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        pointsType: {
            path: "services/mobility/points_type",
            auth: {
                consumer: "ignored",
                token: "ignored",
                sslRequired: true,
            },
        },
        pointsTypeIndex: {
            path: "services/mobility/points_type_index",
            auth: {
                consumer: "ignored",
                token: "ignored",
                sslRequired: true,
            },
        },
        searchCourse: {
            path: "services/mobility/search_course",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        student: {
            path: "services/mobility/student",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateComponent: {
            path: "services/mobility/update_component",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateDecision: {
            path: "services/mobility/update_decision",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateDecisionCourse: {
            path: "services/mobility/update_decision_course",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateDecisionPoints: {
            path: "services/mobility/update_decision_points",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateExternalCourse: {
            path: "services/mobility/update_external_course",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateExternalUnit: {
            path: "services/mobility/update_external_unit",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateExternalUser: {
            path: "services/mobility/update_external_user",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateLa: {
            path: "services/mobility/update_la",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateLaStatus: {
            path: "services/mobility/update_la_status",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateMobility: {
            path: "services/mobility/update_mobility",
            auth: {
                consumer: "required",
                token: "required",
                sslRequired: true,
            },
        },
        updateStatus: {
            path: "services/mobility/update_status",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
    }
    for (const [name, expected] of Object.entries(contracts)) {
        const endpoint = mobilityEndpoints[name as keyof typeof mobilityEndpoints]
        assert.equal(endpoint.path, expected.path)
        assert.deepEqual(endpoint.auth, expected.auth)
    }
})
