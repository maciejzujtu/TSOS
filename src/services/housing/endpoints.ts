import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/housing/types"

export interface HousingEndpoints {
    allocationPeriod: EndpointDefinition<
        T.HousingAllocationPeriodParams,
        T.HousingAllocationPeriodResult
    >
    allocationPeriodIndex: EndpointDefinition<
        T.HousingAllocationPeriodIndexParams,
        T.HousingAllocationPeriodIndexResult
    >
    allocationPeriods: EndpointDefinition<
        T.HousingAllocationPeriodsParams,
        T.HousingAllocationPeriodsResult
    >
    assignment: EndpointDefinition<T.HousingAssignmentParams, T.HousingAssignmentResult>
    assignmentExtend: EndpointDefinition<
        T.HousingAssignmentExtendParams,
        T.HousingAssignmentExtendResult
    >
    assignments: EndpointDefinition<T.HousingAssignmentsParams, T.HousingAssignmentsResult>
    checkIn: EndpointDefinition<T.HousingCheckInParams, T.HousingCheckInResult>
    checkOut: EndpointDefinition<T.HousingCheckOutParams, T.HousingCheckOutResult>
    dormitories: EndpointDefinition<T.HousingDormitoriesParams, T.HousingDormitoriesResult>
    dormitory: EndpointDefinition<T.HousingDormitoryParams, T.HousingDormitoryResult>
    dormitoryIndex: EndpointDefinition<T.HousingDormitoryIndexParams, T.HousingDormitoryIndexResult>
    dormitoryUser: EndpointDefinition<T.HousingDormitoryUserParams, T.HousingDormitoryUserResult>
    dormitoryUsers: EndpointDefinition<T.HousingDormitoryUsersParams, T.HousingDormitoryUsersResult>
    dormroom: EndpointDefinition<T.HousingDormroomParams, T.HousingDormroomResult>
    dormroomType: EndpointDefinition<T.HousingDormroomTypeParams, T.HousingDormroomTypeResult>
    dormroomTypeIndex: EndpointDefinition<
        T.HousingDormroomTypeIndexParams,
        T.HousingDormroomTypeIndexResult
    >
    dormroomTypes: EndpointDefinition<T.HousingDormroomTypesParams, T.HousingDormroomTypesResult>
    dormrooms: EndpointDefinition<T.HousingDormroomsParams, T.HousingDormroomsResult>
    residence: EndpointDefinition<T.HousingResidenceParams, T.HousingResidenceResult>
    residences: EndpointDefinition<T.HousingResidencesParams, T.HousingResidencesResult>
    residentType: EndpointDefinition<T.HousingResidentTypeParams, T.HousingResidentTypeResult>
    residentTypeIndex: EndpointDefinition<
        T.HousingResidentTypeIndexParams,
        T.HousingResidentTypeIndexResult
    >
    residentTypes: EndpointDefinition<T.HousingResidentTypesParams, T.HousingResidentTypesResult>
    unusedAssignmentIds: EndpointDefinition<
        T.HousingUnusedAssignmentIdsParams,
        T.HousingUnusedAssignmentIdsResult
    >
}

export const housingEndpoints: HousingEndpoints = {
    allocationPeriod: {
        path: "services/housing/allocation_period",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    allocationPeriodIndex: {
        path: "services/housing/allocation_period_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    allocationPeriods: {
        path: "services/housing/allocation_periods",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    assignment: {
        path: "services/housing/assignment",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    assignmentExtend: {
        path: "services/housing/assignment_extend",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    assignments: {
        path: "services/housing/assignments",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    checkIn: {
        path: "services/housing/check_in",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    checkOut: {
        path: "services/housing/check_out",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    dormitories: {
        path: "services/housing/dormitories",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "optional",
            sslRequired: true,
        },
    },
    dormitory: {
        path: "services/housing/dormitory",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "optional",
            sslRequired: true,
        },
    },
    dormitoryIndex: {
        path: "services/housing/dormitory_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "optional",
            sslRequired: false,
        },
    },
    dormitoryUser: {
        path: "services/housing/dormitory_user",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    dormitoryUsers: {
        path: "services/housing/dormitory_users",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    dormroom: {
        path: "services/housing/dormroom",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    dormroomType: {
        path: "services/housing/dormroom_type",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    dormroomTypeIndex: {
        path: "services/housing/dormroom_type_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    dormroomTypes: {
        path: "services/housing/dormroom_types",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    dormrooms: {
        path: "services/housing/dormrooms",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    residence: {
        path: "services/housing/residence",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    residences: {
        path: "services/housing/residences",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
    residentType: {
        path: "services/housing/resident_type",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    residentTypeIndex: {
        path: "services/housing/resident_type_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    residentTypes: {
        path: "services/housing/resident_types",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    unusedAssignmentIds: {
        path: "services/housing/unused_assignment_ids",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["dorm_admin"],
        },
    },
}
