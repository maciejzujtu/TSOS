import type { RequestExecutor } from "@/core/requester"
import { statementsEndpoints } from "@/services/statements/endpoints"
import type * as T from "@/services/statements/types"

export class StatementsService {
    public constructor(private readonly request: RequestExecutor) {}

    public async getAwaitingStatements(
        options: T.StatementsAwaitingStatementsOptions,
    ): Promise<T.StatementDeclaration[]> {
        return await this.request.request(statementsEndpoints.awaitingStatements, {
            params: {
                user_id: options.userId,
                fields: options.fields,
            },
        })
    }

    public async getStatement(
        options: T.StatementsStatementOptions = {},
    ): Promise<T.StatementRecord> {
        const hasId = options.statementId !== undefined
        const hasCode = options.statementCode !== undefined
        const hasVersion = options.version !== undefined
        if (hasId ? hasCode || hasVersion : !hasCode || !hasVersion) {
            throw new TypeError("statement requires an ID or a code and version, exclusively")
        }
        return await this.request.request(statementsEndpoints.statement, {
            params: {
                statement_id: options.statementId,
                statement_code: options.statementCode,
                version: options.version,
                fields: options.fields,
            },
        })
    }

    public async getStatementDeclaration(
        options: T.StatementsStatementDeclarationOptions,
    ): Promise<T.StatementDeclaration> {
        return await this.request.request(statementsEndpoints.statementDeclaration, {
            params: {
                declaration_id: options.declarationId,
                fields: options.fields,
            },
        })
    }

    public async getStatementDeclarations(
        options: T.StatementsStatementDeclarationsOptions,
    ): Promise<Record<string, T.StatementDeclaration | null>> {
        if (options.declarationIds.length === 0) {
            throw new TypeError("getStatementDeclarations requires a nonempty declarationIds list")
        }
        return await this.request.request(statementsEndpoints.statementDeclarations, {
            params: {
                declaration_ids: options.declarationIds,
                fields: options.fields,
            },
        })
    }

    public async getStatements(
        options: T.StatementsStatementsOptions,
    ): Promise<Record<string, T.StatementRecord | null>> {
        if (options.statementIds.length === 0) {
            throw new TypeError("getStatements requires a nonempty statementIds list")
        }
        return await this.request.request(statementsEndpoints.statements, {
            params: {
                statement_ids: options.statementIds,
                fields: options.fields,
            },
        })
    }

    public async getUserStatements(
        options: T.StatementsUserStatementsOptions,
    ): Promise<T.StatementDeclaration[]> {
        return await this.request.request(statementsEndpoints.userStatements, {
            params: {
                user_id: options.userId,
                fields: options.fields,
            },
        })
    }

    public async getUserStatus(
        options: T.StatementsUserStatusOptions,
    ): Promise<T.StatementUserStatus> {
        return await this.request.request(statementsEndpoints.userStatus, {
            params: {
                user_id: options.userId,
            },
        })
    }
}
