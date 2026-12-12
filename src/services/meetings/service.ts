import type { RequestExecutor } from "@/core/requester"
import { meetingsEndpoints } from "@/services/meetings/endpoints"
import type * as T from "@/services/meetings/types"

export class MeetingsService {
    public constructor(private readonly request: RequestExecutor) {}

    public async acceptParticipant(
        options: T.MeetingsAcceptParticipantOptions,
    ): Promise<T.MeetingsEmptyResult> {
        return await this.request.request(meetingsEndpoints.acceptParticipant, {
            params: {
                participant_id: options.participantId,
                message_lang_code: options.messageLangCode,
            },
            token: options.accessToken,
        })
    }

    public async getAvailableMeetings(
        options: T.MeetingsAvailableMeetingsOptions = {},
    ): Promise<T.Meeting[]> {
        return await this.request.request(meetingsEndpoints.availableMeetings, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getCart(options: T.MeetingsCartOptions = {}): Promise<T.MeetingParticipant[]> {
        return await this.request.request(meetingsEndpoints.cart, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getCourseMeetings(options: T.MeetingsCourseMeetingsOptions): Promise<T.Meeting[]> {
        return await this.request.request(meetingsEndpoints.courseMeetings, {
            params: {
                course_id: options.courseId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getCoursesWithMeetings(
        options: T.MeetingsCoursesWithMeetingsOptions = {},
    ): Promise<T.MeetingsCourseUnit[]> {
        return await this.request.request(meetingsEndpoints.coursesWithMeetings, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async deleteNote(options: T.MeetingsDeleteNoteOptions): Promise<T.MeetingsEmptyResult> {
        return await this.request.request(meetingsEndpoints.deleteNote, {
            params: {
                note_id: options.noteId,
                note_type: options.noteType,
            },
            token: options.accessToken,
        })
    }

    public async generateMeetingDates(
        options: T.MeetingsGenerateMeetingDatesOptions,
    ): Promise<string[]> {
        return await this.request.request(meetingsEndpoints.generateMeetingDates, {
            params: {
                start_date: options.startDate,
                end_date: options.endDate,
                number: options.number,
                frequency: options.frequency,
                use_calendar: options.useCalendar,
                week_day: options.weekDay,
                fac_id: options.facId,
                start_even: options.startEven,
            },
            token: options.accessToken,
        })
    }

    public async getMeetingSubstantiations(
        options: T.MeetingsGetMeetingSubstantiationsOptions,
    ): Promise<T.MeetingSubstantiation[]> {
        return await this.request.request(meetingsEndpoints.getMeetingSubstantiations, {
            params: {
                fac_id: options.facId,
                with_parents: options.withParents,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getNote(options: T.MeetingsGetNoteOptions): Promise<T.MeetingNote> {
        return await this.request.request(meetingsEndpoints.getNote, {
            params: {
                fac_id: options.facId,
                term_id: options.termId,
                user_id: options.userId,
                note_type: options.noteType,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getRejectionSubstantiations(
        options: T.MeetingsGetRejectionSubstantiationsOptions,
    ): Promise<T.MeetingSubstantiation[]> {
        return await this.request.request(meetingsEndpoints.getRejectionSubstantiations, {
            params: {
                fac_id: options.facId,
                with_parents: options.withParents,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getLecturer(options: T.MeetingsLecturerOptions = {}): Promise<T.Meeting[]> {
        return await this.request.request(meetingsEndpoints.lecturer, {
            params: {
                user_id: options.userId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getLecturerMeetingDates(
        options: T.MeetingsLecturerMeetingDatesOptions,
    ): Promise<T.MeetingDate[]> {
        return await this.request.request(meetingsEndpoints.lecturerMeetingDates, {
            params: {
                meeting_id: options.meetingId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getMeeting(options: T.MeetingsMeetingOptions): Promise<T.Meeting> {
        return await this.request.request(meetingsEndpoints.meeting, {
            params: {
                meeting_id: options.meetingId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getMeetingAllDates(
        options: T.MeetingsMeetingAllDatesOptions,
    ): Promise<T.MeetingDate[]> {
        return await this.request.request(meetingsEndpoints.meetingAllDates, {
            params: {
                meeting_id: options.meetingId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getMeetingDate(options: T.MeetingsMeetingDateOptions): Promise<T.MeetingDate> {
        return await this.request.request(meetingsEndpoints.meetingDate, {
            params: {
                meeting_date_id: options.meetingDateId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getMeetingDateParticipants(
        options: T.MeetingsMeetingDateParticipantsOptions,
    ): Promise<T.MeetingParticipant[]> {
        return await this.request.request(meetingsEndpoints.meetingDateParticipants, {
            params: {
                meeting_date_id: options.meetingDateId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getMeetingDates(
        options: T.MeetingsMeetingDatesOptions,
    ): Promise<Record<string, T.MeetingDate>> {
        return await this.request.request(meetingsEndpoints.meetingDates, {
            params: {
                meeting_date_ids: options.meetingDateIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getMeetings(
        options: T.MeetingsMeetingsOptions,
    ): Promise<Record<string, T.Meeting | null>> {
        return await this.request.request(meetingsEndpoints.meetings, {
            params: {
                meeting_ids: options.meetingIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getNoteInstance(options: T.MeetingsNoteOptions): Promise<T.MeetingNoteInstance> {
        return await this.request.request(meetingsEndpoints.note, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getOpenMeetingDates(
        options: T.MeetingsOpenMeetingDatesOptions,
    ): Promise<T.MeetingDate[]> {
        return await this.request.request(meetingsEndpoints.openMeetingDates, {
            params: {
                lecturer_id: options.lecturerId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getParticipant(
        options: T.MeetingsParticipantOptions,
    ): Promise<T.MeetingParticipant> {
        return await this.request.request(meetingsEndpoints.participant, {
            params: {
                participant_id: options.participantId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getParticipants(
        options: T.MeetingsParticipantsOptions,
    ): Promise<Record<string, T.MeetingParticipant>> {
        return await this.request.request(meetingsEndpoints.participants, {
            params: {
                participant_ids: options.participantIds,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async putNote(options: T.MeetingsPutNoteOptions): Promise<T.MeetingsEmptyResult> {
        return await this.request.request(meetingsEndpoints.putNote, {
            params: {
                fac_id: options.facId,
                term_id: options.termId,
                user_id: options.userId,
                note_type: options.noteType,
                content: options.content,
            },
            token: options.accessToken,
        })
    }

    public async rejectParticipant(
        options: T.MeetingsRejectParticipantOptions,
    ): Promise<T.MeetingsEmptyResult> {
        return await this.request.request(meetingsEndpoints.rejectParticipant, {
            params: {
                participant_id: options.participantId,
                substantiation_id: options.substantiationId,
                substantiation_message: options.substantiationMessage,
                message_lang_code: options.messageLangCode,
            },
            token: options.accessToken,
        })
    }

    public async searchMeetingDates(
        options: T.MeetingsSearchMeetingDatesOptions,
    ): Promise<T.MeetingDate[]> {
        return await this.request.request(meetingsEndpoints.searchMeetingDates, {
            params: {
                meeting_id: options.meetingId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async signOff(options: T.MeetingsSignOffOptions): Promise<T.MeetingsEmptyResult> {
        return await this.request.request(meetingsEndpoints.signOff, {
            params: {
                meeting_date_id: options.meetingDateId,
                message_lang_code: options.messageLangCode,
            },
            token: options.accessToken,
        })
    }

    public async signUp(options: T.MeetingsSignUpOptions): Promise<T.MeetingsEmptyResult> {
        return await this.request.request(meetingsEndpoints.signUp, {
            params: {
                meeting_date_id: options.meetingDateId,
                substantiation_id: options.substantiationId,
                substantiation_message: options.substantiationMessage,
            },
            token: options.accessToken,
        })
    }

    public async signUpNonUsosPerson(
        options: T.MeetingsSignUpNonUsosPersonOptions,
    ): Promise<T.MeetingsEmptyResult> {
        return await this.request.request(meetingsEndpoints.signUpNonUsosPerson, {
            params: {
                meeting_date_id: options.meetingDateId,
                first_name: options.firstName,
                last_name: options.lastName,
                status: options.status,
                email: options.email,
                contact_data: options.contactData,
                substantiation_id: options.substantiationId,
                substantiation_message: options.substantiationMessage,
            },
            token: options.accessToken,
        })
    }

    public async signUpSpecificUser(
        options: T.MeetingsSignUpSpecificUserOptions,
    ): Promise<T.MeetingsEmptyResult> {
        return await this.request.request(meetingsEndpoints.signUpSpecificUser, {
            params: {
                user_id: options.userId,
                meeting_date_id: options.meetingDateId,
                status: options.status,
                substantiation_id: options.substantiationId,
                substantiation_message: options.substantiationMessage,
            },
            token: options.accessToken,
        })
    }

    public async getSubstantiation(
        options: T.MeetingsSubstantiationOptions,
    ): Promise<T.MeetingSubstantiation> {
        return await this.request.request(meetingsEndpoints.substantiation, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getUserCalendar(options: T.MeetingsUserCalendarOptions): Promise<T.MeetingDate[]> {
        return await this.request.request(meetingsEndpoints.userCalendar, {
            params: {
                lecturer_id: options.lecturerId,
                start: options.start,
                days: options.days,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }
}
