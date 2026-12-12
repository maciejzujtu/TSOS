import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/mobility/types"

export interface MobilityEndpoints {
    approval: EndpointDefinition<T.MobilityApprovalParams, T.MobilityApproval>
    approve: EndpointDefinition<T.MobilityApproveParams, T.MobilityEmptyResult>
    cancelApprovals: EndpointDefinition<T.MobilityCancelApprovalsParams, T.MobilityEmptyResult>
    cancelVersion: EndpointDefinition<T.MobilityCancelVersionParams, T.MobilityId>
    changeReason: EndpointDefinition<T.MobilityChangeReasonParams, T.MobilityChangeReason>
    changeReasons: EndpointDefinition<T.MobilityChangeReasonsParams, T.MobilityChangeReason[]>
    component: EndpointDefinition<T.MobilityComponentParams, T.MobilityComponent>
    coordinator: EndpointDefinition<
        T.MobilityCoordinatorParams,
        T.MobilityRecord[] | T.MobilityPage
    >
    createCnr: EndpointDefinition<T.MobilityCreateCnrParams, T.MobilityEmptyResult>
    createComponent: EndpointDefinition<T.MobilityCreateComponentParams, T.MobilityComponent>
    createDraft: EndpointDefinition<T.MobilityCreateDraftParams, T.MobilityId>
    createExternalUser: EndpointDefinition<
        T.MobilityCreateExternalUserParams,
        T.MobilityExternalUser
    >
    createLa: EndpointDefinition<T.MobilityCreateLaParams, T.MobilityId>
    decision: EndpointDefinition<T.MobilityDecisionParams, T.MobilityDecision>
    decisionPoints: EndpointDefinition<T.MobilityDecisionPointsParams, T.MobilityDecisionPoints>
    decisionsCourse: EndpointDefinition<T.MobilityDecisionsCourseParams, T.MobilityDecisionCourse>
    deleteComponent: EndpointDefinition<T.MobilityDeleteComponentParams, T.MobilityEmptyResult>
    deleteDecisionsCourse: EndpointDefinition<
        T.MobilityDeleteDecisionsCourseParams,
        T.MobilityEmptyResult
    >
    deleteDecisionsPoints: EndpointDefinition<
        T.MobilityDeleteDecisionsPointsParams,
        T.MobilityEmptyResult
    >
    deleteExternalCourse: EndpointDefinition<
        T.MobilityDeleteExternalCourseParams,
        T.MobilityEmptyResult
    >
    deleteExternalUnit: EndpointDefinition<
        T.MobilityDeleteExternalUnitParams,
        T.MobilityEmptyResult
    >
    deleteLa: EndpointDefinition<T.MobilityDeleteLaParams, T.MobilityEmptyResult>
    deleteVersion: EndpointDefinition<T.MobilityDeleteVersionParams, T.MobilityId>
    externalCourse: EndpointDefinition<T.MobilityExternalCourseParams, T.MobilityExternalCourse>
    externalCourseUnit: EndpointDefinition<
        T.MobilityExternalCourseUnitParams,
        T.MobilityExternalCourseUnit
    >
    externalUser: EndpointDefinition<T.MobilityExternalUserParams, T.MobilityExternalUser>
    fetchPdf: EndpointDefinition<T.MobilityFetchPdfParams, ArrayBuffer>
    institution: EndpointDefinition<T.MobilityInstitutionParams, T.MobilityInstitution>
    la: EndpointDefinition<T.MobilityLaParams, T.MobilityLearningAgreement>
    laToDecision: EndpointDefinition<T.MobilityLaToDecisionParams, T.MobilityEmptyResult>
    laVersion: EndpointDefinition<T.MobilityLaVersionParams, T.MobilityVersion>
    language: EndpointDefinition<T.MobilityLanguageParams, T.MobilityLanguage>
    languagesIndex: EndpointDefinition<T.MobilityLanguagesIndexParams, T.MobilityLanguage[]>
    mobility: EndpointDefinition<T.MobilityMobilityParams, T.MobilityRecord>
    pointsType: EndpointDefinition<T.MobilityPointsTypeParams, T.MobilityPointsType>
    pointsTypeIndex: EndpointDefinition<T.MobilityPointsTypeIndexParams, T.MobilityPointsType[]>
    searchCourse: EndpointDefinition<T.MobilitySearchCourseParams, T.MobilityCourseSearchResult>
    student: EndpointDefinition<T.MobilityStudentParams, T.MobilityRecord[]>
    updateComponent: EndpointDefinition<T.MobilityUpdateComponentParams, T.MobilityComponent>
    updateDecision: EndpointDefinition<T.MobilityUpdateDecisionParams, T.MobilityDecision>
    updateDecisionCourse: EndpointDefinition<
        T.MobilityUpdateDecisionCourseParams,
        T.MobilityEmptyResult
    >
    updateDecisionPoints: EndpointDefinition<
        T.MobilityUpdateDecisionPointsParams,
        T.MobilityEmptyResult
    >
    updateExternalCourse: EndpointDefinition<
        T.MobilityUpdateExternalCourseParams,
        T.MobilityEmptyResult
    >
    updateExternalUnit: EndpointDefinition<
        T.MobilityUpdateExternalUnitParams,
        T.MobilityEmptyResult
    >
    updateExternalUser: EndpointDefinition<
        T.MobilityUpdateExternalUserParams,
        T.MobilityExternalUser
    >
    updateLa: EndpointDefinition<T.MobilityUpdateLaParams, T.MobilityEmptyResult>
    updateLaStatus: EndpointDefinition<T.MobilityUpdateLaStatusParams, T.MobilityEmptyResult>
    updateMobility: EndpointDefinition<T.MobilityUpdateMobilityParams, T.MobilityRecord>
    updateStatus: EndpointDefinition<T.MobilityUpdateStatusParams, null>
}

