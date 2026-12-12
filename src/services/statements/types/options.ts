import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"
import type { StatementDeclaration, StatementRecord } from "@/services/statements/types/models"

export type StatementDeclarationFields =
    keyof StatementDeclaration | `statement[${string}]` | `students_programme[${string}]`

export type StatementRecordFields = keyof StatementRecord | `faculty[${string}]`

export interface StatementsAwaitingStatementsParams {
    user_id: UsosId
    fields?: readonly StatementDeclarationFields[]
}

export interface StatementsAwaitingStatementsOptions {
    userId: UsosId
    fields?: readonly StatementDeclarationFields[]
}

export interface StatementsStatementParams {
    statement_id?: UsosId
    statement_code?: string
    version?: UsosId
    fields?: readonly StatementRecordFields[]
}

export interface StatementsStatementOptions {
    statementId?: UsosId
    statementCode?: string
    version?: UsosId
    fields?: readonly StatementRecordFields[]
}

export interface StatementsStatementDeclarationParams {
    declaration_id: UsosId
    fields?: readonly StatementDeclarationFields[]
}

export interface StatementsStatementDeclarationOptions {
    declarationId: UsosId
    fields?: readonly StatementDeclarationFields[]
}

export interface StatementsStatementDeclarationsParams {
    declaration_ids: readonly UsosId[]
    fields?: readonly StatementDeclarationFields[]
}

export interface StatementsStatementDeclarationsOptions {
    declarationIds: readonly UsosId[]
    fields?: readonly StatementDeclarationFields[]
}

export interface StatementsStatementsParams {
    statement_ids: readonly UsosId[]
    fields?: readonly StatementRecordFields[]
}

export interface StatementsStatementsOptions {
    statementIds: readonly UsosId[]
    fields?: readonly StatementRecordFields[]
}

export interface StatementsUserStatementsParams {
    user_id: UsosId
    fields?: readonly StatementDeclarationFields[]
}

export interface StatementsUserStatementsOptions {
    userId: UsosId
    fields?: readonly StatementDeclarationFields[]
}

export interface StatementsUserStatusParams {
    user_id: UsosId
}

export interface StatementsUserStatusOptions {
    userId: UsosId
}
