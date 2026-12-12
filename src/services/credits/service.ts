import type { RequestExecutor } from "@/core/requester"
import { creditsEndpoints } from "@/services/credits/endpoints"
import type * as T from "@/services/credits/types"

export class CreditsService {
    public constructor(private readonly request: RequestExecutor) {}

    public async getStudentProgramme(
        options: T.CreditsStudentProgrammeOptions,
    ): Promise<T.CreditsStudentProgrammeResult> {
        return await this.request.request(creditsEndpoints.studentProgramme, {
            params: {
                students_programme_id: options.studentsProgrammeId,
            },
        })
    }

    public async getUsedSum(
        options: T.CreditsUsedSumOptions = {},
    ): Promise<T.CreditsUsedSumResult> {
        if (options.studentsProgrammeId !== undefined && options.programmeId !== undefined) {
            throw new TypeError("studentsProgrammeId and programmeId are mutually exclusive")
        }
        return await this.request.request(creditsEndpoints.usedSum, {
            params: {
                students_programme_id: options.studentsProgrammeId,
                programme_id: options.programmeId,
            },
            token: options.accessToken,
        })
    }
}
