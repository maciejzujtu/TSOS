import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/credits/types"

export interface CreditsEndpoints {
    studentProgramme: EndpointDefinition<
        T.CreditsStudentProgrammeParams,
        T.CreditsStudentProgrammeResult
    >
    usedSum: EndpointDefinition<T.CreditsUsedSumParams, T.CreditsUsedSumResult>
}

export const creditsEndpoints: CreditsEndpoints = {
    studentProgramme: {
        path: "services/credits/student_programme",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    usedSum: {
        path: "services/credits/used_sum",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["studies"],
        },
    },
}
