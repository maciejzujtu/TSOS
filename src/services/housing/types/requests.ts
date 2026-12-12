import type { AccessTokenCredentials } from "@/core/auth"
import type { SuccessResponse, UsosId } from "@/types/common"
import type { User, UserFields } from "@/services/users/types"
import type {
    HousingAllocationPeriod,
    HousingResidentType,
    HousingDormroomType,
    HousingDormitory,
    HousingDormroom,
    HousingAssignment,
    HousingResidence,
    HousingCheckInReceipt,
    HousingIndex,
    HousingAllocationPeriodFields,
    HousingResidentTypeFields,
    HousingDormroomTypeFields,
    HousingDormitoryFields,
    HousingDormroomFields,
    HousingAssignmentFields,
    HousingResidenceFields,
} from "@/services/housing/types/models"

export interface HousingAllocationPeriodParams {
    allocation_period_id: UsosId
    fields?: readonly HousingAllocationPeriodFields[]
}

export interface HousingAllocationPeriodOptions {
    allocationPeriodId: UsosId
    fields?: readonly HousingAllocationPeriodFields[]
}

export type HousingAllocationPeriodResult = HousingAllocationPeriod

export interface HousingAllocationPeriodIndexParams {
    fields?: readonly HousingAllocationPeriodFields[]
    as_object?: boolean
}

export interface HousingAllocationPeriodIndexOptions {
    fields?: readonly HousingAllocationPeriodFields[]
    asObject?: boolean
}

export type HousingAllocationPeriodIndexResult = HousingIndex<HousingAllocationPeriod>

export interface HousingAllocationPeriodsParams {
    allocation_period_ids: readonly UsosId[]
    fields?: readonly HousingAllocationPeriodFields[]
}

export interface HousingAllocationPeriodsOptions {
    allocationPeriodIds: readonly UsosId[]
    fields?: readonly HousingAllocationPeriodFields[]
}

export type HousingAllocationPeriodsResult = Record<string, HousingAllocationPeriod | null>

export interface HousingAssignmentParams {
    assignment_id: UsosId
    fields?: readonly HousingAssignmentFields[]
}

export interface HousingAssignmentOptions {
    assignmentId: UsosId
    fields?: readonly HousingAssignmentFields[]
    accessToken?: AccessTokenCredentials
}

export type HousingAssignmentResult = HousingAssignment

export interface HousingAssignmentExtendParams {
    assignment_id: UsosId
    new_expiry_date: string
}

export interface HousingAssignmentExtendOptions {
    assignmentId: UsosId
    newExpiryDate: string
    accessToken?: AccessTokenCredentials
}

export type HousingAssignmentExtendResult = SuccessResponse

export interface HousingAssignmentsParams {
    assignment_ids: readonly UsosId[]
    fields?: readonly HousingAssignmentFields[]
}

export interface HousingAssignmentsOptions {
    assignmentIds: readonly UsosId[]
    fields?: readonly HousingAssignmentFields[]
    accessToken?: AccessTokenCredentials
}

export type HousingAssignmentsResult = Record<string, HousingAssignment | null>

export interface HousingCheckInParams {
    assignment_id: UsosId
    dormroom_id: UsosId
    check_in_date?: string
    check_out_date?: string
    resident_type_id?: UsosId
}

export interface HousingCheckInOptions {
    assignmentId: UsosId
    dormroomId: UsosId
    checkInDate?: string
    checkOutDate?: string
    residentTypeId?: UsosId
    accessToken?: AccessTokenCredentials
}

export type HousingCheckInResult = HousingCheckInReceipt

export interface HousingCheckOutParams {
    residence_id: UsosId
    check_out_date?: string
}

export interface HousingCheckOutOptions {
    residenceId: UsosId
    checkOutDate?: string
    accessToken?: AccessTokenCredentials
}

export type HousingCheckOutResult = SuccessResponse

export interface HousingDormitoriesParams {
    dormitory_ids: readonly UsosId[]
    fields?: readonly HousingDormitoryFields[]
}

export interface HousingDormitoriesOptions {
    dormitoryIds: readonly UsosId[]
    fields?: readonly HousingDormitoryFields[]
    accessToken?: AccessTokenCredentials
}

export type HousingDormitoriesResult = Record<string, HousingDormitory | null>

export interface HousingDormitoryParams {
    dormitory_id: UsosId
    fields?: readonly HousingDormitoryFields[]
}

export interface HousingDormitoryOptions {
    dormitoryId: UsosId
    fields?: readonly HousingDormitoryFields[]
    accessToken?: AccessTokenCredentials
}

export type HousingDormitoryResult = HousingDormitory

export interface HousingDormitoryIndexParams {
    fields?: readonly HousingDormitoryFields[]
    as_object?: boolean
}

