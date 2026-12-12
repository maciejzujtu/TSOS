import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/guide/types"

export interface GuideEndpoints {
    chapter: EndpointDefinition<T.GuideChapterParams, T.GuideChapterResult>
    chapters: EndpointDefinition<T.GuideChaptersParams, T.GuideChaptersResult>
    entry: EndpointDefinition<T.GuideEntryParams, T.GuideEntryResult>
    entries: EndpointDefinition<T.GuideEntriesParams, T.GuideEntriesResult>
    guide: EndpointDefinition<T.GuideGuideParams, T.GuideGuideResult>
    page: EndpointDefinition<T.GuidePageParams, T.GuidePageResult>
    pages: EndpointDefinition<T.GuidePagesParams, T.GuidePagesResult>
}

export const guideEndpoints: GuideEndpoints = {
    chapter: {
        path: "services/guide/chapter",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
        },
    },
    chapters: {
        path: "services/guide/chapters",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
        },
    },
    entry: {
        path: "services/guide/entry",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
        },
    },
    entries: {
        path: "services/guide/entries",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
        },
    },
    guide: {
        path: "services/guide/guide",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
        },
    },
    page: {
        path: "services/guide/page",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
        },
    },
    pages: {
        path: "services/guide/pages",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
        },
    },
}
