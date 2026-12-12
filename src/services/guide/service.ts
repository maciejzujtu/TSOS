import type { RequestExecutor } from "@/core/requester"
import { guideEndpoints } from "@/services/guide/endpoints"
import type * as T from "@/services/guide/types"

export class GuideService {
    public constructor(private readonly request: RequestExecutor) {}

    /** @beta */
    public async getChapter(options: T.GuideChapterOptions): Promise<T.GuideChapterResult> {
        return await this.request.request(guideEndpoints.chapter, {
            params: {
                chapter_id: options.chapterId,
                lang: options.lang,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getChapters(options: T.GuideChaptersOptions): Promise<T.GuideChaptersResult> {
        return await this.request.request(guideEndpoints.chapters, {
            params: {
                chapter_ids: options.chapterIds,
                lang: options.lang,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getEntry(options: T.GuideEntryOptions): Promise<T.GuideEntryResult> {
        return await this.request.request(guideEndpoints.entry, {
            params: {
                entry_id: options.entryId,
                lang: options.lang,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getEntries(options: T.GuideEntriesOptions): Promise<T.GuideEntriesResult> {
        return await this.request.request(guideEndpoints.entries, {
            params: {
                entry_ids: options.entryIds,
                lang: options.lang,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getGuide(options: T.GuideGuideOptions): Promise<T.GuideGuideResult> {
        return await this.request.request(guideEndpoints.guide, {
            params: {
                lang: options.lang,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getPage(options: T.GuidePageOptions): Promise<T.GuidePageResult> {
        return await this.request.request(guideEndpoints.page, {
            params: {
                page_id: options.pageId,
                lang: options.lang,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getPages(options: T.GuidePagesOptions): Promise<T.GuidePagesResult> {
        return await this.request.request(guideEndpoints.pages, {
            params: {
                page_ids: options.pageIds,
                lang: options.lang,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }
}
