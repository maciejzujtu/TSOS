import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"

export interface AlgorithmTestError {
    error: string
    reason: string
    message: string
    position?: number
    line?: number
    col?: number
    details?: string
    value?: unknown
    min?: number
    max?: number
    symbol?: string
    grade_type?: unknown
}

export type AlgorithmTestResult =
    | { result: number | string | boolean | null; error?: never }
    | { error: AlgorithmTestError; result?: never }

export interface CrstestsTestAlgorithmParams {
    node_id: UsosId
    algorithm: string
    variables?: string
    parameters?: string
}

export interface CrstestsTestAlgorithmOptions {
    nodeId: UsosId
    algorithm: string
    variables?: string
    parameters?: string
    accessToken?: AccessTokenCredentials
}

export type CrstestsTestAlgorithmResult = AlgorithmTestResult
