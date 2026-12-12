import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/internships/types"

export interface InternshipsEndpoints {
    createCompany: EndpointDefinition<
        T.InternshipsCreateCompanyParams,
        T.InternshipsCreateCompanyResult
    >
    updateCompany: EndpointDefinition<
        T.InternshipsUpdateCompanyParams,
        T.InternshipsUpdateCompanyResult
    >
}

export const internshipsEndpoints: InternshipsEndpoints = {
    createCompany: {
        path: "services/internships/create_company",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: true,
        },
    },
    updateCompany: {
        path: "services/internships/update_company",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: true,
        },
    },
}
