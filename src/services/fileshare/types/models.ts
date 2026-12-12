import type { UsosId } from "@/types/common"

export interface FileshareLink {
    link: string
}

export interface FileshareParsedLink {
    consumer_key: string
    user_id: UsosId | null
    blob_id: string
    filename: string
    prefer_save: boolean
    content_type: string | null
    date_blob_created: string
}
