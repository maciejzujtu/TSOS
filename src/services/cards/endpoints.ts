import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/cards/types"

export interface CardsEndpoints {
    card: EndpointDefinition<T.CardsCardParams, T.CardsCardResult>
    checkOrdersStatus: EndpointDefinition<
        T.CardsCheckOrdersStatusParams,
        T.CardsCheckOrdersStatusResult
    >
    makeMcardOrder: EndpointDefinition<T.CardsMakeMcardOrderParams, T.CardsMakeMcardOrderResult>
    markStudentCardProlonged: EndpointDefinition<
        T.CardsMarkStudentCardProlongedParams,
        T.CardsMarkStudentCardProlongedResult
    >
    mcard: EndpointDefinition<T.CardsMcardParams, T.CardsMcardResult>
    mcard2: EndpointDefinition<T.CardsMcard2Params, T.CardsMcard2Result>
    mcardOrder: EndpointDefinition<T.CardsMcardOrderParams, T.CardsMcardOrderResult>
    mcardOrder2: EndpointDefinition<T.CardsMcardOrder2Params, T.CardsMcardOrder2Result>
    revokeMcard: EndpointDefinition<T.CardsRevokeMcardParams, T.CardsRevokeMcardResult>
    studentCardData: EndpointDefinition<T.CardsStudentCardDataParams, T.CardsStudentCardDataResult>
    user: EndpointDefinition<T.CardsUserParams, T.CardsUserResult>
    userCards: EndpointDefinition<T.CardsUserCardsParams, T.CardsUserCardsResult>
}

export const cardsEndpoints: CardsEndpoints = {
    card: {
        path: "services/cards/card",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: false,
        },
    },
    checkOrdersStatus: {
        path: "services/cards/check_orders_status",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: true,
        },
    },
    makeMcardOrder: {
        path: "services/cards/make_mcard_order",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["cards"],
        },
    },
    markStudentCardProlonged: {
        path: "services/cards/mark_student_card_prolonged",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: true,
        },
    },
    mcard: {
        path: "services/cards/mcard",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["cards"],
        },
    },
    mcard2: {
        path: "services/cards/mcard2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["cards"],
        },
    },
    mcardOrder: {
        path: "services/cards/mcard_order",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["cards"],
        },
    },
    mcardOrder2: {
        path: "services/cards/mcard_order2",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["cards"],
        },
    },
    revokeMcard: {
        path: "services/cards/revoke_mcard",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["cards"],
        },
    },
    studentCardData: {
        path: "services/cards/student_card_data",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "ignored",
            administrativeOnly: true,
            sslRequired: true,
        },
    },
    user: {
        path: "services/cards/user",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: false,
            scopes: ["cards"],
        },
    },
    userCards: {
        path: "services/cards/user_cards",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["cards"],
        },
    },
}
