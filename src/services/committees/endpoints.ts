import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/committees/types"

export interface CommitteesEndpoints {
    committee: EndpointDefinition<T.CommitteesCommitteeParams, T.CommitteesCommitteeResult>
    committeesIndex: EndpointDefinition<
        T.CommitteesCommitteesIndexParams,
        T.CommitteesCommitteesIndexResult
    >
    function: EndpointDefinition<T.CommitteesFunctionParams, T.CommitteesFunctionResult>
    member: EndpointDefinition<T.CommitteesMemberParams, T.CommitteesMemberResult>
}

export const committeesEndpoints: CommitteesEndpoints = {
    committee: {
        path: "services/committees/committee",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "optional",
            sslRequired: false,
        },
    },
    committeesIndex: {
        path: "services/committees/committees_index",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "optional",
            sslRequired: false,
        },
    },
    function: {
        path: "services/committees/function",
        method: "GET",
        response: "json",
        auth: {
            consumer: "optional",
            token: "optional",
            sslRequired: false,
        },
    },
    member: {
        path: "services/committees/member",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: true,
        },
    },
}
