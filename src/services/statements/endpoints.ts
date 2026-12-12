import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/statements/types"

export interface StatementsEndpoints {
    awaitingStatements: EndpointDefinition<
        T.StatementsAwaitingStatementsParams,
        T.StatementDeclaration[]
    >
    statement: EndpointDefinition<T.StatementsStatementParams, T.StatementRecord>
    statementDeclaration: EndpointDefinition<
        T.StatementsStatementDeclarationParams,
        T.StatementDeclaration
    >
    statementDeclarations: EndpointDefinition<
        T.StatementsStatementDeclarationsParams,
        Record<string, T.StatementDeclaration | null>
    >
    statements: EndpointDefinition<
        T.StatementsStatementsParams,
        Record<string, T.StatementRecord | null>
    >
    userStatements: EndpointDefinition<T.StatementsUserStatementsParams, T.StatementDeclaration[]>
    userStatus: EndpointDefinition<T.StatementsUserStatusParams, T.StatementUserStatus>
}

export const statementsEndpoints: StatementsEndpoints = {
    awaitingStatements: {
        path: "services/statements/awaiting_statements",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    statement: {
        path: "services/statements/statement",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    statementDeclaration: {
        path: "services/statements/statement_declaration",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    statementDeclarations: {
        path: "services/statements/statement_declarations",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    statements: {
        path: "services/statements/statements",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    userStatements: {
        path: "services/statements/user_statements",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
    userStatus: {
        path: "services/statements/user_status",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            sslRequired: true,
            administrativeOnly: true,
        },
    },
}
