import type { AccessTokenCredentials } from "@/core/auth"
import type { LangDict, SuccessResponse, UsosId } from "@/types/common"

import type { User } from "@/services/users/types"

export interface Card {
    user?: User
    id?: UsosId
    contact_chip_uid?: string | null
    contactless_chip_uid?: string | null
    barcode_number?: string | null
    type?: "student" | "phd" | "staff" | "graduate" | "academic_teacher"
    expiration_date?: string | null
    date_of_issue?: string | null
    student_number?: string | null
}

export interface MobileCardOrder {
    id?: UsosId
    order_date?: string
    status?: "pending" | "in_progress" | "ready_to_receive" | "error" | "received" | "revoked"
    token?: string | null
    distribution_pass?: string | null
    student_number?: string | null
    expiration_date?: string | null
}

export interface MobileCardOrder2 extends Omit<MobileCardOrder, "status"> {
    status?: MobileCardOrder["status"] | "revoked_by_me"
}

export interface MobileCard {
    why_cannot_order?: LangDict | null
    why_cannot_revoke?: LangDict | null
    orders?: MobileCardOrder[]
}

export interface MobileCard2 extends Omit<MobileCard, "orders"> {
    expected_expiration_date?: string | null
    latest_order?: MobileCardOrder2 | null
    orders?: MobileCardOrder2[]
}

export interface StudentCardData {
    certificate?: string | null
    system_key?: string | null
    card_key?: string | null
    structure?: string | null
    expiration_date?: string | null
    date_of_write?: string | null
    student_number?: string | null
    can_be_written?: boolean
    card?: Card
}

export type CardFields = keyof Card | `user[${string}]`
export type MobileCardFields = keyof MobileCard | `orders[${string}]`
export type MobileCard2Fields = keyof MobileCard2 | `orders[${string}]` | `latest_order[${string}]`
export type MobileCardOrderFields = keyof MobileCardOrder
export type MobileCardOrder2Fields = keyof MobileCardOrder2
export type StudentCardDataFields = keyof StudentCardData | `card[${string}]`

export interface CardsCardParams {
    contact_chip_uid?: string
    contactless_chip_uid?: string
    fields?: readonly CardFields[]
    barcode_number?: string
}

export interface CardsCardOptions {
    contactChipUid?: string
    contactlessChipUid?: string
    fields?: readonly CardFields[]
    barcodeNumber?: string
}

export type CardsCardResult = Card

export interface CardsCheckOrdersStatusParams {}

export interface CardsCheckOrdersStatusOptions {}

export type CardsCheckOrdersStatusResult = Record<string, never>

export interface CardsMakeMcardOrderParams {}

export interface CardsMakeMcardOrderOptions {
    accessToken?: AccessTokenCredentials
}

export type CardsMakeMcardOrderResult = SuccessResponse

export interface CardsMarkStudentCardProlongedParams {
    date_prolonged: string
    id?: UsosId
    contact_chip_uid?: string
    contactless_chip_uid?: string
    barcode_number?: string
}

export interface CardsMarkStudentCardProlongedOptions {
    dateProlonged: string
    id?: UsosId
    contactChipUid?: string
    contactlessChipUid?: string
    barcodeNumber?: string
}

export type CardsMarkStudentCardProlongedResult = Record<string, never>

export interface CardsMcardParams {
    fields?: readonly MobileCardFields[]
}

export interface CardsMcardOptions {
    fields?: readonly MobileCardFields[]
    accessToken?: AccessTokenCredentials
}

export type CardsMcardResult = MobileCard

export interface CardsMcard2Params {
    fields?: readonly MobileCard2Fields[]
}

export interface CardsMcard2Options {
    fields?: readonly MobileCard2Fields[]
    accessToken?: AccessTokenCredentials
}

export type CardsMcard2Result = MobileCard2

export interface CardsMcardOrderParams {
    order_id: UsosId
    fields?: readonly MobileCardOrderFields[]
}

export interface CardsMcardOrderOptions {
    orderId: UsosId
    fields?: readonly MobileCardOrderFields[]
    accessToken?: AccessTokenCredentials
}

export type CardsMcardOrderResult = MobileCardOrder

export interface CardsMcardOrder2Params {
    order_id: UsosId
    fields?: readonly MobileCardOrder2Fields[]
}

export interface CardsMcardOrder2Options {
    orderId: UsosId
    fields?: readonly MobileCardOrder2Fields[]
    accessToken?: AccessTokenCredentials
}

export type CardsMcardOrder2Result = MobileCardOrder2

export interface CardsRevokeMcardParams {
    order_id: UsosId
}

export interface CardsRevokeMcardOptions {
    orderId: UsosId
    accessToken?: AccessTokenCredentials
}

export type CardsRevokeMcardResult = SuccessResponse

export interface CardsStudentCardDataParams {
    fields?: readonly StudentCardDataFields[]
    id?: UsosId
    contact_chip_uid?: string
    contactless_chip_uid?: string
    barcode_number?: string
}

export interface CardsStudentCardDataOptions {
    fields?: readonly StudentCardDataFields[]
    id?: UsosId
    contactChipUid?: string
    contactlessChipUid?: string
    barcodeNumber?: string
}

export type CardsStudentCardDataResult = StudentCardData

export interface CardsUserParams {}

export interface CardsUserOptions {
    accessToken?: AccessTokenCredentials
}

export type CardsUserResult = Card[]

export interface CardsUserCardsParams {
    fields?: readonly StudentCardDataFields[]
}

export interface CardsUserCardsOptions {
    fields?: readonly StudentCardDataFields[]
    accessToken?: AccessTokenCredentials
}

/** The reference does not specify the outer container returned by user_cards. */
export type CardsUserCardsResult = unknown
