import type { UsosId } from "@/types/common"

export interface EmrexDeleteResult {
    matched: string[]
}

export interface EmrexStoredElmo {
    blob_id: string
}

export interface EmrexDocument {
    document_id: UsosId
}
