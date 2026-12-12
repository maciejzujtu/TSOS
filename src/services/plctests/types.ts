import type { AccessTokenCredentials } from "@/core/auth"
import type { LangDict, UsosId } from "@/types/common"

export interface PlacementTest {
    id?: UsosId
    name?: LangDict
}

export interface PlacementTestResult {
    user_id?: UsosId
    test?: PlacementTest
    value?: number
}

export type PlacementTestFields = keyof PlacementTest
export type PlacementTestResultFields = keyof PlacementTestResult | `test[${string}]`

export interface PlctestsTestParams {
    id: UsosId
    fields?: readonly PlacementTestFields[]
}

export interface PlctestsTestOptions {
    id: UsosId
    fields?: readonly PlacementTestFields[]
}

export type PlctestsTestResult = PlacementTest

export interface PlctestsTestResultParams {
    test_id: UsosId
    fields?: readonly PlacementTestResultFields[]
}

export interface PlctestsTestResultOptions {
    testId: UsosId
    fields?: readonly PlacementTestResultFields[]
    accessToken?: AccessTokenCredentials
}

export type PlctestsTestResultResult = PlacementTestResult

export interface PlctestsTestsIndexParams {}

export interface PlctestsTestsIndexOptions {}

export type PlctestsTestsIndexResult = UsosId[]

export interface PlctestsUpdateResultParams {
    test_id: UsosId
    user_id: UsosId
    new_value: number
    old_value?: number | "null"
}

export interface PlctestsUpdateResultOptions {
    testId: UsosId
    userId: UsosId
    newValue: number
    oldValue?: number | null
}

export type PlctestsUpdateResultResult = Record<string, never>

export interface PlctestsUpdateResultsParams {
    test_id: UsosId
    new_values: Readonly<Record<string, number>>
    old_values: Readonly<Record<string, number | null>>
}

export interface PlctestsUpdateResultsOptions {
    testId: UsosId
    newValues: Readonly<Record<string, number>>
    oldValues: Readonly<Record<string, number | null>>
}

export type PlctestsUpdateResultsResult = Record<string, never>

export interface PlctestsUserParams {
    fields?: readonly PlacementTestResultFields[]
}

export interface PlctestsUserOptions {
    fields?: readonly PlacementTestResultFields[]
    accessToken?: AccessTokenCredentials
}

export type PlctestsUserResult = Record<string, PlacementTestResult>
