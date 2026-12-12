import type { RequestExecutor } from "@/core/requester"
import { apistlogEndpoints } from "@/services/apistlog/endpoints"
import type * as T from "@/services/apistlog/types"

export class ApistlogService {
    public constructor(private readonly request: RequestExecutor) {}

    /** @beta */
    public async getRaw(options: T.ApistlogRawOptions = {}): Promise<T.ApistlogRawResult> {
        return await this.request.request(apistlogEndpoints.raw, {
            params: {
                period_length: options.periodLength,
                period_start: options.periodStart,
                method_filter: options.methodFilter,
                fields: options.fields,
                subperiod: options.subperiod,
                order_by: options.orderBy,
                limit: options.limit,
            },
        })
    }

    /** @beta */
    public async getFormatted(
        options: T.ApistlogFormattedOptions = {},
    ): Promise<T.ApistlogFormattedResult> {
        return await this.request.request(apistlogEndpoints.formatted, {
            params: {
                period_length: options.periodLength,
                period_start: options.periodStart,
                method_filter: options.methodFilter,
                fields: options.fields,
                subperiod: options.subperiod,
                order_by: options.orderBy,
                limit: options.limit,
            },
        })
    }
}
