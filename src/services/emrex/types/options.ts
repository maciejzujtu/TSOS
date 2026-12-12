import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"

export interface EmrexDeleteElmoParams {
    blob_id: UsosId
}

export interface EmrexDeleteElmoOptions {
    blobId: UsosId
}

export interface EmrexGetElmoParams {
    blob_id: UsosId
}

export interface EmrexGetElmoOptions {
    blobId: UsosId
}

export interface EmrexPutElmoParams {
    elmo: string
}

export interface EmrexPutElmoOptions {
    elmo: string
}

export interface EmrexSaveAsDocumentParams {
    blob_id: UsosId
    signature: string
    release_date: string
    description: string
}

export interface EmrexSaveAsDocumentOptions {
    blobId: UsosId
    signature: string
    releaseDate: string
    description: string
    accessToken?: AccessTokenCredentials
}
