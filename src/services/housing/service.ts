import type { RequestExecutor } from "@/core/requester"
import { housingEndpoints } from "@/services/housing/endpoints"
import type * as T from "@/services/housing/types"

/** @beta */
export class HousingService {
    public constructor(private readonly request: RequestExecutor) {}

    public async getAllocationPeriod(
        options: T.HousingAllocationPeriodOptions,
    ): Promise<T.HousingAllocationPeriodResult> {
        return await this.request.request(housingEndpoints.allocationPeriod, {
            params: {
                allocation_period_id: options.allocationPeriodId,
                fields: options.fields,
            },
        })
    }

    public async getAllocationPeriodIndex(
        options: T.HousingAllocationPeriodIndexOptions = {},
    ): Promise<T.HousingAllocationPeriodIndexResult> {
        return await this.request.request(housingEndpoints.allocationPeriodIndex, {
            params: {
                fields: options.fields,
                as_object: options.asObject,
            },
        })
    }

    public async getAllocationPeriods(
        options: T.HousingAllocationPeriodsOptions,
    ): Promise<T.HousingAllocationPeriodsResult> {
        return await this.request.request(housingEndpoints.allocationPeriods, {
            params: {
                allocation_period_ids: options.allocationPeriodIds,
                fields: options.fields,
            },
        })
    }

    public async getAssignment(
        options: T.HousingAssignmentOptions,
    ): Promise<T.HousingAssignmentResult> {
        return await this.request.request(housingEndpoints.assignment, {
            params: {
                assignment_id: options.assignmentId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async extendAssignment(
        options: T.HousingAssignmentExtendOptions,
    ): Promise<T.HousingAssignmentExtendResult> {
        return await this.request.request(housingEndpoints.assignmentExtend, {
            params: {
                assignment_id: options.assignmentId,
                new_expiry_date: options.newExpiryDate,
            },
            token: options.accessToken,
        })
    }

    public async getAssignments(
        options: T.HousingAssignmentsOptions,
    ): Promise<T.HousingAssignmentsResult> {
        return await this.request.request(housingEndpoints.assignments, {
            params: {
                assignment_ids: options.assignmentIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async checkIn(options: T.HousingCheckInOptions): Promise<T.HousingCheckInResult> {
        return await this.request.request(housingEndpoints.checkIn, {
            params: {
                assignment_id: options.assignmentId,
                dormroom_id: options.dormroomId,
                check_in_date: options.checkInDate,
                check_out_date: options.checkOutDate,
                resident_type_id: options.residentTypeId,
            },
            token: options.accessToken,
        })
    }

    public async checkOut(options: T.HousingCheckOutOptions): Promise<T.HousingCheckOutResult> {
        return await this.request.request(housingEndpoints.checkOut, {
            params: {
                residence_id: options.residenceId,
                check_out_date: options.checkOutDate,
            },
            token: options.accessToken,
        })
    }

    public async getDormitories(
        options: T.HousingDormitoriesOptions,
    ): Promise<T.HousingDormitoriesResult> {
        return await this.request.request(housingEndpoints.dormitories, {
            params: {
                dormitory_ids: options.dormitoryIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getDormitory(
        options: T.HousingDormitoryOptions,
    ): Promise<T.HousingDormitoryResult> {
        return await this.request.request(housingEndpoints.dormitory, {
            params: {
                dormitory_id: options.dormitoryId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getDormitoryIndex(
        options: T.HousingDormitoryIndexOptions = {},
    ): Promise<T.HousingDormitoryIndexResult> {
        return await this.request.request(housingEndpoints.dormitoryIndex, {
            params: {
                fields: options.fields,
                as_object: options.asObject,
            },
            token: options.accessToken,
        })
    }

    public async getDormitoryUser(
        options: T.HousingDormitoryUserOptions,
    ): Promise<T.HousingDormitoryUserResult> {
        return await this.request.request(housingEndpoints.dormitoryUser, {
            params: {
                user_id: options.userId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getDormitoryUsers(
        options: T.HousingDormitoryUsersOptions,
    ): Promise<T.HousingDormitoryUsersResult> {
        return await this.request.request(housingEndpoints.dormitoryUsers, {
            params: {
                user_ids: options.userIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getDormroom(options: T.HousingDormroomOptions): Promise<T.HousingDormroomResult> {
        return await this.request.request(housingEndpoints.dormroom, {
            params: {
                dormroom_id: options.dormroomId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getDormroomType(
        options: T.HousingDormroomTypeOptions,
    ): Promise<T.HousingDormroomTypeResult> {
        return await this.request.request(housingEndpoints.dormroomType, {
            params: {
                dormroom_type_id: options.dormroomTypeId,
                fields: options.fields,
            },
        })
    }

    public async getDormroomTypeIndex(
        options: T.HousingDormroomTypeIndexOptions = {},
    ): Promise<T.HousingDormroomTypeIndexResult> {
        return await this.request.request(housingEndpoints.dormroomTypeIndex, {
            params: {
                fields: options.fields,
                as_object: options.asObject,
            },
        })
    }

    public async getDormroomTypes(
        options: T.HousingDormroomTypesOptions,
    ): Promise<T.HousingDormroomTypesResult> {
        return await this.request.request(housingEndpoints.dormroomTypes, {
            params: {
                dormroom_type_ids: options.dormroomTypeIds,
                fields: options.fields,
            },
        })
    }

    public async getDormrooms(
        options: T.HousingDormroomsOptions,
    ): Promise<T.HousingDormroomsResult> {
        return await this.request.request(housingEndpoints.dormrooms, {
            params: {
                dormroom_ids: options.dormroomIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getResidence(
        options: T.HousingResidenceOptions,
    ): Promise<T.HousingResidenceResult> {
        return await this.request.request(housingEndpoints.residence, {
            params: {
                residence_id: options.residenceId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getResidences(
        options: T.HousingResidencesOptions,
    ): Promise<T.HousingResidencesResult> {
        return await this.request.request(housingEndpoints.residences, {
            params: {
                residence_ids: options.residenceIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getResidentType(
        options: T.HousingResidentTypeOptions,
    ): Promise<T.HousingResidentTypeResult> {
        return await this.request.request(housingEndpoints.residentType, {
            params: {
                resident_type_id: options.residentTypeId,
                fields: options.fields,
            },
        })
    }

    public async getResidentTypeIndex(
        options: T.HousingResidentTypeIndexOptions = {},
    ): Promise<T.HousingResidentTypeIndexResult> {
        return await this.request.request(housingEndpoints.residentTypeIndex, {
            params: {
                fields: options.fields,
                as_object: options.asObject,
            },
        })
    }

    public async getResidentTypes(
        options: T.HousingResidentTypesOptions,
    ): Promise<T.HousingResidentTypesResult> {
        return await this.request.request(housingEndpoints.residentTypes, {
            params: {
                resident_type_ids: options.residentTypeIds,
                fields: options.fields,
            },
        })
    }

    public async getUnusedAssignmentIds(
        options: T.HousingUnusedAssignmentIdsOptions,
    ): Promise<T.HousingUnusedAssignmentIdsResult> {
        return await this.request.request(housingEndpoints.unusedAssignmentIds, {
            params: {
                allocation_period_id: options.allocationPeriodId,
                dormitory_id: options.dormitoryId,
            },
            token: options.accessToken,
        })
    }
}
