import type * as T from "@/services/attendance/types/expanded"
import type { RequestExecutor } from "@/core/requester"
import { attendanceEndpoints } from "@/services/attendance/endpoints"
import type {
    AttendanceEntry,
    AttendanceList,
    AttendanceListFields,
    AttendanceListId,
    CreateAttendanceListOptions,
    CreatedAttendanceList,
    CreateFromTimetableOptions,
    EmptyResponse,
    GetAttendanceOptions,
    GetGroupAttendanceListsOptions,
    MeetingMode,
    UpdateAttendanceOptions,
} from "@/services/attendance/types"

export class AttendanceService {
    public constructor(private readonly request: RequestExecutor) {}

    public async getAttendance(options: GetAttendanceOptions): Promise<AttendanceEntry[]> {
        return await this.request.request(attendanceEndpoints.attendance, {
            params: {
                list_id: options.listId,
                student_ids: options.studentIds,
                include_non_members: options.includeNonMembers,
                fields: options.fields,
            },
        })
    }

    public async getAttendanceList(
        listId: AttendanceListId,
        fields?: readonly AttendanceListFields[],
    ): Promise<AttendanceList> {
        return await this.request.request(attendanceEndpoints.attendanceList, {
            params: {
                list_id: listId,
                fields,
            },
        })
    }

    public async getAttendanceLists(
        listIds: readonly AttendanceListId[],
        fields?: readonly AttendanceListFields[],
    ): Promise<Record<string, AttendanceList | null>> {
        if (listIds.length === 0) {
            throw new TypeError("getAttendanceLists requires at least one list ID")
        }

        return await this.request.request(attendanceEndpoints.attendanceLists, {
            params: {
                list_ids: listIds,
                fields,
            },
        })
    }

    public async changeListMode(
        listId: AttendanceListId,
        mode: MeetingMode,
    ): Promise<EmptyResponse> {
        return await this.request.request(attendanceEndpoints.changeListMode, {
            params: {
                list_id: listId,
                mode,
            },
        })
    }

    public async createAttendanceList(
        options: CreateAttendanceListOptions,
    ): Promise<CreatedAttendanceList> {
        return await this.request.request(attendanceEndpoints.createAttendanceList, {
            params: {
                course_unit_id: options.courseUnitId,
                group_number: options.groupNumber,
                date: options.date,
                mode: options.mode,
            },
        })
    }

    public async createFromTimetable(options: CreateFromTimetableOptions): Promise<EmptyResponse> {
        return await this.request.request(attendanceEndpoints.createFromTimetable, {
            params: {
                course_unit_id: options.courseUnitId,
                group_number: options.groupNumber,
                default_mode: options.defaultMode,
            },
        })
    }

    public async deleteAttendanceList(listId: AttendanceListId): Promise<EmptyResponse> {
        return await this.request.request(attendanceEndpoints.deleteAttendanceList, {
            params: { list_id: listId },
        })
    }

    public async getGroupAttendanceLists(
        options: GetGroupAttendanceListsOptions,
    ): Promise<AttendanceList[]> {
        return await this.request.request(attendanceEndpoints.groupAttendanceLists, {
            params: {
                course_unit_id: options.courseUnitId,
                group_number: options.groupNumber,
                fields: options.fields,
            },
        })
    }

    public async updateAttendance(options: UpdateAttendanceOptions): Promise<EmptyResponse> {
        return await this.request.request(attendanceEndpoints.updateAttendance, {
            params: {
                list_id: options.listId,
                student_id: options.studentId,
                attendance_mode: options.attendanceMode,
                comment: options.comment,
            },
        })
    }

    public async getUserAttendanceLists(
        fields?: readonly AttendanceListFields[],
    ): Promise<AttendanceList[]> {
        return await this.request.request(attendanceEndpoints.userAttendanceLists, {
            params: { fields },
        })
    }
    /** @beta */
    public async getAttendanceList2(
        options: T.AttendanceAttendanceList2Options,
    ): Promise<T.AttendanceAttendanceList2Result> {
        return await this.request.request(attendanceEndpoints.attendanceList2, {
            params: {
                list_id: options.listId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getAttendanceLists2(
        options: T.AttendanceAttendanceLists2Options,
    ): Promise<T.AttendanceAttendanceLists2Result> {
        return await this.request.request(attendanceEndpoints.attendanceLists2, {
            params: {
                list_ids: options.listIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getAttendanceSummaries(
        options: T.AttendanceAttendanceSummariesOptions,
    ): Promise<T.AttendanceAttendanceSummariesResult> {
        return await this.request.request(attendanceEndpoints.attendanceSummaries, {
            params: {
                course_unit_id: options.courseUnitId,
                student_ids: options.studentIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getCourseUnit(
        options: T.AttendanceCourseUnitOptions,
    ): Promise<T.AttendanceCourseUnitResult> {
        return await this.request.request(attendanceEndpoints.courseUnit, {
            params: {
                course_unit_id: options.courseUnitId,
                general_only: options.generalOnly,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async createFromTimetable2(
        options: T.AttendanceCreateFromTt2Options,
    ): Promise<T.AttendanceCreateFromTt2Result> {
        return await this.request.request(attendanceEndpoints.createFromTt2, {
            params: {
                course_unit_id: options.courseUnitId,
                group_numbers: options.groupNumbers,
                default_mode: options.defaultMode,
                dry_run: options.dryRun,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async deleteAttendance(
        options: T.AttendanceDeleteAttendanceOptions,
    ): Promise<T.AttendanceDeleteAttendanceResult> {
        return await this.request.request(attendanceEndpoints.deleteAttendance, {
            params: {
                list_id: options.listId,
                student_id: options.studentId,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getGroup2(options: T.AttendanceGroup2Options): Promise<T.AttendanceGroup2Result> {
        return await this.request.request(attendanceEndpoints.group2, {
            params: {
                course_unit_id: options.courseUnitId,
                group_number: options.groupNumber,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getStudentAttendances(
        options: T.AttendanceStudentAttendancesOptions,
    ): Promise<T.AttendanceStudentAttendancesResult> {
        return await this.request.request(attendanceEndpoints.studentAttendances, {
            params: {
                course_unit_id: options.courseUnitId,
                student_id: options.studentId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async updateAttendances(
        options: T.AttendanceUpdateAttendancesOptions,
    ): Promise<T.AttendanceUpdateAttendancesResult> {
        return await this.request.request(attendanceEndpoints.updateAttendances, {
            params: {
                list_id: options.listId,
                attendance_mode: options.attendanceMode,
                target_group: options.targetGroup,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async updateStudentAttendances(
        options: T.AttendanceUpdateStudentAttendancesOptions,
    ): Promise<T.AttendanceUpdateStudentAttendancesResult> {
        return await this.request.request(attendanceEndpoints.updateStudentAttendances, {
            params: {
                course_unit_id: options.courseUnitId,
                attendance_mode: options.attendanceMode,
                student_id: options.studentId,
                target_lists: options.targetLists,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getUser2(
        options: T.AttendanceUser2Options = {},
    ): Promise<T.AttendanceUser2Result> {
        return await this.request.request(attendanceEndpoints.user2, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }
}
