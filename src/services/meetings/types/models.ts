import type { GeoRoom } from "@/services/geo/types"
import type { User } from "@/services/users/types"
import type { Faculty } from "@/services/fac/types"
import type { Term } from "@/services/terms/types"
import type { Group } from "@/services/groups/types"
import type { LegacyCourseUnit } from "@/services/courses/types"
import type { LangDict, UsosId } from "@/types/common"

export type MeetingState = "active" | "in_preparation" | "closed" | "archived"
export type MeetingRegistrationStatus = "accepted" | "waiting" | "rejected" | "token_created"
export type MeetingNoteType = "private" | "public"
export type MeetingFrequency =
    "daily" | "weekly" | "week_days" | "weekends" | "biweekly_odd" | "biweekly_even" | "monthly"
export type MeetingsEmptyResult = Record<string, never>
export type MeetingsCourseUnit = LegacyCourseUnit

export interface Meeting {
    id?: UsosId
    name?: LangDict
    comment?: LangDict
    faculty?: Faculty
    term?: Term | null
    lecturer?: User
    open?: boolean
    can_i_attend?: boolean
    state?: MeetingState
    substantiation_mode?: "this_faculty_only" | "this_faculty_and_parents"
    auto_accept?: boolean
    groups?: Group[]
    soonest_datetime?: string | null
}

export interface MeetingDate {
    id?: UsosId
    comment?: LangDict
    start_time?: string
    end_time?: string
    registration_start_time?: string
    registration_end_time?: string
    seats_limit?: number | null
    reserve_seats_limit?: number | null
    meeting?: Meeting
    registered_participants_count?: number
    accepted_participants_count?: number
    waiting_participants_count?: number
    user_status?: MeetingRegistrationStatus | null
    can_i_sign_up?: boolean
    can_i_sign_out?: boolean
    room?: GeoRoom | null
}

export interface MeetingNote {
    id?: UsosId
    creation_date?: string
    content?: string
}

export interface MeetingNoteInstance {
    id?: UsosId
    faculty?: Faculty | null
    term?: Term | null
    user?: User
    creation_date?: string
    private_note?: string
    public_note?: string
}

export interface MeetingSubstantiation {
    id?: UsosId
    name?: LangDict
    message?: LangDict
    type?: "meeting" | "rejection"
    faculty?: Faculty
}

export interface MeetingParticipant {
    id?: UsosId
    is_external?: boolean
    user?: User | null
    meeting_date?: MeetingDate
    external_first_name?: string | null
    external_last_name?: string | null
    external_email?: string | null
    external_contact?: string | null
    status?: MeetingRegistrationStatus
    is_reserve?: boolean
    /** The reference does not specify the representation of available actions. */
    lecturer_actions?: unknown
    user_actions?: unknown
    public_notes?: MeetingNoteInstance[]
    private_notes?: MeetingNoteInstance[]
    substantiation?: MeetingSubstantiation | null
    rejection_substantiation?: MeetingSubstantiation | null
    substantiation_message?: string | null
    rejection_substantiation_message?: string | null
    number_in_queue?: number | null
}

export type MeetingField =
    | keyof Meeting
    | `faculty[${string}]`
    | `term[${string}]`
    | `lecturer[${string}]`
    | `groups[${string}]`
export type MeetingDateField = keyof MeetingDate | `meeting[${string}]` | `room[${string}]`
export type MeetingParticipantField =
    | keyof MeetingParticipant
    | `user[${string}]`
    | `meeting_date[${string}]`
    | `public_notes[${string}]`
    | `private_notes[${string}]`
    | `substantiation[${string}]`
    | `rejection_substantiation[${string}]`
export type MeetingNoteField = keyof MeetingNote
export type MeetingNoteInstanceField =
    keyof MeetingNoteInstance | `faculty[${string}]` | `term[${string}]` | `user[${string}]`
export type MeetingSubstantiationField = keyof MeetingSubstantiation | `faculty[${string}]`
export type MeetingsCourseUnitField =
    "id" | "course_name" | "course_id" | "term_id" | "homepage_url" | "profile_url" | "classtype_id"
