import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/plctests/types"

export interface PlctestsEndpoints {
    test: EndpointDefinition<T.PlctestsTestParams, T.PlctestsTestResult>
    testResult: EndpointDefinition<T.PlctestsTestResultParams, T.PlctestsTestResultResult>
    testsIndex: EndpointDefinition<T.PlctestsTestsIndexParams, T.PlctestsTestsIndexResult>
    updateResult: EndpointDefinition<T.PlctestsUpdateResultParams, T.PlctestsUpdateResultResult>
    updateResults: EndpointDefinition<T.PlctestsUpdateResultsParams, T.PlctestsUpdateResultsResult>
    user: EndpointDefinition<T.PlctestsUserParams, T.PlctestsUserResult>
}

export const plctestsEndpoints: PlctestsEndpoints = {
    test: {
        path: "services/plctests/test",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    testResult: {
        path: "services/plctests/test_result",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["placement_tests"],
        },
    },
    testsIndex: {
        path: "services/plctests/tests_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "ignored",
            token: "ignored",
            sslRequired: false,
        },
    },
    updateResult: {
        path: "services/plctests/update_result",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    updateResults: {
        path: "services/plctests/update_results",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    user: {
        path: "services/plctests/user",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["placement_tests"],
        },
    },
}
