import assert from "node:assert/strict"
import test from "node:test"
import { readFile } from "node:fs/promises"

import { AttendanceService, attendanceEndpoints } from "@/services/attendance/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("attendance expansion maps reviewed UJ arguments and authentication contracts", async () => {
    const request = new MockRequestExecutor()
    const service = new AttendanceService(request)
    await service.getAttendanceList2({
        listId: "item-1",
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getAttendanceLists2({
        listIds: ["1", "2"],
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getAttendanceSummaries({
        courseUnitId: "item-1",
        studentIds: ["1", "2"],
        fields: ["attendances"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getCourseUnit({
        courseUnitId: "item-1",
        generalOnly: false,
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.createFromTimetable2({
        courseUnitId: "item-1",
        groupNumbers: [1, 2],
        defaultMode: "remote",
        dryRun: false,
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.deleteAttendance({
        listId: "item-1",
        studentId: "item-1",
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getGroup2({
        courseUnitId: "item-1",
        groupNumber: 0,
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getStudentAttendances({
        courseUnitId: "item-1",
        studentId: "item-1",
        fields: ["attendance"],
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.updateAttendances({
        listId: "item-1",
        attendanceMode: "remote",
        targetGroup: "unknown_status",
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.updateStudentAttendances({
        courseUnitId: "item-1",
        attendanceMode: "presence",
        studentId: "item-1",
        targetLists: "unknown_status",
        accessToken: { token: "access", secret: "access-secret" },
    })
    await service.getUser2({
        fields: ["id"],
        accessToken: { token: "access", secret: "access-secret" },
    })

    const expected = JSON.parse(
        await readFile(new URL("../fixtures/attendance-expansion.json", import.meta.url), "utf8"),
    ) as Array<{
        path: string
        method: string
        response: string
        auth: object
        params: object
        token?: object
    }>
    const endpoints = Object.values(attendanceEndpoints)
    assert.equal(request.calls.length, expected.length)
    for (const [index, entry] of expected.entries()) {
        const call = request.calls[index]
        assert.equal(call?.path, entry.path)
        const params = Object.fromEntries(
            Object.entries(call?.params ?? {}).filter(([, value]) => value !== undefined),
        )
        assert.deepEqual(params, entry.params, entry.path)
        assert.deepEqual(call?.token, entry.token, entry.path)
        const endpoint = endpoints.find((value) => value.path === entry.path)
        assert.equal(endpoint?.method, entry.method, entry.path)
        assert.equal(endpoint?.response, entry.response, entry.path)
        assert.deepEqual(endpoint?.auth, entry.auth, entry.path)
    }
})
