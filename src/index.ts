export * from "@/services/apiref/index"
export * from "@/services/apisrv/index"
export * from "@/services/oauth/index"
export * from "@/services/attendance/index"
export * from "@/services/calendar/index"
export * from "@/services/terms/index"
export * from "@/services/fac/index"
export * from "@/services/courses/index"
export * from "@/services/crstests/index"
export * from "@/services/examrep/index"
export * from "@/services/examrep2/index"
export * from "@/services/exams/index"
export * from "@/services/events/index"
export * from "@/services/events2/index"
export * from "@/services/grades/index"
export * from "@/services/users/index"
export * from "@/services/groups/index"
export * from "@/services/news/index"
export * from "@/services/payments/index"
export * from "@/services/phones/index"
export * from "@/services/photos/index"
export * from "@/services/progs/index"
export * from "@/services/registrations/index"
export * from "@/services/tt/index"
export * from "@/services/theses/index"
export * from "@/services/uprefs/index"

export type * from "@/types/common"

export * from "@/client/index"

export {
    USOS_INSTALLATIONS,
    JAGIELLONIAN_UNIVERSITY,
    WARSAW_UNIVERSITY,
    WROCLAW_UNIVERSITY,
} from "@/config/installations"
export type { Installation, InstallationKey, InstallationUrl } from "@/config/installations"

export {
    UsosError,
    UsosApiError,
    UsosAuthenticationError,
    UsosConfigurationError,
    UsosNetworkError,
} from "@/core/errors"
export type { UsosNetworkErrorKind } from "@/core/errors"

export { HttpRequester } from "@/core/requester"
export type { RequestOptions, RequesterOptions, RequestExecutor } from "@/core/requester"

export type {
    Requirement,
    ResponseFormat,
    AuthRequirements,
    EndpointDefinition,
    AnyEndpoint,
    ParamsOf,
    ResultOf,
} from "@/core/endpoint"

export * from "@/services/cards/index"
export * from "@/services/credits/index"
export * from "@/services/geo/index"
export * from "@/services/guide/index"
export * from "@/services/surveys/index"
export * from "@/services/adm_documents/index"
export * from "@/services/csgroups/index"
export * from "@/services/housing/index"
export * from "@/services/mailclient/index"
export * from "@/services/meetings/index"
export * from "@/services/mobility/index"
export * from "@/services/slips/index"
export * from "@/services/apistlog/index"
export * from "@/services/blobbox/index"
export * from "@/services/committees/index"
export * from "@/services/emrex/index"
export * from "@/services/facperms/index"
export * from "@/services/fileshare/index"
export * from "@/services/instaddr/index"
export * from "@/services/internships/index"
export * from "@/services/mailing/index"
export * from "@/services/oauth2/index"
export * from "@/services/pit/index"
export * from "@/services/plctests/index"
export * from "@/services/prgroups/index"
export * from "@/services/statements/index"
