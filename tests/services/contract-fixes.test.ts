import assert from "node:assert/strict"
import test from "node:test"

import {
    UsosAuthenticationError,
    UsosClient,
    UsosConfigurationError,
    crstestsEndpoints,
} from "@"
import type {
    CrstestsService,
    ExamrepCourseEdition2Result,
    ExamrepExamResult,
    ExamrepUserResult,
    Examrep2ExamrepResult,
    Examrep2GradeValueResult,
    Examrep2StudentGradeResult,
} from "@"

// UJ apiref/method and the complete crstests reference, verified 2026-12-12.
const protectedReads = [
    {
        endpoint: crstestsEndpoints.courseTest,
        call: (service: CrstestsService) => service.getCourseTest({ id: 1 }),
    },
    {
        endpoint: crstestsEndpoints.folderNodeDetails,
        call: (service: CrstestsService) =>
            service.getFolderNodeDetails({ id: 1, fields: ["points_min"] }),
    },
    {
        endpoint: crstestsEndpoints.gradeNodeDetails,
        call: (service: CrstestsService) =>
            service.getGradeNodeDetails({ id: 1, fields: ["grade_type"] }),
    },
    {
        endpoint: crstestsEndpoints.node2,
        call: (service: CrstestsService) => service.getNode2({ nodeId: 1 }),
    },
    {
        endpoint: crstestsEndpoints.taskNodeDetails,
        call: (service: CrstestsService) => service.getTaskNodeDetails({ id: 1 }),
    },
]

test("course-test reads reject missing credentials and HTTP before dispatch", async () => {
    let dispatches = 0
    const fetchMock: typeof fetch = async () => {
        dispatches++
        return Response.json({})
    }
    const consumer = { key: "synthetic-key", secret: "synthetic-secret" }
    const accessToken = { token: "context-token", secret: "synthetic-token-secret" }
    const anonymous = new UsosClient({ baseUrl: "https://example.invalid", fetch: fetchMock })
    const application = new UsosClient({
        baseUrl: "https://example.invalid", consumer, fetch: fetchMock,
    })
    const insecure = new UsosClient({
        baseUrl: "http://example.invalid", consumer, fetch: fetchMock,
    }).withAccessToken(accessToken)

    for (const { call } of protectedReads) {
        await assert.rejects(() => call(anonymous.crstests), UsosAuthenticationError)
        await assert.rejects(() => call(application.crstests), UsosAuthenticationError)
        await assert.rejects(() => call(insecure.crstests), UsosConfigurationError)
    }
    assert.equal(dispatches, 0)
})

test("protected course-test reads retain context and explicit token signing", async () => {
    const calls: Array<{ path: string; authorization: string | null }> = []
    const client = new UsosClient({
        baseUrl: "https://example.invalid",
        consumer: { key: "synthetic-key", secret: "synthetic-secret" },
        fetch: async (input, init) => {
            calls.push({
                path: new URL(String(input)).pathname,
                authorization: new Headers(init?.headers).get("Authorization"),
            })
            return Response.json({})
        },
    })
    const user = client.withAccessToken({ token: "context-token", secret: "synthetic-secret" })
    for (const { call, endpoint } of protectedReads) {
        await call(user.crstests)
        assert.equal(calls.at(-1)?.path, `/${endpoint.path}`)
        assert.match(calls.at(-1)?.authorization ?? "", /oauth_token="context-token"/)
        assert.deepEqual(endpoint.auth.scopes, ["crstests"])
    }
    await client.crstests.getCourseTest({
        id: 1,
        accessToken: { token: "override-token", secret: "synthetic-secret" },
    })
    assert.match(calls.at(-1)?.authorization ?? "", /oauth_token="override-token"/)
})

test("attendance membership flags serialize true and false and preserve omission", async () => {
    const flags: Array<string | null> = []
    const client = new UsosClient({
        baseUrl: "https://example.invalid",
        consumer: { key: "synthetic-key", secret: "synthetic-secret" },
        fetch: async (input) => {
            const url = new URL(String(input))
            assert.equal(url.pathname, "/services/attendance/attendance")
            flags.push(url.searchParams.get("include_non_members"))
            return Response.json([])
        },
    }).withAccessToken({ token: "synthetic-token", secret: "synthetic-secret" })

    await client.attendance.getAttendance({ listId: 1, includeNonMembers: true })
    await client.attendance.getAttendance({ listId: 1, includeNonMembers: false })
    await client.attendance.getAttendance({ listId: 1 })
    assert.deepEqual(flags, ["true", "false", null])
})

test("exam reports expose selected nested models, null grades and scalar types", async () => {
    const value: Examrep2GradeValueResult = {
        symbol: "5", order_key: 5, passes: true, decimal_value: 5, name: { pl: "bardzo dobry" },
    }
    // These checks must fail compilation if the fields regress to unknown or loose strings.
    const passes: boolean | undefined = value.passes
    const decimal: number | null | undefined = value.decimal_value
    // @ts-expect-error USOS documents a boolean, not a string.
    const invalid: Examrep2GradeValueResult = { passes: "true" }
    void invalid
    const report: Examrep2ExamrepResult = { id: "report", sessions: [{ number: 1, is_open: true }] }
    const grade: Examrep2StudentGradeResult = { grade_value: null, examrep_session: { number: 1 } }
    const legacy: ExamrepExamResult = { counts_into_average: true, description: { en: "Exam" } }
    const edition: ExamrepCourseEdition2Result = { course_exams: null, course_units_exams: {} }
    const terms: ExamrepUserResult = {
        "2026Z": { course: [{ course_grades: [legacy], course_units_grades: {} }] },
    }
    const client = new UsosClient({
        baseUrl: "https://example.invalid",
        consumer: { key: "synthetic-key", secret: "synthetic-secret" },
        fetch: async (input) => {
            const path = new URL(String(input)).pathname
            if (path.endsWith("/examinee") || path.endsWith("/grader")) {
                return Response.json([report])
            }
            if (path.endsWith("/student_grades")) {
                return Response.json([grade])
            }
            if (path.endsWith("/user")) {
                return Response.json(terms)
            }
            if (path.endsWith("/user2")) {
                return Response.json({ "2026Z": { course: [legacy] } })
            }
            return Response.json(edition)
        },
    }).withAccessToken({ token: "synthetic-token", secret: "synthetic-secret" })

    const examinee = await client.examrep2.getExaminee({ userId: 1 })
    const grader = await client.examrep2.getGrader()
    const compatibleReports: Record<string, unknown>[] = examinee
    void compatibleReports
    const grades = await client.examrep2.getStudentGrades({ examrepId: "report", studentId: 1 })
    const compatibleGrades: Record<string, unknown>[] = grades
    void compatibleGrades
    const course = await client.examrep.getCourseEdition2({ courseId: "course", termId: "2026Z" })
    const user = await client.examrep.getUser({ termIds: ["2026Z"] })
    const user2 = await client.examrep.getUser2()
    const open: boolean | undefined = examinee[0]?.sessions?.[0]?.is_open
    const selectedGrade: Examrep2GradeValueResult | null | undefined = grades[0]?.grade_value
    const counted: boolean | undefined = user2["2026Z"]?.course?.[0]?.counts_into_average
    assert.equal(passes, true)
    assert.equal(decimal, 5)
    assert.equal(open, true)
    assert.equal(grader[0]?.id, "report")
    assert.equal(selectedGrade, null)
    assert.equal(counted, true)
    assert.equal(course.course_exams, null)
    assert.equal(user["2026Z"]?.course?.[0]?.course_grades[0]?.description?.en, "Exam")
})
