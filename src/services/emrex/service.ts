import type { RequestExecutor } from "@/core/requester"
import { emrexEndpoints } from "@/services/emrex/endpoints"
import type * as T from "@/services/emrex/types"

export class EmrexService {
    public constructor(private readonly request: RequestExecutor) {}

    /** @beta */
    public async deleteElmo(options: T.EmrexDeleteElmoOptions): Promise<T.EmrexDeleteResult> {
        return await this.request.request(emrexEndpoints.deleteElmo, {
            params: {
                blob_id: options.blobId,
            },
        })
    }

    /** @beta */
    public async getElmo(options: T.EmrexGetElmoOptions): Promise<string> {
        return await this.request.request(emrexEndpoints.getElmo, {
            params: {
                blob_id: options.blobId,
            },
        })
    }

    /** @beta */
    public async putElmo(options: T.EmrexPutElmoOptions): Promise<T.EmrexStoredElmo> {
        return await this.request.request(emrexEndpoints.putElmo, {
            params: {
                elmo: options.elmo,
            },
        })
    }

    /** @beta */
    public async saveAsDocument(options: T.EmrexSaveAsDocumentOptions): Promise<T.EmrexDocument> {
        return await this.request.request(emrexEndpoints.saveAsDocument, {
            params: {
                blob_id: options.blobId,
                signature: options.signature,
                release_date: options.releaseDate,
                description: options.description,
            },
            token: options.accessToken,
        })
    }
}
