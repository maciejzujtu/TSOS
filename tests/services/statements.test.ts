import assert from "node:assert/strict"
import test from "node:test"

import { StatementsService, statementsEndpoints } from "@/services/statements/index"
import { MockRequestExecutor } from "../helpers/mockRequestExecutor.js"

test("Statements maps every documented endpoint and argument", async () => {
    const request = new MockRequestExecutor()
    const service = new StatementsService(request)
    const token = { token: "access", secret: "access-secret" }

    await service.getAwaitingStatements({ userId: "value-user_id", fields: ["id"] })
    await service.getStatement({ statementId: "STATEMENT", fields: ["id"] })
    await service.getStatementDeclaration({ declarationId: "value-declaration_id", fields: ["id"] })
    await service.getStatementDeclarations({ declarationIds: ["one", "two"], fields: ["id"] })
    await service.getStatements({ statementIds: ["one", "two"], fields: ["id"] })
    await service.getUserStatements({ userId: "value-user_id", fields: ["id"] })
    await service.getUserStatus({ userId: "value-user_id" })

    const calls = request.calls.map((call) => ({
        path: call.path,
        params: Object.fromEntries(
            Object.entries(call.params ?? {}).filter(([, value]) => value !== undefined),
        ),
        ...(call.token === undefined ? {} : { token: call.token }),
    }))
    assert.deepEqual(calls, [
        {
            path: "services/statements/awaiting_statements",
            params: {
                user_id: "value-user_id",
                fields: ["id"],
            },
        },
        {
            path: "services/statements/statement",
            params: {
                statement_id: "STATEMENT",
                fields: ["id"],
            },
        },
        {
            path: "services/statements/statement_declaration",
            params: {
                declaration_id: "value-declaration_id",
                fields: ["id"],
            },
        },
        {
            path: "services/statements/statement_declarations",
            params: {
                declaration_ids: ["one", "two"],
                fields: ["id"],
            },
        },
        {
            path: "services/statements/statements",
            params: {
                statement_ids: ["one", "two"],
                fields: ["id"],
            },
        },
        {
            path: "services/statements/user_statements",
            params: {
                user_id: "value-user_id",
                fields: ["id"],
            },
        },
        {
            path: "services/statements/user_status",
            params: {
                user_id: "value-user_id",
            },
        },
    ])
})

test("Statements preserves reviewed endpoint authentication contracts", () => {
    const contracts = {
        awaitingStatements: {
            path: "services/statements/awaiting_statements",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        statement: {
            path: "services/statements/statement",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        statementDeclaration: {
            path: "services/statements/statement_declaration",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        statementDeclarations: {
            path: "services/statements/statement_declarations",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        statements: {
            path: "services/statements/statements",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        userStatements: {
            path: "services/statements/user_statements",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
        userStatus: {
            path: "services/statements/user_status",
            auth: {
                consumer: "required",
                token: "ignored",
                sslRequired: true,
                administrativeOnly: true,
            },
        },
    }
    for (const [name, expected] of Object.entries(contracts)) {
        const endpoint = statementsEndpoints[name as keyof typeof statementsEndpoints]
        assert.equal(endpoint.path, expected.path)
        assert.deepEqual(endpoint.auth, expected.auth)
    }
})
