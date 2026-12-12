import assert from "node:assert/strict"
import test from "node:test"
import { readFileSync } from "node:fs"
import { MeetingsService, meetingsEndpoints } from "@/services/meetings/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("MeetingsService dispatches every reviewed endpoint with its wire parameters", async () => {
    const request = new MockRequestExecutor()
    const service = new MeetingsService(request)
    const token = { token: "access", secret: "access-secret" }
    await service.acceptParticipant({
        participantId: "sample",
        messageLangCode: "en",
        accessToken: token,
    })
    await service.getAvailableMeetings({ fields: ["id"], accessToken: token })
    await service.getCart({ fields: ["id"], accessToken: token })
    await service.getCourseMeetings({ courseId: "sample", fields: ["id"], accessToken: token })
    await service.getCoursesWithMeetings({ fields: ["id"], accessToken: token })
    await service.deleteNote({ noteId: "sample", noteType: "private", accessToken: token })
    await service.generateMeetingDates({
        startDate: "sample",
        endDate: "sample",
        number: 2,
        frequency: "weekly",
        useCalendar: false,
        weekDay: 2,
        facId: "sample",
        startEven: false,
        accessToken: token,
    })
    await service.getMeetingSubstantiations({
        facId: "sample",
        withParents: false,
        fields: ["id", "type"],
        accessToken: token,
    })
    await service.getNote({
        facId: "sample",
        termId: "sample",
        userId: "sample",
        noteType: "private",
        fields: ["id"],
        accessToken: token,
    })
    await service.getRejectionSubstantiations({
        facId: "sample",
        withParents: false,
        fields: ["id", "type"],
        accessToken: token,
    })
    await service.getLecturer({ userId: "sample", fields: ["id"], accessToken: token })
    await service.getLecturerMeetingDates({
        meetingId: "sample",
        fields: ["id"],
        accessToken: token,
    })
    await service.getMeeting({ meetingId: "sample", fields: ["id"], accessToken: token })
    await service.getMeetingAllDates({ meetingId: "sample", fields: ["id"], accessToken: token })
    await service.getMeetingDate({ meetingDateId: "sample", fields: ["id"], accessToken: token })
    await service.getMeetingDateParticipants({
        meetingDateId: "sample",
        fields: ["id"],
        accessToken: token,
    })
    await service.getMeetingDates({
        meetingDateIds: ["one", "two"],
        fields: ["id"],
        accessToken: token,
    })
    await service.getMeetings({ meetingIds: ["one", "two"], fields: ["id"], accessToken: token })
    await service.getNoteInstance({ id: "sample", fields: ["id"], accessToken: token })
    await service.getOpenMeetingDates({ lecturerId: "sample", fields: ["id"], accessToken: token })
    await service.getParticipant({ participantId: "sample", fields: ["id"], accessToken: token })
    await service.getParticipants({
        participantIds: ["one", "two"],
        fields: ["id"],
        accessToken: token,
    })
    await service.putNote({
        facId: "sample",
        termId: "sample",
        userId: "sample",
        noteType: "private",
        content: "sample",
        accessToken: token,
    })
    await service.rejectParticipant({
        participantId: "sample",
        substantiationId: "sample",
        substantiationMessage: "sample",
        messageLangCode: "en",
        accessToken: token,
    })
    await service.searchMeetingDates({ meetingId: "sample", fields: ["id"], accessToken: token })
    await service.signOff({ meetingDateId: "sample", messageLangCode: "en", accessToken: token })
    await service.signUp({
        meetingDateId: "sample",
        substantiationId: "sample",
        substantiationMessage: "sample",
        accessToken: token,
    })
    await service.signUpNonUsosPerson({
        meetingDateId: "sample",
        firstName: "sample",
        lastName: "sample",
        status: "waiting",
        email: "sample",
        contactData: "sample",
        substantiationId: "sample",
        substantiationMessage: "sample",
        accessToken: token,
    })
    await service.signUpSpecificUser({
        userId: "sample",
        meetingDateId: "sample",
        status: "waiting",
        substantiationId: "sample",
        substantiationMessage: "sample",
        accessToken: token,
    })
    await service.getSubstantiation({ id: "sample", fields: ["id", "type"], accessToken: token })
    await service.getUserCalendar({
        lecturerId: "sample",
        start: "sample",
        days: 2,
        fields: ["id"],
        accessToken: token,
    })

    assert.deepEqual(request.calls, [
        {
            path: "services/meetings/accept_participant",
            params: { participant_id: "sample", message_lang_code: "en" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/available_meetings",
            params: { fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/cart",
            params: { fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/course_meetings",
            params: { course_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/courses_with_meetings",
            params: { fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/delete_note",
            params: { note_id: "sample", note_type: "private" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/generate_meeting_dates",
            params: {
                start_date: "sample",
                end_date: "sample",
                number: 2,
                frequency: "weekly",
                use_calendar: false,
                week_day: 2,
                fac_id: "sample",
                start_even: false,
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/get_meeting_substantiations",
            params: { fac_id: "sample", with_parents: false, fields: ["id", "type"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/get_note",
            params: {
                fac_id: "sample",
                term_id: "sample",
                user_id: "sample",
                note_type: "private",
                fields: ["id"],
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/get_rejection_substantiations",
            params: { fac_id: "sample", with_parents: false, fields: ["id", "type"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/lecturer",
            params: { user_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/lecturer_meeting_dates",
            params: { meeting_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/meeting",
            params: { meeting_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/meeting_all_dates",
            params: { meeting_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/meeting_date",
            params: { meeting_date_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/meeting_date_participants",
            params: { meeting_date_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/meeting_dates",
            params: { meeting_date_ids: ["one", "two"], fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/meetings",
            params: { meeting_ids: ["one", "two"], fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/note",
            params: { id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/open_meeting_dates",
            params: { lecturer_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/participant",
            params: { participant_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/participants",
            params: { participant_ids: ["one", "two"], fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/put_note",
            params: {
                fac_id: "sample",
                term_id: "sample",
                user_id: "sample",
                note_type: "private",
                content: "sample",
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/reject_participant",
            params: {
                participant_id: "sample",
                substantiation_id: "sample",
                substantiation_message: "sample",
                message_lang_code: "en",
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/search_meeting_dates",
            params: { meeting_id: "sample", fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/sign_off",
            params: { meeting_date_id: "sample", message_lang_code: "en" },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/sign_up",
            params: {
                meeting_date_id: "sample",
                substantiation_id: "sample",
                substantiation_message: "sample",
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/sign_up_non_usos_person",
            params: {
                meeting_date_id: "sample",
                first_name: "sample",
                last_name: "sample",
                status: "waiting",
                email: "sample",
                contact_data: "sample",
                substantiation_id: "sample",
                substantiation_message: "sample",
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/sign_up_specific_user",
            params: {
                user_id: "sample",
                meeting_date_id: "sample",
                status: "waiting",
                substantiation_id: "sample",
                substantiation_message: "sample",
            },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/substantiation",
            params: { id: "sample", fields: ["id", "type"] },
            token: token,
            oauthCallback: undefined,
        },
        {
            path: "services/meetings/user_calendar",
            params: { lecturer_id: "sample", start: "sample", days: 2, fields: ["id"] },
            token: token,
            oauthCallback: undefined,
        },
    ])
})

test("MeetingsService matches reviewed UJ authentication and transport metadata", () => {
    const fixture = JSON.parse(
        readFileSync(new URL("../fixtures/meetings-contracts.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        http: string
        response: string
        consumer: string
        token: string
        admin: boolean
        https: boolean
        scopes: string[]
    }>
    assert.equal(Object.keys(meetingsEndpoints).length, fixture.length)
    for (const expected of fixture) {
        const endpoint = Object.values(meetingsEndpoints).find(
            (value) => value.path === expected.path,
        )
        assert.ok(endpoint, expected.path)
        assert.equal(endpoint.method, expected.http, expected.path)
        assert.equal(endpoint.response, expected.response, expected.path)
        assert.equal(endpoint.auth.consumer, expected.consumer, expected.path)
        assert.equal(endpoint.auth.token, expected.token, expected.path)
        assert.equal(endpoint.auth.administrativeOnly ?? false, expected.admin, expected.path)
        assert.equal(endpoint.auth.sslRequired, expected.https, expected.path)
        assert.deepEqual(endpoint.auth.scopes ?? [], expected.scopes, expected.path)
    }
})

test("meeting models and nullable references pass through without reshaping", async () => {
    const request = new MockRequestExecutor()
    const service = new MeetingsService(request)
    const result = {
        "date-1": {
            id: "date-1",
            room: null,
            user_status: null,
            can_i_sign_up: false,
            registered_participants_count: 0,
        },
    }
    request.responses.set("services/meetings/meeting_dates", result)
    assert.equal(
        await service.getMeetingDates({
            meetingDateIds: ["date-1"],
            fields: ["room", "user_status"],
        }),
        result,
    )
    await service.generateMeetingDates({
        startDate: "2026-12-01",
        endDate: "2026-12-31",
        number: 2,
        frequency: "weekly",
        useCalendar: false,
        startEven: false,
    })
    assert.deepEqual(request.calls.at(-1)?.params, {
        start_date: "2026-12-01",
        end_date: "2026-12-31",
        number: 2,
        frequency: "weekly",
        use_calendar: false,
        week_day: undefined,
        fac_id: undefined,
        start_even: false,
    })
})
