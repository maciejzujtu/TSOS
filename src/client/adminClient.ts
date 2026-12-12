import { ApistlogService } from "@/services/apistlog/service"
import { EmrexService } from "@/services/emrex/service"
import { InternshipsService } from "@/services/internships/service"
import { OAuth2Service } from "@/services/oauth2/service"
import { PitService } from "@/services/pit/service"
import { StatementsService } from "@/services/statements/service"
import type { AdminAuth } from "@/core/auth"
import { OAuthService } from "@/services/oauth/service"

import { BaseClient } from "@/client/baseClient"
import type { AdminClientOptions } from "@/client/types"

export class AdminClient extends BaseClient<AdminAuth> {
    public readonly oauth: OAuthService

    public readonly apistlog: ApistlogService
    public readonly emrex: EmrexService
    public readonly internships: InternshipsService
    public readonly oauth2: OAuth2Service
    public readonly pit: PitService
    public readonly statements: StatementsService

    public constructor(options: AdminClientOptions) {
        super(options, {
            kind: "admin",
            consumer: options.consumer,
        })

        this.oauth = new OAuthService(this.requester)
        this.apistlog = new ApistlogService(this.requester)
        this.emrex = new EmrexService(this.requester)
        this.internships = new InternshipsService(this.requester)
        this.oauth2 = new OAuth2Service(this.requester)
        this.pit = new PitService(this.requester)
        this.statements = new StatementsService(this.requester)
    }
}
