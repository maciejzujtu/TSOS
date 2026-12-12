import type { AccessTokenCredentials } from "@/core/auth"
import type { LangDict, Language, UsosId } from "@/types/common"

export interface GuideChapter {
    id?: UsosId
    title?: LangDict
    pages?: GuidePage[]
}

export interface GuidePage {
    id?: UsosId
    // Unlike chapter titles, this field has no documented representation.
    title?: unknown
    entries?: GuideEntry[]
    chapter?: GuideChapter
}

export interface GuideEntry {
    id?: UsosId
    // Unlike chapter titles, this field has no documented representation.
    title?: unknown
    content?: LangDict
    page?: GuidePage
    image_urls?: Partial<
        Record<
            "original" | "270x152" | "360x203" | "540x304" | "720x405" | "1080x608" | "1440x810",
            string | null
        >
    >
}

export type GuideChapterFields = keyof GuideChapter | `pages[${string}]`
export type GuidePageFields = keyof GuidePage | `entries[${string}]` | `chapter[${string}]`
export type GuideEntryFields = keyof GuideEntry | `page[${string}]` | `image_urls[${string}]`

export interface GuideChapterParams {
    chapter_id: UsosId
    lang?: Language
    fields?: readonly GuideChapterFields[]
}

export interface GuideChapterOptions {
    chapterId: UsosId
    lang?: Language
    fields?: readonly GuideChapterFields[]
    accessToken?: AccessTokenCredentials
}

export type GuideChapterResult = GuideChapter

export interface GuideChaptersParams {
    chapter_ids: readonly UsosId[]
    lang?: Language
    fields?: readonly GuideChapterFields[]
}

export interface GuideChaptersOptions {
    chapterIds: readonly UsosId[]
    lang?: Language
    fields?: readonly GuideChapterFields[]
    accessToken?: AccessTokenCredentials
}

export type GuideChaptersResult = Record<string, GuideChapter>

export interface GuideEntryParams {
    entry_id: UsosId
    lang?: Language
    fields?: readonly GuideEntryFields[]
}

export interface GuideEntryOptions {
    entryId: UsosId
    lang?: Language
    fields?: readonly GuideEntryFields[]
    accessToken?: AccessTokenCredentials
}

export type GuideEntryResult = GuideEntry

export interface GuideEntriesParams {
    entry_ids: readonly UsosId[]
    lang?: Language
    fields?: readonly GuideEntryFields[]
}

export interface GuideEntriesOptions {
    entryIds: readonly UsosId[]
    lang?: Language
    fields?: readonly GuideEntryFields[]
    accessToken?: AccessTokenCredentials
}

export type GuideEntriesResult = Record<string, GuideEntry>

export interface GuideGuideParams {
    lang: Language
    fields?: readonly GuideChapterFields[]
}

export interface GuideGuideOptions {
    lang: Language
    fields?: readonly GuideChapterFields[]
    accessToken?: AccessTokenCredentials
}

export type GuideGuideResult = GuideChapter[]

export interface GuidePageParams {
    page_id: UsosId
    lang?: Language
    fields?: readonly GuidePageFields[]
}

export interface GuidePageOptions {
    pageId: UsosId
    lang?: Language
    fields?: readonly GuidePageFields[]
    accessToken?: AccessTokenCredentials
}

export type GuidePageResult = GuidePage

export interface GuidePagesParams {
    page_ids: readonly UsosId[]
    lang?: Language
    fields?: readonly GuidePageFields[]
}

export interface GuidePagesOptions {
    pageIds: readonly UsosId[]
    lang?: Language
    fields?: readonly GuidePageFields[]
    accessToken?: AccessTokenCredentials
}

export type GuidePagesResult = Record<string, GuidePage>
