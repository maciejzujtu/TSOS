import type { SuccessResponse } from "@/types/common"
import type { RequestExecutor } from "@/core/requester"
import { fileshareEndpoints } from "@/services/fileshare/endpoints"
import type * as T from "@/services/fileshare/types"

export class FileshareService {
    public constructor(private readonly request: RequestExecutor) {}

    public async createLink(options: T.FileshareCreateLinkOptions): Promise<T.FileshareLink> {
        if (options.filename.startsWith(".") || Array.from(options.filename).length > 255) {
            throw new TypeError("filename must not begin with a dot or exceed 255 characters")
        }
        return await this.request.request(fileshareEndpoints.createLink, {
            params: {
                blob_id: options.blobId,
                filename: options.filename,
                content_type: options.contentType,
                prefer_save: options.preferSave,
            },
        })
    }

    public async parseLink(options: T.FileshareParseLinkOptions): Promise<T.FileshareParsedLink> {
        return await this.request.request(fileshareEndpoints.parseLink, {
            params: {
                link: options.link,
            },
        })
    }

    public async setNotFoundUrl(options: T.FileshareSet404Options): Promise<SuccessResponse> {
        return await this.request.request(fileshareEndpoints.set404, {
            params: {
                url: options.url,
            },
        })
    }
}
