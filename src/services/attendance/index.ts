export { AttendanceService } from "@/services/attendance/service"
export { attendanceEndpoints } from "@/services/attendance/endpoints"
export type { AttendanceEndpoints } from "@/services/attendance/endpoints"
export type {
    AttendanceListId,
    StudentId,
    EmptyResponse,
    MeetingMode,
    AttendanceMode,
    AttendanceEntry,
    AttendanceList,
    CreatedAttendanceList,
    AttendanceEntryFields,
    AttendanceListFields,
    GetAttendanceOptions,
    CreateAttendanceListOptions,
    CreateFromTimetableOptions,
    GetGroupAttendanceListsOptions,
    UpdateAttendanceOptions,
    AttendanceParams,
    AttendanceListParams,
    AttendanceListsParams,
    ChangeListModeParams,
    CreateAttendanceListParams,
    CreateFromTimetableParams,
    DeleteAttendanceListParams,
    GroupAttendanceListsParams,
    UpdateAttendanceParams,
    UserAttendanceListsParams,
} from "@/services/attendance/types"

export type * from "@/services/attendance/types/expanded"
