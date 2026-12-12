import type { AccessTokenCredentials } from "@/core/auth"
import type { Language, UsosId } from "@/types/common"
import type {
    MobilityAgreementKind,
    MobilityAgreementStatus,
    MobilityApproval,
    MobilityChangeKind,
    MobilityChangeReason,
    MobilityComponent,
    MobilityComponentKind,
    MobilityDecision,
    MobilityDecisionCourse,
    MobilityDecisionPoints,
    MobilityExternalCourse,
    MobilityExternalCourseUnit,
    MobilityExternalUser,
    MobilityInstitution,
    MobilityLanguage,
    MobilityLearningAgreement,
    MobilityPointsType,
    MobilityRecord,
    MobilityVersion,
    MobilityVersionStatus,
} from "@/services/mobility/types"

export type MobilityApprovalFields = keyof MobilityApproval

export type MobilityChangeReasonFields = keyof MobilityChangeReason

export type MobilityComponentFields =
    | keyof MobilityComponent
    | `course[${string}]`
    | `points_type[${string}]`
    | `added_reason[${string}]`
    | `removed_reason[${string}]`

export type MobilityDecisionPrimaryFields =
    | Exclude<keyof MobilityDecision, "external_courses" | "decision_points" | "decisions_courses">
    | `students_programme[${string}]`
    | `stage[${string}]`
    | `term[${string}]`
    | `mobility[${string}]`

export type MobilityDecisionFields =
    | MobilityDecisionPrimaryFields
    | "external_courses"
    | "decision_points"
    | "decisions_courses"
    | `external_courses[${string}]`
    | `decision_points[${string}]`
    | `decisions_courses[${string}]`

export type MobilityDecisionCourseFields = keyof MobilityDecisionCourse | `course[${string}]`

export type MobilityDecisionPointsFields = keyof MobilityDecisionPoints

export type MobilityExternalCourseFields =
    keyof MobilityExternalCourse | `language[${string}]` | `term[${string}]` | `units[${string}]`

export type MobilityExternalCourseUnitFields =
    keyof MobilityExternalCourseUnit | `classtype[${string}]`

export type MobilityExternalUserPrimaryFields = Exclude<keyof MobilityExternalUser, "institution">

export type MobilityExternalUserFields =
    MobilityExternalUserPrimaryFields | "institution" | `institution[${string}]`

export type MobilityInstitutionFields = keyof MobilityInstitution | `assigned_users[${string}]`

export type MobilityLanguageFields = keyof MobilityLanguage

export type MobilityLearningAgreementFields =
    | keyof MobilityLearningAgreement
    | `versions[${string}]`
    | `final_version[${string}]`
    | `decision_to_link[${string}]`
    | `decision[${string}]`

export type MobilityPointsTypeFields = keyof MobilityPointsType

export type MobilityRecordPrimaryFields =
    | Exclude<
          keyof MobilityRecord,
          | "learning_agreements"
          | "application_programme"
          | "application_year_of_study"
          | "student_programme"
          | "year_of_study"
          | "supervisor"
          | "organizational_supervisor"
      >
    | `user[${string}]`
    | `faculty[${string}]`
    | `term[${string}]`
    | `receiving_institution[${string}]`
    | `declared_language[${string}]`
    | `contact_person[${string}]`

export type MobilityRecordFields =
    | MobilityRecordPrimaryFields
    | "learning_agreements"
    | "application_programme"
    | "application_year_of_study"
    | "student_programme"
    | "year_of_study"
    | "supervisor"
    | "organizational_supervisor"
    | `learning_agreements[${string}]`
    | `application_programme[${string}]`
    | `student_programme[${string}]`
    | `supervisor[${string}]`
    | `organizational_supervisor[${string}]`

export type MobilityVersionFields =
    keyof MobilityVersion | `approvals[${string}]` | `components[${string}]`

export interface MobilityApprovalParams {
    id: UsosId
    fields?: readonly MobilityApprovalFields[]
}

