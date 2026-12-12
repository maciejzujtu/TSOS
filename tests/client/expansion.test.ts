import assert from "node:assert/strict"
import test from "node:test"

import * as TSOS from "@"

test("expanded services are exported and attached to their planned client contexts", () => {
    const client = new TSOS.UsosClient({
        baseUrl: "https://apps.usos.uj.edu.pl",
        consumer: { key: "consumer", secret: "secret" },
    })
    const user = client.withAccessToken({ token: "access", secret: "access-secret" })
    const admin = client.asAdministrator()
    const shared = [
        ["cards", TSOS.CardsService],
        ["credits", TSOS.CreditsService],
        ["geo", TSOS.GeoService],
        ["guide", TSOS.GuideService],
        ["surveys", TSOS.SurveysService],
        ["admDocuments", TSOS.AdmDocumentsService],
        ["csgroups", TSOS.CsgroupsService],
        ["committees", TSOS.CommitteesService],
        ["plctests", TSOS.PlctestsService],
        ["mobility", TSOS.MobilityService],
        ["meetings", TSOS.MeetingsService],
        ["mailclient", TSOS.MailclientService],
        ["mailing", TSOS.MailingService],
        ["fileshare", TSOS.FileshareService],
        ["blobbox", TSOS.BlobboxService],
        ["housing", TSOS.HousingService],
        ["slips", TSOS.SlipsService],
        ["prgroups", TSOS.PrgroupsService],
        ["facperms", TSOS.FacpermsService],
        ["instaddr", TSOS.InstaddrService],
    ] as const
    for (const context of [client, user, admin]) {
        for (const [property, Service] of shared) {
            assert.ok(context[property] instanceof Service, property)
        }
    }
    for (const [property, Service] of [
        ["apistlog", TSOS.ApistlogService],
        ["internships", TSOS.InternshipsService],
        ["emrex", TSOS.EmrexService],
        ["pit", TSOS.PitService],
        ["oauth2", TSOS.OAuth2Service],
        ["statements", TSOS.StatementsService],
    ] as const) {
        assert.ok(admin[property] instanceof Service, property)
        assert.equal(property in client, false, property)
        assert.equal(property in user, false, property)
    }
    assert.ok(user.attendance instanceof TSOS.AttendanceService)
    assert.equal("attendance" in client, false)
    assert.equal("attendance" in admin, false)
})