export const mobilityEndpoints: MobilityEndpoints = {
    approval: {
        path: "services/mobility/approval",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    approve: {
        path: "services/mobility/approve",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    cancelApprovals: {
        path: "services/mobility/cancel_approvals",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    cancelVersion: {
        path: "services/mobility/cancel_version",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    changeReason: {
        path: "services/mobility/change_reason",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: true,
        },
    },
    changeReasons: {
        path: "services/mobility/change_reasons",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: true,
        },
    },
    component: {
        path: "services/mobility/component",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    coordinator: {
        path: "services/mobility/coordinator",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    createCnr: {
        path: "services/mobility/create_cnr",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    createComponent: {
        path: "services/mobility/create_component",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    createDraft: {
        path: "services/mobility/create_draft",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    createExternalUser: {
        path: "services/mobility/create_external_user",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    createLa: {
        path: "services/mobility/create_la",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    decision: {
        path: "services/mobility/decision",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    decisionPoints: {
        path: "services/mobility/decision_points",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    decisionsCourse: {
        path: "services/mobility/decisions_course",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    deleteComponent: {
        path: "services/mobility/delete_component",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    deleteDecisionsCourse: {
        path: "services/mobility/delete_decisions_course",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    deleteDecisionsPoints: {
        path: "services/mobility/delete_decisions_points",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    deleteExternalCourse: {
        path: "services/mobility/delete_external_course",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    deleteExternalUnit: {
        path: "services/mobility/delete_external_unit",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    deleteLa: {
        path: "services/mobility/delete_la",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    deleteVersion: {
        path: "services/mobility/delete_version",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    externalCourse: {
        path: "services/mobility/external_course",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    externalCourseUnit: {
        path: "services/mobility/external_course_unit",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    externalUser: {
        path: "services/mobility/external_user",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
        },
    },
    fetchPdf: {
        path: "services/mobility/fetch_pdf",
        method: "GET",
        response: "arrayBuffer",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    institution: {
        path: "services/mobility/institution",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "optional",
            sslRequired: false,
        },
    },
    la: {
        path: "services/mobility/la",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    laToDecision: {
        path: "services/mobility/la_to_decision",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    laVersion: {
        path: "services/mobility/la_version",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    language: {
        path: "services/mobility/language",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: true,
        },
    },
    languagesIndex: {
        path: "services/mobility/languages_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: true,
        },
    },
    mobility: {
        path: "services/mobility/mobility",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    pointsType: {
        path: "services/mobility/points_type",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: true,
        },
    },
    pointsTypeIndex: {
        path: "services/mobility/points_type_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: true,
        },
    },
    searchCourse: {
        path: "services/mobility/search_course",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    student: {
        path: "services/mobility/student",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateComponent: {
        path: "services/mobility/update_component",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateDecision: {
        path: "services/mobility/update_decision",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateDecisionCourse: {
        path: "services/mobility/update_decision_course",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateDecisionPoints: {
        path: "services/mobility/update_decision_points",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateExternalCourse: {
        path: "services/mobility/update_external_course",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateExternalUnit: {
        path: "services/mobility/update_external_unit",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateExternalUser: {
        path: "services/mobility/update_external_user",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateLa: {
        path: "services/mobility/update_la",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateLaStatus: {
        path: "services/mobility/update_la_status",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateMobility: {
        path: "services/mobility/update_mobility",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
        },
    },
    updateStatus: {
        path: "services/mobility/update_status",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
}
