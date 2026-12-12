import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"
import type * as M from "@/services/fileshare/types/models"

export interface FileshareCreateLinkOptions {
    blobId: string
    filename: string
    contentType?: string
    preferSave?: boolean
}

export interface FileshareCreateLinkParams {
    blob_id: string
    filename: string
    content_type?: string
    prefer_save?: boolean
}

export interface FileshareParseLinkOptions {
    link: string
}

export interface FileshareParseLinkParams {
    link: string
}

export interface FileshareSet404Options {
    url: string
}

export interface FileshareSet404Params {
    url: string
}
