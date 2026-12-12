import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"
import type * as M from "@/services/blobbox/types/models"

export interface BlobboxBlobOptions {
    blobId: string
    fields?: readonly M.BlobboxBlobField[]
}

export interface BlobboxBlobParams {
    blob_id: string
    fields?: readonly M.BlobboxBlobField[]
}

export interface BlobboxBlobsOptions {
    blobIds: readonly string[]
    fields: readonly M.BlobboxBlobField[]
}

export interface BlobboxBlobsParams {
    blob_ids: readonly string[]
    fields: readonly M.BlobboxBlobField[]
}

export interface BlobboxChmodOptions {
    blobId: string
    readAccess?: M.BlobboxReadAccess | "skip"
    minAge?: M.BlobboxAge | "skip"
    maxAge?: M.BlobboxAge | "skip"
}

export interface BlobboxChmodParams {
    blob_id: string
    read_access?: M.BlobboxReadAccess | "skip"
    min_age?: M.BlobboxAge | "skip"
    max_age?: M.BlobboxAge | "skip"
}

export interface BlobboxConsumerOptions {
    fields?: readonly M.BlobboxStorageUsageField[]
}

export interface BlobboxConsumerParams {
    fields?: readonly M.BlobboxStorageUsageField[]
}

export interface BlobboxDeleteOptions {
    blobIds: readonly string[]
}

export interface BlobboxDeleteParams {
    blob_ids: readonly string[]
}

export interface BlobboxGetOptions {
    blobId: string
}

export interface BlobboxGetParams {
    blob_id: string
}

export interface BlobboxInspectBlobOptions {
    blobId: string
}

export interface BlobboxInspectBlobParams {
    blob_id: string
}

export interface BlobboxPutOptions {
    data: Blob
    readAccess?: M.BlobboxReadAccess
    minAge?: M.BlobboxAge
    maxAge?: M.BlobboxAge
    filename?: string
    accessToken?: AccessTokenCredentials
}

export interface BlobboxPutParams {
    read_access?: M.BlobboxReadAccess
    min_age?: M.BlobboxAge
    max_age?: M.BlobboxAge
}

export interface BlobboxPutBase64Options {
    data: string
    readAccess?: M.BlobboxReadAccess
    minAge?: M.BlobboxAge
    maxAge?: M.BlobboxAge
    accessToken?: AccessTokenCredentials
}

export interface BlobboxPutBase64Params {
    data: string
    read_access?: M.BlobboxReadAccess
    min_age?: M.BlobboxAge
    max_age?: M.BlobboxAge
}

export interface BlobboxPutSha1Options {
    sha1: string
    datasize: number
    readAccess?: M.BlobboxReadAccess
    minAge?: M.BlobboxAge
    maxAge?: M.BlobboxAge
    accessToken?: AccessTokenCredentials
}

export interface BlobboxPutSha1Params {
    sha1: string
    datasize: number
    read_access?: M.BlobboxReadAccess
    min_age?: M.BlobboxAge
    max_age?: M.BlobboxAge
}

export interface BlobboxPutTextOptions {
    data: string
    readAccess?: M.BlobboxReadAccess
    minAge?: M.BlobboxAge
    maxAge?: M.BlobboxAge
    accessToken?: AccessTokenCredentials
}

export interface BlobboxPutTextParams {
    data: string
    read_access?: M.BlobboxReadAccess
    min_age?: M.BlobboxAge
    max_age?: M.BlobboxAge
}

export interface BlobboxPutUnsignedOptions {
    data: Blob
    filename?: string
}

export type BlobboxPutUnsignedParams = Record<string, never>

export interface BlobboxUserOptions {
    userId: UsosId
    fields?: readonly M.BlobboxStorageUsageField[]
}

export interface BlobboxUserParams {
    user_id: UsosId
    fields?: readonly M.BlobboxStorageUsageField[]
}

export interface BlobboxUsersOptions {
    userIds: readonly UsosId[]
    fields?: readonly M.BlobboxStorageUsageField[]
}

export interface BlobboxUsersParams {
    user_ids: readonly UsosId[]
    fields?: readonly M.BlobboxStorageUsageField[]
}

export interface BlobboxUsersAllOptions {
    fields?: readonly M.BlobboxStorageUsageField[]
}

export interface BlobboxUsersAllParams {
    fields?: readonly M.BlobboxStorageUsageField[]
}
