import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/meetings/types"

export interface MeetingsEndpoints {
    acceptParticipant: EndpointDefinition<T.MeetingsAcceptParticipantParams, T.MeetingsEmptyResult>
    availableMeetings: EndpointDefinition<T.MeetingsAvailableMeetingsParams, T.Meeting[]>
    cart: EndpointDefinition<T.MeetingsCartParams, T.MeetingParticipant[]>
    courseMeetings: EndpointDefinition<T.MeetingsCourseMeetingsParams, T.Meeting[]>
    coursesWithMeetings: EndpointDefinition<
        T.MeetingsCoursesWithMeetingsParams,
        T.MeetingsCourseUnit[]
    >
    deleteNote: EndpointDefinition<T.MeetingsDeleteNoteParams, T.MeetingsEmptyResult>
    generateMeetingDates: EndpointDefinition<T.MeetingsGenerateMeetingDatesParams, string[]>
    getMeetingSubstantiations: EndpointDefinition<
        T.MeetingsGetMeetingSubstantiationsParams,
        T.MeetingSubstantiation[]
    >
    getNote: EndpointDefinition<T.MeetingsGetNoteParams, T.MeetingNote>
    getRejectionSubstantiations: EndpointDefinition<
        T.MeetingsGetRejectionSubstantiationsParams,
        T.MeetingSubstantiation[]
    >
    lecturer: EndpointDefinition<T.MeetingsLecturerParams, T.Meeting[]>
    lecturerMeetingDates: EndpointDefinition<T.MeetingsLecturerMeetingDatesParams, T.MeetingDate[]>
    meeting: EndpointDefinition<T.MeetingsMeetingParams, T.Meeting>
    meetingAllDates: EndpointDefinition<T.MeetingsMeetingAllDatesParams, T.MeetingDate[]>
    meetingDate: EndpointDefinition<T.MeetingsMeetingDateParams, T.MeetingDate>
    meetingDateParticipants: EndpointDefinition<
        T.MeetingsMeetingDateParticipantsParams,
        T.MeetingParticipant[]
    >
    meetingDates: EndpointDefinition<T.MeetingsMeetingDatesParams, Record<string, T.MeetingDate>>
    meetings: EndpointDefinition<T.MeetingsMeetingsParams, Record<string, T.Meeting | null>>
    note: EndpointDefinition<T.MeetingsNoteParams, T.MeetingNoteInstance>
    openMeetingDates: EndpointDefinition<T.MeetingsOpenMeetingDatesParams, T.MeetingDate[]>
    participant: EndpointDefinition<T.MeetingsParticipantParams, T.MeetingParticipant>
    participants: EndpointDefinition<
        T.MeetingsParticipantsParams,
        Record<string, T.MeetingParticipant>
    >
    putNote: EndpointDefinition<T.MeetingsPutNoteParams, T.MeetingsEmptyResult>
    rejectParticipant: EndpointDefinition<T.MeetingsRejectParticipantParams, T.MeetingsEmptyResult>
    searchMeetingDates: EndpointDefinition<T.MeetingsSearchMeetingDatesParams, T.MeetingDate[]>
    signOff: EndpointDefinition<T.MeetingsSignOffParams, T.MeetingsEmptyResult>
    signUp: EndpointDefinition<T.MeetingsSignUpParams, T.MeetingsEmptyResult>
    signUpNonUsosPerson: EndpointDefinition<
        T.MeetingsSignUpNonUsosPersonParams,
        T.MeetingsEmptyResult
    >
    signUpSpecificUser: EndpointDefinition<
        T.MeetingsSignUpSpecificUserParams,
        T.MeetingsEmptyResult
    >
    substantiation: EndpointDefinition<T.MeetingsSubstantiationParams, T.MeetingSubstantiation>
    userCalendar: EndpointDefinition<T.MeetingsUserCalendarParams, T.MeetingDate[]>
}

export const meetingsEndpoints: MeetingsEndpoints = {
    acceptParticipant: {
        path: "services/meetings/accept_participant",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    availableMeetings: {
        path: "services/meetings/available_meetings",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    cart: {
        path: "services/meetings/cart",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    courseMeetings: {
        path: "services/meetings/course_meetings",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    coursesWithMeetings: {
        path: "services/meetings/courses_with_meetings",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    deleteNote: {
        path: "services/meetings/delete_note",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    generateMeetingDates: {
        path: "services/meetings/generate_meeting_dates",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    getMeetingSubstantiations: {
        path: "services/meetings/get_meeting_substantiations",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    getNote: {
        path: "services/meetings/get_note",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    getRejectionSubstantiations: {
        path: "services/meetings/get_rejection_substantiations",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    lecturer: {
        path: "services/meetings/lecturer",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    lecturerMeetingDates: {
        path: "services/meetings/lecturer_meeting_dates",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    meeting: {
        path: "services/meetings/meeting",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    meetingAllDates: {
        path: "services/meetings/meeting_all_dates",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    meetingDate: {
        path: "services/meetings/meeting_date",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    meetingDateParticipants: {
        path: "services/meetings/meeting_date_participants",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    meetingDates: {
        path: "services/meetings/meeting_dates",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    meetings: {
        path: "services/meetings/meetings",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    note: {
        path: "services/meetings/note",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    openMeetingDates: {
        path: "services/meetings/open_meeting_dates",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    participant: {
        path: "services/meetings/participant",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    participants: {
        path: "services/meetings/participants",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    putNote: {
        path: "services/meetings/put_note",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    rejectParticipant: {
        path: "services/meetings/reject_participant",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    searchMeetingDates: {
        path: "services/meetings/search_meeting_dates",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    signOff: {
        path: "services/meetings/sign_off",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    signUp: {
        path: "services/meetings/sign_up",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    signUpNonUsosPerson: {
        path: "services/meetings/sign_up_non_usos_person",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    signUpSpecificUser: {
        path: "services/meetings/sign_up_specific_user",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
    substantiation: {
        path: "services/meetings/substantiation",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: false,
        },
    },
    userCalendar: {
        path: "services/meetings/user_calendar",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
        },
    },
}
