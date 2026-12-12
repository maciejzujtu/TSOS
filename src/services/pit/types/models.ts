import type { User } from "@/services/users/types"
import type { UsosId } from "@/types/common"

export interface PitDeclaration {
    id?: UsosId
    type_code?: string
    user?: User
    year?: number
    status?:
        | "in_preparation"
        | "in_preparation_confirmation_required"
        | "ready"
        | "in_delivery"
        | "sent"
        | "corrected"
    document_id?: UsosId
    delivery_confirmation_date?: string | null
}

export interface PitUser {
    pits?: PitDeclaration[]
}
