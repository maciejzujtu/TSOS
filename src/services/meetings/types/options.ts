import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"
import type * as M from "@/services/meetings/types/models"

export interface MeetingsAcceptParticipantOptions {
    participantId: UsosId
    messageLangCode?: "pl" | "en"
    accessToken?: AccessTokenCredentials
}

export interface MeetingsAcceptParticipantParams {
    participant_id: UsosId
    message_lang_code?: "pl" | "en"
}

export interface MeetingsAvailableMeetingsOptions {
    fields?: readonly M.MeetingField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsAvailableMeetingsParams {
    fields?: readonly M.MeetingField[]
}

export interface MeetingsCartOptions {
    fields?: readonly M.MeetingParticipantField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsCartParams {
    fields?: readonly M.MeetingParticipantField[]
}

export interface MeetingsCourseMeetingsOptions {
    courseId: string
    fields?: readonly M.MeetingField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsCourseMeetingsParams {
    course_id: string
    fields?: readonly M.MeetingField[]
}

export interface MeetingsCoursesWithMeetingsOptions {
    fields?: readonly M.MeetingsCourseUnitField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsCoursesWithMeetingsParams {
    fields?: readonly M.MeetingsCourseUnitField[]
}

export interface MeetingsDeleteNoteOptions {
    noteId: UsosId
    noteType: M.MeetingNoteType
    accessToken?: AccessTokenCredentials
}

export interface MeetingsDeleteNoteParams {
    note_id: UsosId
    note_type: M.MeetingNoteType
}

export interface MeetingsGenerateMeetingDatesOptions {
    startDate: string
    endDate: string
    number: number
    frequency: M.MeetingFrequency
    useCalendar?: boolean
    weekDay?: number
    facId?: string
    startEven?: boolean
    accessToken?: AccessTokenCredentials
}

export interface MeetingsGenerateMeetingDatesParams {
    start_date: string
    end_date: string
    number: number
    frequency: M.MeetingFrequency
    use_calendar?: boolean
    week_day?: number
    fac_id?: string
    start_even?: boolean
}

export interface MeetingsGetMeetingSubstantiationsOptions {
    facId: string
    withParents?: boolean
    fields?: readonly M.MeetingSubstantiationField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsGetMeetingSubstantiationsParams {
    fac_id: string
    with_parents?: boolean
    fields?: readonly M.MeetingSubstantiationField[]
}

export interface MeetingsGetNoteOptions {
    facId: string
    termId: string
    userId: UsosId
    noteType: M.MeetingNoteType
    fields?: readonly M.MeetingNoteField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsGetNoteParams {
    fac_id: string
    term_id: string
    user_id: UsosId
    note_type: M.MeetingNoteType
    fields?: readonly M.MeetingNoteField[]
}

export interface MeetingsGetRejectionSubstantiationsOptions {
    facId: string
    withParents?: boolean
    fields?: readonly M.MeetingSubstantiationField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsGetRejectionSubstantiationsParams {
    fac_id: string
    with_parents?: boolean
    fields?: readonly M.MeetingSubstantiationField[]
}

export interface MeetingsLecturerOptions {
    userId?: UsosId
    fields?: readonly M.MeetingField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsLecturerParams {
    user_id?: UsosId
    fields?: readonly M.MeetingField[]
}

export interface MeetingsLecturerMeetingDatesOptions {
    meetingId: UsosId
    fields?: readonly M.MeetingDateField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsLecturerMeetingDatesParams {
    meeting_id: UsosId
    fields?: readonly M.MeetingDateField[]
}

export interface MeetingsMeetingOptions {
    meetingId: UsosId
    fields?: readonly M.MeetingField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsMeetingParams {
    meeting_id: UsosId
    fields?: readonly M.MeetingField[]
}

export interface MeetingsMeetingAllDatesOptions {
    meetingId: UsosId
    fields?: readonly M.MeetingDateField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsMeetingAllDatesParams {
    meeting_id: UsosId
    fields?: readonly M.MeetingDateField[]
}

export interface MeetingsMeetingDateOptions {
    meetingDateId: UsosId
    fields?: readonly M.MeetingDateField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsMeetingDateParams {
    meeting_date_id: UsosId
    fields?: readonly M.MeetingDateField[]
}

export interface MeetingsMeetingDateParticipantsOptions {
    meetingDateId: UsosId
    fields?: readonly M.MeetingParticipantField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsMeetingDateParticipantsParams {
    meeting_date_id: UsosId
    fields?: readonly M.MeetingParticipantField[]
}

export interface MeetingsMeetingDatesOptions {
    meetingDateIds: readonly UsosId[]
    fields?: readonly M.MeetingDateField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsMeetingDatesParams {
    meeting_date_ids: readonly UsosId[]
    fields?: readonly M.MeetingDateField[]
}

export interface MeetingsMeetingsOptions {
    meetingIds: readonly UsosId[]
    fields?: readonly M.MeetingField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsMeetingsParams {
    meeting_ids: readonly UsosId[]
    fields?: readonly M.MeetingField[]
}

export interface MeetingsNoteOptions {
    id: UsosId
    fields?: readonly M.MeetingNoteInstanceField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsNoteParams {
    id: UsosId
    fields?: readonly M.MeetingNoteInstanceField[]
}

export interface MeetingsOpenMeetingDatesOptions {
    lecturerId: UsosId
    fields?: readonly M.MeetingDateField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsOpenMeetingDatesParams {
    lecturer_id: UsosId
    fields?: readonly M.MeetingDateField[]
}

export interface MeetingsParticipantOptions {
    participantId: UsosId
    fields?: readonly M.MeetingParticipantField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsParticipantParams {
    participant_id: UsosId
    fields?: readonly M.MeetingParticipantField[]
}

export interface MeetingsParticipantsOptions {
    participantIds: readonly UsosId[]
    fields?: readonly M.MeetingParticipantField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsParticipantsParams {
    participant_ids: readonly UsosId[]
    fields?: readonly M.MeetingParticipantField[]
}

export interface MeetingsPutNoteOptions {
    facId: string
    termId: string
    userId: UsosId
    noteType: M.MeetingNoteType
    content: string
    accessToken?: AccessTokenCredentials
}

export interface MeetingsPutNoteParams {
    fac_id: string
    term_id: string
    user_id: UsosId
    note_type: M.MeetingNoteType
    content: string
}

export interface MeetingsRejectParticipantOptions {
    participantId: UsosId
    substantiationId?: UsosId
    substantiationMessage?: string
    messageLangCode?: "pl" | "en"
    accessToken?: AccessTokenCredentials
}

export interface MeetingsRejectParticipantParams {
    participant_id: UsosId
    substantiation_id?: UsosId
    substantiation_message?: string
    message_lang_code?: "pl" | "en"
}

export interface MeetingsSearchMeetingDatesOptions {
    meetingId: UsosId
    fields?: readonly M.MeetingDateField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsSearchMeetingDatesParams {
    meeting_id: UsosId
    fields?: readonly M.MeetingDateField[]
}

export interface MeetingsSignOffOptions {
    meetingDateId: UsosId
    messageLangCode?: "pl" | "en"
    accessToken?: AccessTokenCredentials
}

export interface MeetingsSignOffParams {
    meeting_date_id: UsosId
    message_lang_code?: "pl" | "en"
}

export interface MeetingsSignUpOptions {
    meetingDateId: UsosId
    substantiationId: UsosId
    substantiationMessage?: string
    accessToken?: AccessTokenCredentials
}

export interface MeetingsSignUpParams {
    meeting_date_id: UsosId
    substantiation_id: UsosId
    substantiation_message?: string
}

export interface MeetingsSignUpNonUsosPersonOptions {
    meetingDateId: UsosId
    firstName: string
    lastName: string
    status?: "accepted" | "waiting"
    email?: string
    contactData?: string
    substantiationId?: UsosId
    substantiationMessage?: string
    accessToken?: AccessTokenCredentials
}

export interface MeetingsSignUpNonUsosPersonParams {
    meeting_date_id: UsosId
    first_name: string
    last_name: string
    status?: "accepted" | "waiting"
    email?: string
    contact_data?: string
    substantiation_id?: UsosId
    substantiation_message?: string
}

export interface MeetingsSignUpSpecificUserOptions {
    userId: UsosId
    meetingDateId: UsosId
    status?: "accepted" | "waiting"
    substantiationId?: UsosId
    substantiationMessage?: string
    accessToken?: AccessTokenCredentials
}

export interface MeetingsSignUpSpecificUserParams {
    user_id: UsosId
    meeting_date_id: UsosId
    status?: "accepted" | "waiting"
    substantiation_id?: UsosId
    substantiation_message?: string
}

export interface MeetingsSubstantiationOptions {
    id: UsosId
    fields?: readonly M.MeetingSubstantiationField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsSubstantiationParams {
    id: UsosId
    fields?: readonly M.MeetingSubstantiationField[]
}

export interface MeetingsUserCalendarOptions {
    lecturerId: UsosId
    start?: string
    days?: number
    fields?: readonly M.MeetingDateField[]
    accessToken?: AccessTokenCredentials
}

export interface MeetingsUserCalendarParams {
    lecturer_id: UsosId
    start?: string
    days?: number
    fields?: readonly M.MeetingDateField[]
}
