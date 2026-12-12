import type { RequestExecutor } from "@/core/requester"
import { pitEndpoints } from "@/services/pit/endpoints"
import type * as T from "@/services/pit/types"

export class PitService {
    public constructor(private readonly request: RequestExecutor) {}

    /** @beta */
    public async fetchPdf(options: T.PitFetchPdfOptions): Promise<ArrayBuffer> {
        return await this.request.request(pitEndpoints.fetchPdf, {
            params: {
                id: options.id,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getPit(options: T.PitPitOptions): Promise<T.PitDeclaration> {
        if (options.fields.length === 0) {
            throw new TypeError("getPit requires a nonempty fields list")
        }
        return await this.request.request(pitEndpoints.pit, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getUser(options: T.PitUserOptions): Promise<T.PitUser> {
        if (options.fields.length === 0) {
            throw new TypeError("getUser requires a nonempty fields list")
        }
        return await this.request.request(pitEndpoints.user, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }
}
