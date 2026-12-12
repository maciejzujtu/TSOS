import type { AccessTokenCredentials } from "@/core/auth"

export interface ApiCallStatistics {
    period?: string
    module_name?: string
    method_name?: string
    all_calls?: number
    all_runtime?: number
    all_avg_runtime?: number
    outside_calls?: number
    outside_runtime?: number
    outside_avg_runtime?: number
}

export type ApiCallStatisticsFields = keyof ApiCallStatistics
export type ApiCallStatisticsOrder = ApiCallStatisticsFields | `-${ApiCallStatisticsFields}`
export type ApiCallStatisticsPeriod =
    "auto" | "total" | "year" | "month" | "day" | "hour" | "minute"

export interface ApistlogRawParams {
    period_length?: string
    period_start?: string
    method_filter?: string
    fields?: readonly ApiCallStatisticsFields[]
    subperiod?: ApiCallStatisticsPeriod
    order_by?: readonly ApiCallStatisticsOrder[]
    limit?: number
}

export interface ApistlogRawOptions {
    periodLength?: string
    periodStart?: string
    methodFilter?: string
    fields?: readonly ApiCallStatisticsFields[]
    subperiod?: ApiCallStatisticsPeriod
    orderBy?: readonly ApiCallStatisticsOrder[]
    limit?: number
}

export type ApistlogRawResult = ApiCallStatistics

export interface ApistlogFormattedParams {
    period_length?: string
    period_start?: string
    method_filter?: string
    fields?: readonly ApiCallStatisticsFields[]
    subperiod?: ApiCallStatisticsPeriod
    order_by?: readonly ApiCallStatisticsOrder[]
    limit?: number
}

export interface ApistlogFormattedOptions {
    periodLength?: string
    periodStart?: string
    methodFilter?: string
    fields?: readonly ApiCallStatisticsFields[]
    subperiod?: ApiCallStatisticsPeriod
    orderBy?: readonly ApiCallStatisticsOrder[]
    limit?: number
}

export type ApistlogFormattedResult = string
