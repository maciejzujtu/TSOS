import { CardsService } from "@/services/cards/service"
import { CreditsService } from "@/services/credits/service"
import { GeoService } from "@/services/geo/service"
import { GuideService } from "@/services/guide/service"
import { SurveysService } from "@/services/surveys/service"
import { AdmDocumentsService } from "@/services/adm_documents/service"
import { CsgroupsService } from "@/services/csgroups/service"
import { HousingService } from "@/services/housing/service"
import { MailclientService } from "@/services/mailclient/service"
import { MeetingsService } from "@/services/meetings/service"
import { MobilityService } from "@/services/mobility/service"
import { SlipsService } from "@/services/slips/service"
import { BlobboxService } from "@/services/blobbox/service"
import { CommitteesService } from "@/services/committees/service"
import { FacpermsService } from "@/services/facperms/service"
import { FileshareService } from "@/services/fileshare/service"
import { InstaddrService } from "@/services/instaddr/service"
import { MailingService } from "@/services/mailing/service"
import { PlctestsService } from "@/services/plctests/service"
import { PrgroupsService } from "@/services/prgroups/service"
import type { AuthContext } from "@/core/auth"
import { HttpRequester } from "@/core/requester"

import { ApiRefService } from "@/services/apiref/service"
import { ApiSrvService } from "@/services/apisrv/service"
import { CalendarService } from "@/services/calendar/service"
import { CoursesService } from "@/services/courses/service"
import { CrstestsService } from "@/services/crstests/service"
import { ExamrepService } from "@/services/examrep/service"
import { Examrep2Service } from "@/services/examrep2/service"
import { ExamsService } from "@/services/exams/service"
import { EventsService } from "@/services/events/service"
import { Events2Service } from "@/services/events2/service"
import { FacService } from "@/services/fac/service"
import { GradesService } from "@/services/grades/service"
import { GroupsService } from "@/services/groups/service"
import { NewsService } from "@/services/news/service"
import { PaymentsService } from "@/services/payments/service"
import { PhonesService } from "@/services/phones/service"
import { PhotosService } from "@/services/photos/service"
import { ProgsService } from "@/services/progs/service"
import { RegistrationsService } from "@/services/registrations/service"
import { TermsService } from "@/services/terms/service"
import { ThesesService } from "@/services/theses/service"
import { TtService } from "@/services/tt/service"
import { UsersService } from "@/services/users/service"
import { UprefsService } from "@/services/uprefs/service"

import type { BaseClientOptions } from "@/client/types"

export abstract class BaseClient<Auth extends AuthContext> {
    public readonly baseUrl: URL
    public readonly apiref: ApiRefService
    public readonly apisrv: ApiSrvService
    public readonly calendar: CalendarService
    public readonly terms: TermsService
    public readonly fac: FacService
    public readonly courses: CoursesService
    public readonly crstests: CrstestsService
    public readonly examrep: ExamrepService
    public readonly examrep2: Examrep2Service
    public readonly exams: ExamsService
    public readonly events: EventsService
    public readonly events2: Events2Service
    public readonly grades: GradesService
    public readonly users: UsersService
    public readonly groups: GroupsService
    public readonly news: NewsService
    public readonly payments: PaymentsService
    public readonly phones: PhonesService
    public readonly photos: PhotosService
    public readonly progs: ProgsService
    public readonly registrations: RegistrationsService
    public readonly tt: TtService
    public readonly theses: ThesesService
    public readonly uprefs: UprefsService

    public readonly cards: CardsService
    public readonly credits: CreditsService
    public readonly geo: GeoService
    public readonly guide: GuideService
    public readonly surveys: SurveysService
    public readonly admDocuments: AdmDocumentsService
    public readonly csgroups: CsgroupsService
    public readonly housing: HousingService
    public readonly mailclient: MailclientService
    public readonly meetings: MeetingsService
    public readonly mobility: MobilityService
    public readonly slips: SlipsService
    public readonly blobbox: BlobboxService
    public readonly committees: CommitteesService
    public readonly facperms: FacpermsService
    public readonly fileshare: FileshareService
    public readonly instaddr: InstaddrService
    public readonly mailing: MailingService
    public readonly plctests: PlctestsService
    public readonly prgroups: PrgroupsService

    protected readonly requester: HttpRequester<Auth>
    protected readonly fetchImplementation: typeof globalThis.fetch
    protected readonly timeoutMs?: number

    protected constructor(options: BaseClientOptions, auth: Auth) {
        this.baseUrl = new URL(options.baseUrl)
        this.fetchImplementation = options.fetch ?? globalThis.fetch
        this.timeoutMs = options.timeoutMs
        this.requester = new HttpRequester({
            baseUrl: this.baseUrl,
            auth,
            fetch: this.fetchImplementation,
            timeoutMs: this.timeoutMs,
        })

        this.apiref = new ApiRefService(this.requester)
        this.apisrv = new ApiSrvService(this.requester)
        this.calendar = new CalendarService(this.requester)
        this.terms = new TermsService(this.requester)
        this.fac = new FacService(this.requester)
        this.courses = new CoursesService(this.requester)
        this.crstests = new CrstestsService(this.requester)
        this.examrep = new ExamrepService(this.requester)
        this.examrep2 = new Examrep2Service(this.requester)
        this.exams = new ExamsService(this.requester)
        this.events = new EventsService(this.requester)
        this.events2 = new Events2Service(this.requester)
        this.grades = new GradesService(this.requester)
        this.users = new UsersService(this.requester)
        this.groups = new GroupsService(this.requester)
        this.news = new NewsService(this.requester)
        this.payments = new PaymentsService(this.requester)
        this.phones = new PhonesService(this.requester)
        this.photos = new PhotosService(this.requester)
        this.progs = new ProgsService(this.requester)
        this.registrations = new RegistrationsService(this.requester)
        this.tt = new TtService(this.requester)
        this.theses = new ThesesService(this.requester)
        this.uprefs = new UprefsService(this.requester)
        this.cards = new CardsService(this.requester)
        this.credits = new CreditsService(this.requester)
        this.geo = new GeoService(this.requester)
        this.guide = new GuideService(this.requester)
        this.surveys = new SurveysService(this.requester)
        this.admDocuments = new AdmDocumentsService(this.requester)
        this.csgroups = new CsgroupsService(this.requester)
        this.housing = new HousingService(this.requester)
        this.mailclient = new MailclientService(this.requester)
        this.meetings = new MeetingsService(this.requester)
        this.mobility = new MobilityService(this.requester)
        this.slips = new SlipsService(this.requester)
        this.blobbox = new BlobboxService(this.requester)
        this.committees = new CommitteesService(this.requester)
        this.facperms = new FacpermsService(this.requester)
        this.fileshare = new FileshareService(this.requester)
        this.instaddr = new InstaddrService(this.requester)
        this.mailing = new MailingService(this.requester)
        this.plctests = new PlctestsService(this.requester)
        this.prgroups = new PrgroupsService(this.requester)
    }
}
