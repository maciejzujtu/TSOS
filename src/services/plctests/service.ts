import type { RequestExecutor } from "@/core/requester"
import { plctestsEndpoints } from "@/services/plctests/endpoints"
import type * as T from "@/services/plctests/types"

export class PlctestsService {
    public constructor(private readonly request: RequestExecutor) {}

    /** @beta */
    public async getTest(options: T.PlctestsTestOptions): Promise<T.PlctestsTestResult> {
        return await this.request.request(plctestsEndpoints.test, {
            params: {
                id: options.id,
                fields: options.fields,
            },
        })
    }

    /** @beta */
    public async getTestResult(
        options: T.PlctestsTestResultOptions,
    ): Promise<T.PlctestsTestResultResult> {
        return await this.request.request(plctestsEndpoints.testResult, {
            params: {
                test_id: options.testId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getTestsIndex(
        options: T.PlctestsTestsIndexOptions = {},
    ): Promise<T.PlctestsTestsIndexResult> {
        return await this.request.request(plctestsEndpoints.testsIndex)
    }

    /** @beta */
    public async updateResult(
        options: T.PlctestsUpdateResultOptions,
    ): Promise<T.PlctestsUpdateResultResult> {
        return await this.request.request(plctestsEndpoints.updateResult, {
            params: {
                test_id: options.testId,
                user_id: options.userId,
                new_value: options.newValue,
                old_value: options.oldValue === null ? "null" : options.oldValue,
            },
        })
    }

    /** @beta */
    public async updateResults(
        options: T.PlctestsUpdateResultsOptions,
    ): Promise<T.PlctestsUpdateResultsResult> {
        const newKeys = Object.keys(options.newValues).sort()
        const oldKeys = Object.keys(options.oldValues).sort()
        if (
            newKeys.length !== oldKeys.length ||
            newKeys.some((key, index) => key !== oldKeys[index])
        ) {
            throw new TypeError("newValues and oldValues must contain the same user IDs")
        }
        return await this.request.request(plctestsEndpoints.updateResults, {
            params: {
                test_id: options.testId,
                new_values: options.newValues,
                old_values: options.oldValues,
            },
        })
    }

    /** @beta */
    public async getUser(options: T.PlctestsUserOptions = {}): Promise<T.PlctestsUserResult> {
        return await this.request.request(plctestsEndpoints.user, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }
}
