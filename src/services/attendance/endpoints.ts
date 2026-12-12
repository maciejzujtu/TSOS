import type * as T from "@/services/attendance/types/expanded"
import type { EndpointDefinition } from "@/core/endpoint"
import type {
    AttendanceEntry,
    AttendanceList,
    AttendanceListParams,
    AttendanceListsParams,
    AttendanceParams,
    ChangeListModeParams,
    CreateAttendanceListParams,
    CreatedAttendanceList,
    CreateFromTimetableParams,
    DeleteAttendanceListParams,
    EmptyResponse,
    GroupAttendanceListsParams,
    UpdateAttendanceParams,
    UserAttendanceListsParams,
} from "@/services/attendance/types"

export interface AttendanceEndpoints {
    attendanceList2: EndpointDefinition<
        T.AttendanceAttendanceList2Params,
        T.AttendanceAttendanceList2Result
    >
    attendanceLists2: EndpointDefinition<
        T.AttendanceAttendanceLists2Params,
        T.AttendanceAttendanceLists2Result
    >
    attendanceSummaries: EndpointDefinition<
        T.AttendanceAttendanceSummariesParams,
        T.AttendanceAttendanceSummariesResult
    >
    courseUnit: EndpointDefinition<T.AttendanceCourseUnitParams, T.AttendanceCourseUnitResult>
    createFromTt2: EndpointDefinition<
        T.AttendanceCreateFromTt2Params,
        T.AttendanceCreateFromTt2Result
    >
    deleteAttendance: EndpointDefinition<
        T.AttendanceDeleteAttendanceParams,
        T.AttendanceDeleteAttendanceResult
    >
    group2: EndpointDefinition<T.AttendanceGroup2Params, T.AttendanceGroup2Result>
    studentAttendances: EndpointDefinition<
        T.AttendanceStudentAttendancesParams,
        T.AttendanceStudentAttendancesResult
    >
    updateAttendances: EndpointDefinition<
        T.AttendanceUpdateAttendancesParams,
        T.AttendanceUpdateAttendancesResult
    >
    updateStudentAttendances: EndpointDefinition<
        T.AttendanceUpdateStudentAttendancesParams,
        T.AttendanceUpdateStudentAttendancesResult
    >
    user2: EndpointDefinition<T.AttendanceUser2Params, T.AttendanceUser2Result>
    attendance: EndpointDefinition<AttendanceParams, AttendanceEntry[]>
    attendanceList: EndpointDefinition<AttendanceListParams, AttendanceList>
    attendanceLists: EndpointDefinition<
        AttendanceListsParams,
        Record<string, AttendanceList | null>
    >
    changeListMode: EndpointDefinition<ChangeListModeParams, EmptyResponse>
    createAttendanceList: EndpointDefinition<CreateAttendanceListParams, CreatedAttendanceList>
    createFromTimetable: EndpointDefinition<CreateFromTimetableParams, EmptyResponse>
    deleteAttendanceList: EndpointDefinition<DeleteAttendanceListParams, EmptyResponse>
    groupAttendanceLists: EndpointDefinition<GroupAttendanceListsParams, AttendanceList[]>
    updateAttendance: EndpointDefinition<UpdateAttendanceParams, EmptyResponse>
    userAttendanceLists: EndpointDefinition<UserAttendanceListsParams, AttendanceList[]>
}

const attendanceAuth = {
    consumer: "required",
    token: "required",
    sslRequired: true,
    scopes: ["staff_perspective"],
} as const

export const attendanceEndpoints: AttendanceEndpoints = {
    attendance: {
        path: "services/attendance/attendance",
        method: "GET",
        response: "json",
        auth: attendanceAuth,
    },
    attendanceList: {
        path: "services/attendance/attendance_list",
        method: "GET",
        response: "json",
        auth: attendanceAuth,
    },
    attendanceLists: {
        path: "services/attendance/attendance_lists",
        method: "GET",
        response: "json",
        auth: attendanceAuth,
    },
    changeListMode: {
        path: "services/attendance/change_list_mode",
        method: "POST",
        response: "json",
        auth: attendanceAuth,
    },
    createAttendanceList: {
        path: "services/attendance/create_attendance_list",
        method: "POST",
        response: "json",
        auth: attendanceAuth,
    },
    createFromTimetable: {
        path: "services/attendance/create_from_tt",
        method: "POST",
        response: "json",
        auth: attendanceAuth,
    },
    deleteAttendanceList: {
        path: "services/attendance/delete_list",
        method: "POST",
        response: "json",
        auth: attendanceAuth,
    },
    groupAttendanceLists: {
        path: "services/attendance/group",
        method: "GET",
        response: "json",
        auth: attendanceAuth,
    },
    updateAttendance: {
        path: "services/attendance/update_attendance",
        method: "POST",
        response: "json",
        auth: attendanceAuth,
    },
    userAttendanceLists: {
        path: "services/attendance/user",
        method: "GET",
        response: "json",
        auth: attendanceAuth,
    },
    attendanceList2: {
        path: "services/attendance/attendance_list2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
    attendanceLists2: {
        path: "services/attendance/attendance_lists2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
    attendanceSummaries: {
        path: "services/attendance/attendance_summaries",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
    courseUnit: {
        path: "services/attendance/course_unit",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
    createFromTt2: {
        path: "services/attendance/create_from_tt2",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
    deleteAttendance: {
        path: "services/attendance/delete_attendance",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
    group2: {
        path: "services/attendance/group2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
    studentAttendances: {
        path: "services/attendance/student_attendances",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
    updateAttendances: {
        path: "services/attendance/update_attendances",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
    updateStudentAttendances: {
        path: "services/attendance/update_student_attendances",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
    user2: {
        path: "services/attendance/user2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["staff_perspective"],
        },
    },
}
