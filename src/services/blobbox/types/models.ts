import type { UsosId } from "@/types/common"

export type BlobboxReadAccess = "public" | "consumer"
export type BlobboxAge = number | "none"

export interface BlobboxBlob {
    size?: number
    user_id?: UsosId | null
    read_access?: BlobboxReadAccess
    date_created?: string
    date_last_read?: string | null
    times_read?: number
    expires_after?: string | null
    expires_before?: string | null
}

export interface BlobboxStorageUsage {
    all_count?: number
    hard_count?: number
    soft_count?: number
    all_vsize?: number
    hard_vsize?: number
    soft_vsize?: number
    all_blob_ids?: string[]
    hard_blob_ids?: string[]
    soft_blob_ids?: string[]
}

export interface BlobboxDeletedBlobs {
    matched: string[]
}
export interface BlobboxInspection {
    content_type: string
}
export interface BlobboxCreatedBlob {
    blob_id: string
}
export type BlobboxBlobField = keyof BlobboxBlob
export type BlobboxStorageUsageField = keyof BlobboxStorageUsage