export interface MobilityApprovalOptions {
    id: UsosId
    fields?: readonly MobilityApprovalFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityApproveParams {
    version_id: UsosId
}

export interface MobilityApproveOptions {
    versionId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityCancelApprovalsParams {
    version_id: UsosId
}

export interface MobilityCancelApprovalsOptions {
    versionId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityCancelVersionParams {
    version_id: UsosId
}

export interface MobilityCancelVersionOptions {
    versionId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityChangeReasonParams {
    id: UsosId
    fields?: readonly MobilityChangeReasonFields[]
}

export interface MobilityChangeReasonOptions {
    id: UsosId
    fields?: readonly MobilityChangeReasonFields[]
}

export interface MobilityChangeReasonsParams {
    type: MobilityChangeKind
    fields?: readonly MobilityChangeReasonFields[]
}

export interface MobilityChangeReasonsOptions {
    type: MobilityChangeKind
    fields?: readonly MobilityChangeReasonFields[]
}

export interface MobilityComponentParams {
    id: UsosId
    fields?: readonly MobilityComponentFields[]
}

export interface MobilityComponentOptions {
    id: UsosId
    fields?: readonly MobilityComponentFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityCoordinatorParams {
    fields?: readonly MobilityRecordPrimaryFields[]
    la_status?: string
    latest_version_status?: string
    faculty_id?: UsosId
    country_name?: string
    receiving_institution_name?: string
    term_id?: UsosId
    isced?: string
    user_id?: UsosId
    supervisor_id?: UsosId
    organizational_supervisor_id?: UsosId
    order_by?: string
    page?: number
    per_page?: number
}

export interface MobilityCoordinatorOptions {
    fields?: readonly MobilityRecordPrimaryFields[]
    laStatus?: string
    latestVersionStatus?: string
    facultyId?: UsosId
    countryName?: string
    receivingInstitutionName?: string
    termId?: UsosId
    isced?: string
    userId?: UsosId
    supervisorId?: UsosId
    organizationalSupervisorId?: UsosId
    orderBy?: string
    page?: number
    perPage?: number
    accessToken?: AccessTokenCredentials
}

export interface MobilityCreateCnrParams {
    la_id: UsosId
}

export interface MobilityCreateCnrOptions {
    laId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityCreateComponentParams {
    version_id: UsosId
    copy_from?: UsosId
    type?: MobilityComponentKind
    la_table?: "A" | "B" | "C"
    course_id?: UsosId
    points_type_id?: UsosId
    points_count?: number
    los_id?: UsosId
    los_code?: string
    course_name?: string
    loi_id?: UsosId
    courses_time?: string
    ects_credits?: number
    recognition_conditions?: string
    short_description?: string
    changes_description?: string
    added_reason_id?: UsosId
    fields?: readonly MobilityComponentFields[]
}

export interface MobilityCreateComponentOptions {
    versionId: UsosId
    copyFrom?: UsosId
    type?: MobilityComponentKind
    laTable?: "A" | "B" | "C"
    courseId?: UsosId
    pointsTypeId?: UsosId
    pointsCount?: number
    losId?: UsosId
    losCode?: string
    courseName?: string
    loiId?: UsosId
    coursesTime?: string
    ectsCredits?: number
    recognitionConditions?: string
    shortDescription?: string
    changesDescription?: string
    addedReasonId?: UsosId
    fields?: readonly MobilityComponentFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityCreateDraftParams {
    la_id: UsosId
    copy_from_final_version?: boolean
    copy_from?: UsosId
}

export interface MobilityCreateDraftOptions {
    laId: UsosId
    copyFromFinalVersion?: boolean
    copyFrom?: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityCreateExternalUserParams {
    first_name: string
    last_name: string
    email: string
    mobility_id: UsosId
    fields?: readonly MobilityExternalUserPrimaryFields[]
}

export interface MobilityCreateExternalUserOptions {
    firstName: string
    lastName: string
    email: string
    mobilityId: UsosId
    fields?: readonly MobilityExternalUserPrimaryFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityCreateLaParams {
    mobility_id: UsosId
    mobility_type: MobilityAgreementKind
    eqf_level: string | number
}

export interface MobilityCreateLaOptions {
    mobilityId: UsosId
    mobilityType: MobilityAgreementKind
    eqfLevel: string | number
    accessToken?: AccessTokenCredentials
}

export interface MobilityDecisionParams {
    id: UsosId
    fields?: readonly MobilityDecisionFields[]
}

export interface MobilityDecisionOptions {
    id: UsosId
    fields?: readonly MobilityDecisionFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityDecisionPointsParams {
    id: UsosId
    decision_id: UsosId
    fields?: readonly MobilityDecisionPointsFields[]
}

export interface MobilityDecisionPointsOptions {
    id: UsosId
    decisionId: UsosId
    fields?: readonly MobilityDecisionPointsFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityDecisionsCourseParams {
    id: UsosId
    decision_id: UsosId
    fields?: readonly MobilityDecisionCourseFields[]
}

export interface MobilityDecisionsCourseOptions {
    id: UsosId
    decisionId: UsosId
    fields?: readonly MobilityDecisionCourseFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityDeleteComponentParams {
    component_id: UsosId
    removed_reason_id?: UsosId
    changes_description?: string
}

export interface MobilityDeleteComponentOptions {
    componentId: UsosId
    removedReasonId?: UsosId
    changesDescription?: string
    accessToken?: AccessTokenCredentials
}

export interface MobilityDeleteDecisionsCourseParams {
    id: UsosId
}

export interface MobilityDeleteDecisionsCourseOptions {
    id: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityDeleteDecisionsPointsParams {
    id: UsosId
}

export interface MobilityDeleteDecisionsPointsOptions {
    id: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityDeleteExternalCourseParams {
    id: UsosId
}

export interface MobilityDeleteExternalCourseOptions {
    id: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityDeleteExternalUnitParams {
    external_course_id: UsosId
    decision_id: UsosId
    classtype_id: UsosId
}

export interface MobilityDeleteExternalUnitOptions {
    externalCourseId: UsosId
    decisionId: UsosId
    classtypeId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityDeleteLaParams {
    la_id: UsosId
}

export interface MobilityDeleteLaOptions {
    laId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityDeleteVersionParams {
    version_id: UsosId
}

export interface MobilityDeleteVersionOptions {
    versionId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityExternalCourseParams {
    id: UsosId
    decision_id: UsosId
    fields?: readonly MobilityExternalCourseFields[]
}

export interface MobilityExternalCourseOptions {
    id: UsosId
    decisionId: UsosId
    fields?: readonly MobilityExternalCourseFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityExternalCourseUnitParams {
    external_course_id: UsosId
    decision_id: UsosId
    classtype_id: UsosId
    fields?: readonly MobilityExternalCourseUnitFields[]
}

export interface MobilityExternalCourseUnitOptions {
    externalCourseId: UsosId
    decisionId: UsosId
    classtypeId: UsosId
    fields?: readonly MobilityExternalCourseUnitFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityExternalUserParams {
    id: UsosId
    fields?: readonly MobilityExternalUserFields[]
}

export interface MobilityExternalUserOptions {
    id: UsosId
    fields?: readonly MobilityExternalUserFields[]
}

export interface MobilityFetchPdfParams {
    mobility_id: UsosId
}

export interface MobilityFetchPdfOptions {
    mobilityId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityInstitutionParams {
    id: UsosId
    fields?: readonly MobilityInstitutionFields[]
}

export interface MobilityInstitutionOptions {
    id: UsosId
    fields?: readonly MobilityInstitutionFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityLaParams {
    id: UsosId
    fields?: readonly MobilityLearningAgreementFields[]
}

export interface MobilityLaOptions {
    id: UsosId
    fields?: readonly MobilityLearningAgreementFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityLaToDecisionParams {
    la_id: UsosId
    decision_id: UsosId
}

export interface MobilityLaToDecisionOptions {
    laId: UsosId
    decisionId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityLaVersionParams {
    id: UsosId
    fields?: readonly MobilityVersionFields[]
}

export interface MobilityLaVersionOptions {
    id: UsosId
    fields?: readonly MobilityVersionFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityLanguageParams {
    id: UsosId
    fields?: readonly MobilityLanguageFields[]
}

export interface MobilityLanguageOptions {
    id: UsosId
    fields?: readonly MobilityLanguageFields[]
}

export interface MobilityLanguagesIndexParams {
    fields?: readonly MobilityLanguageFields[]
}

export interface MobilityLanguagesIndexOptions {
    fields?: readonly MobilityLanguageFields[]
}

export interface MobilityMobilityParams {
    id: UsosId
    fields?: readonly MobilityRecordFields[]
}

export interface MobilityMobilityOptions {
    id: UsosId
    fields?: readonly MobilityRecordFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityPointsTypeParams {
    id: UsosId
    fields?: readonly MobilityPointsTypeFields[]
}

export interface MobilityPointsTypeOptions {
    id: UsosId
    fields?: readonly MobilityPointsTypeFields[]
}

export interface MobilityPointsTypeIndexParams {
    fields?: readonly MobilityPointsTypeFields[]
}

export interface MobilityPointsTypeIndexOptions {
    fields?: readonly MobilityPointsTypeFields[]
}

export interface MobilitySearchCourseParams {
    query: string
    lang: Language
    num: number
    mobility_id: UsosId
}

export interface MobilitySearchCourseOptions {
    query: string
    lang: Language
    num: number
    mobilityId: UsosId
    accessToken?: AccessTokenCredentials
}

export interface MobilityStudentParams {
    fields?: readonly MobilityRecordPrimaryFields[]
}

export interface MobilityStudentOptions {
    fields?: readonly MobilityRecordPrimaryFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateComponentParams {
    component_id: UsosId
    course_id?: UsosId
    points_type_id?: UsosId
    points_count?: number
    los_id?: UsosId
    los_code?: string
    course_name?: string
    loi_id?: UsosId
    courses_time?: string
    ects_credits?: number
    recognition_conditions?: string
    short_description?: string
    changes_description?: string
    added_reason_id?: UsosId
    fields?: readonly MobilityComponentFields[]
}

export interface MobilityUpdateComponentOptions {
    componentId: UsosId
    courseId?: UsosId
    pointsTypeId?: UsosId
    pointsCount?: number
    losId?: UsosId
    losCode?: string
    courseName?: string
    loiId?: UsosId
    coursesTime?: string
    ectsCredits?: number
    recognitionConditions?: string
    shortDescription?: string
    changesDescription?: string
    addedReasonId?: UsosId
    fields?: readonly MobilityComponentFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateDecisionParams {
    id: UsosId
    term_id: UsosId
    la_id: UsosId
    decision_type: "substitution" | "modification"
    decision_date: string
    deadline_date: string
    stage_id?: UsosId
    comment?: string
    fields?: readonly MobilityDecisionPrimaryFields[]
}

export interface MobilityUpdateDecisionOptions {
    id: UsosId
    termId: UsosId
    laId: UsosId
    decisionType: "substitution" | "modification"
    decisionDate: string
    deadlineDate: string
    stageId?: UsosId
    comment?: string
    fields?: readonly MobilityDecisionPrimaryFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateDecisionCourseParams {
    id: UsosId
    decision_id: UsosId
    decision_type: string
    comment: string
}

export interface MobilityUpdateDecisionCourseOptions {
    id: UsosId
    decisionId: UsosId
    decisionType: string
    comment: string
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateDecisionPointsParams {
    id: UsosId
    decision_id: UsosId
    decision_type: string
    comment: string
}

export interface MobilityUpdateDecisionPointsOptions {
    id: UsosId
    decisionId: UsosId
    decisionType: string
    comment: string
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateExternalCourseParams {
    id: UsosId
    decision_id: UsosId
    grade: string | number
    name_en: string
    language_id: UsosId
    comment: string
    ects_credits: number
    grades_count: number
    grades_sum: number
}

export interface MobilityUpdateExternalCourseOptions {
    id: UsosId
    decisionId: UsosId
    grade: string | number
    nameEn: string
    languageId: UsosId
    comment: string
    ectsCredits: number
    gradesCount: number
    gradesSum: number
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateExternalUnitParams {
    external_course_id: UsosId
    decision_id: UsosId
    classtype_id: UsosId
    grade: string | number
    hours_count: number
}

export interface MobilityUpdateExternalUnitOptions {
    externalCourseId: UsosId
    decisionId: UsosId
    classtypeId: UsosId
    grade: string | number
    hoursCount: number
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateExternalUserParams {
    id: UsosId
    first_name: string
    last_name: string
    email: string
    fields?: readonly MobilityExternalUserPrimaryFields[]
}

export interface MobilityUpdateExternalUserOptions {
    id: UsosId
    firstName: string
    lastName: string
    email: string
    fields?: readonly MobilityExternalUserPrimaryFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateLaParams {
    la_id: UsosId
    eqf_level?: string | number
    learning_outcomes_url?: string
    provisions_url?: string
}

export interface MobilityUpdateLaOptions {
    laId: UsosId
    eqfLevel?: string | number
    learningOutcomesUrl?: string
    provisionsUrl?: string
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateLaStatusParams {
    la_id: UsosId
    status: MobilityAgreementStatus
}

export interface MobilityUpdateLaStatusOptions {
    laId: UsosId
    status: MobilityAgreementStatus
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateMobilityParams {
    id: UsosId
    start_date?: string
    end_date?: string
    contact_person_id?: UsosId
    fields?: readonly MobilityRecordFields[]
}

export interface MobilityUpdateMobilityOptions {
    id: UsosId
    startDate?: string
    endDate?: string
    contactPersonId?: UsosId
    fields?: readonly MobilityRecordFields[]
    accessToken?: AccessTokenCredentials
}

export interface MobilityUpdateStatusParams {
    version_id: UsosId
    status: MobilityVersionStatus
}

export interface MobilityUpdateStatusOptions {
    versionId: UsosId
    status: MobilityVersionStatus
}
