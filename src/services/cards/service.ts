import type { RequestExecutor } from "@/core/requester"
import { cardsEndpoints } from "@/services/cards/endpoints"
import type * as T from "@/services/cards/types"

export class CardsService {
    public constructor(private readonly request: RequestExecutor) {}

    public async getCard(options: T.CardsCardOptions = {}): Promise<T.CardsCardResult> {
        const selectors = [
            options.contactChipUid,
            options.contactlessChipUid,
            options.barcodeNumber,
        ]
        if (selectors.filter((value) => value !== undefined).length !== 1) {
            throw new TypeError("card requires exactly one card selector")
        }
        return await this.request.request(cardsEndpoints.card, {
            params: {
                contact_chip_uid: options.contactChipUid,
                contactless_chip_uid: options.contactlessChipUid,
                fields: options.fields,
                barcode_number: options.barcodeNumber,
            },
        })
    }

    public async checkOrdersStatus(
        options: T.CardsCheckOrdersStatusOptions = {},
    ): Promise<T.CardsCheckOrdersStatusResult> {
        return await this.request.request(cardsEndpoints.checkOrdersStatus)
    }

    public async makeMcardOrder(
        options: T.CardsMakeMcardOrderOptions = {},
    ): Promise<T.CardsMakeMcardOrderResult> {
        return await this.request.request(cardsEndpoints.makeMcardOrder, {
            token: options.accessToken,
        })
    }

    public async markStudentCardProlonged(
        options: T.CardsMarkStudentCardProlongedOptions,
    ): Promise<T.CardsMarkStudentCardProlongedResult> {
        return await this.request.request(cardsEndpoints.markStudentCardProlonged, {
            params: {
                date_prolonged: options.dateProlonged,
                id: options.id,
                contact_chip_uid: options.contactChipUid,
                contactless_chip_uid: options.contactlessChipUid,
                barcode_number: options.barcodeNumber,
            },
        })
    }

    /** @deprecated Use services/cards/mcard2. */
    public async getMcard(options: T.CardsMcardOptions = {}): Promise<T.CardsMcardResult> {
        return await this.request.request(cardsEndpoints.mcard, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getMcard2(options: T.CardsMcard2Options = {}): Promise<T.CardsMcard2Result> {
        return await this.request.request(cardsEndpoints.mcard2, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @deprecated Use services/cards/mcard_order2. */
    public async getMcardOrder(
        options: T.CardsMcardOrderOptions,
    ): Promise<T.CardsMcardOrderResult> {
        return await this.request.request(cardsEndpoints.mcardOrder, {
            params: {
                order_id: options.orderId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async getMcardOrder2(
        options: T.CardsMcardOrder2Options,
    ): Promise<T.CardsMcardOrder2Result> {
        return await this.request.request(cardsEndpoints.mcardOrder2, {
            params: {
                order_id: options.orderId,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async revokeMcard(
        options: T.CardsRevokeMcardOptions,
    ): Promise<T.CardsRevokeMcardResult> {
        return await this.request.request(cardsEndpoints.revokeMcard, {
            params: {
                order_id: options.orderId,
            },
            token: options.accessToken,
        })
    }

    public async getStudentCardData(
        options: T.CardsStudentCardDataOptions = {},
    ): Promise<T.CardsStudentCardDataResult> {
        return await this.request.request(cardsEndpoints.studentCardData, {
            params: {
                fields: options.fields,
                id: options.id,
                contact_chip_uid: options.contactChipUid,
                contactless_chip_uid: options.contactlessChipUid,
                barcode_number: options.barcodeNumber,
            },
        })
    }

    public async getUser(options: T.CardsUserOptions = {}): Promise<T.CardsUserResult> {
        return await this.request.request(cardsEndpoints.user, {
            token: options.accessToken,
        })
    }

    public async getUserCards(
        options: T.CardsUserCardsOptions = {},
    ): Promise<T.CardsUserCardsResult> {
        return await this.request.request(cardsEndpoints.userCards, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }
}