export interface HousingDormitoryIndexOptions {
    fields?: readonly HousingDormitoryFields[]
    asObject?: boolean
    accessToken?: AccessTokenCredentials
}

export type HousingDormitoryIndexResult = HousingIndex<HousingDormitory>

export interface HousingDormitoryUserParams {
    user_id: UsosId
    fields?: readonly UserFields[]
}

export interface HousingDormitoryUserOptions {
    userId: UsosId
    fields?: readonly UserFields[]
    accessToken?: AccessTokenCredentials
}

export type HousingDormitoryUserResult = User

export interface HousingDormitoryUsersParams {
    user_ids: readonly UsosId[]
    fields?: readonly UserFields[]
}

export interface HousingDormitoryUsersOptions {
    userIds: readonly UsosId[]
    fields?: readonly UserFields[]
    accessToken?: AccessTokenCredentials
}

export type HousingDormitoryUsersResult = Record<string, User | null>

export interface HousingDormroomParams {
    dormroom_id: UsosId
    fields?: readonly HousingDormroomFields[]
}

export interface HousingDormroomOptions {
    dormroomId: UsosId
    fields?: readonly HousingDormroomFields[]
    accessToken?: AccessTokenCredentials
}

export type HousingDormroomResult = HousingDormroom

export interface HousingDormroomTypeParams {
    dormroom_type_id: UsosId
    fields?: readonly HousingDormroomTypeFields[]
}

export interface HousingDormroomTypeOptions {
    dormroomTypeId: UsosId
    fields?: readonly HousingDormroomTypeFields[]
}

export type HousingDormroomTypeResult = HousingDormroomType

export interface HousingDormroomTypeIndexParams {
    fields?: readonly HousingDormroomTypeFields[]
    as_object?: boolean
}

export interface HousingDormroomTypeIndexOptions {
    fields?: readonly HousingDormroomTypeFields[]
    asObject?: boolean
}

export type HousingDormroomTypeIndexResult = HousingIndex<HousingDormroomType>

export interface HousingDormroomTypesParams {
    dormroom_type_ids: readonly UsosId[]
    fields?: readonly HousingDormroomTypeFields[]
}

export interface HousingDormroomTypesOptions {
    dormroomTypeIds: readonly UsosId[]
    fields?: readonly HousingDormroomTypeFields[]
}

export type HousingDormroomTypesResult = Record<string, HousingDormroomType | null>

export interface HousingDormroomsParams {
    dormroom_ids: readonly UsosId[]
    fields?: readonly HousingDormroomFields[]
}

export interface HousingDormroomsOptions {
    dormroomIds: readonly UsosId[]
    fields?: readonly HousingDormroomFields[]
    accessToken?: AccessTokenCredentials
}

export type HousingDormroomsResult = Record<string, HousingDormroom | null>

export interface HousingResidenceParams {
    residence_id: UsosId
    fields?: readonly HousingResidenceFields[]
}

export interface HousingResidenceOptions {
    residenceId: UsosId
    fields?: readonly HousingResidenceFields[]
    accessToken?: AccessTokenCredentials
}

export type HousingResidenceResult = HousingResidence

export interface HousingResidencesParams {
    residence_ids: readonly UsosId[]
    fields?: readonly HousingResidenceFields[]
}

export interface HousingResidencesOptions {
    residenceIds: readonly UsosId[]
    fields?: readonly HousingResidenceFields[]
    accessToken?: AccessTokenCredentials
}

export type HousingResidencesResult = Record<string, HousingResidence | null>

export interface HousingResidentTypeParams {
    resident_type_id: UsosId
    fields?: readonly HousingResidentTypeFields[]
}

export interface HousingResidentTypeOptions {
    residentTypeId: UsosId
    fields?: readonly HousingResidentTypeFields[]
}

export type HousingResidentTypeResult = HousingResidentType

export interface HousingResidentTypeIndexParams {
    fields?: readonly HousingResidentTypeFields[]
    as_object?: boolean
}

export interface HousingResidentTypeIndexOptions {
    fields?: readonly HousingResidentTypeFields[]
    asObject?: boolean
}

export type HousingResidentTypeIndexResult = HousingIndex<HousingResidentType>

export interface HousingResidentTypesParams {
    resident_type_ids: readonly UsosId[]
    fields?: readonly HousingResidentTypeFields[]
}

export interface HousingResidentTypesOptions {
    residentTypeIds: readonly UsosId[]
    fields?: readonly HousingResidentTypeFields[]
}

export type HousingResidentTypesResult = Record<string, HousingResidentType | null>

export interface HousingUnusedAssignmentIdsParams {
    allocation_period_id: UsosId
    dormitory_id: UsosId
}

export interface HousingUnusedAssignmentIdsOptions {
    allocationPeriodId: UsosId
    dormitoryId: UsosId
    accessToken?: AccessTokenCredentials
}

export type HousingUnusedAssignmentIdsResult = UsosId[]
