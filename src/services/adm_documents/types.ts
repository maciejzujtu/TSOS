import type { AccessTokenCredentials } from "@/core/auth"
import type { LangDict, Language, UsosId } from "@/types/common"

export type AdministrationDocumentAction =
    "RECEIVE_DOCUMENT" | "GET_DOCUMENT" | "GET_UPO" | "GET_UPD"

export interface AdministrationDocument {
    id?: UsosId
    published_date?: string | null
    delivered_date?: string | null
    id_blobbox?: string | null
    actions?: AdministrationDocumentAction[]
    name?: LangDict
    status?: LangDict
    type?: "D" | "P" | "W" | "Z"
    type_name?: LangDict
}

export type AdministrationDocumentFields = keyof AdministrationDocument
export interface DocumentReceivingCode {
    email: string
    date: string
}

export type DocumentReceiptResult = Record<string, never> | { status: "Err"; message: LangDict }

export interface AdmDocumentsDocumentParams {
    id: UsosId
    fields?: readonly AdministrationDocumentFields[]
}

export interface AdmDocumentsDocumentOptions {
    id: UsosId
    fields?: readonly AdministrationDocumentFields[]
    accessToken?: AccessTokenCredentials
}

export type AdmDocumentsDocumentResult = AdministrationDocument

export interface AdmDocumentsGenerateCodeParams {
    id: UsosId
    lang?: Language
}

export interface AdmDocumentsGenerateCodeOptions {
    id: UsosId
    lang?: Language
    accessToken?: AccessTokenCredentials
}

export type AdmDocumentsGenerateCodeResult = DocumentReceivingCode

export interface AdmDocumentsGetUpdParams {
    adm_document_id: UsosId
}

export interface AdmDocumentsGetUpdOptions {
    admDocumentId: UsosId
    accessToken?: AccessTokenCredentials
}

export type AdmDocumentsGetUpdResult = string

export interface AdmDocumentsGetUpoParams {
    adm_document_id: UsosId
}

export interface AdmDocumentsGetUpoOptions {
    admDocumentId: UsosId
    accessToken?: AccessTokenCredentials
}

export type AdmDocumentsGetUpoResult = string

export interface AdmDocumentsReceiveParams {
    id: UsosId
    code: string
}

export interface AdmDocumentsReceiveOptions {
    id: UsosId
    code: string
    accessToken?: AccessTokenCredentials
}

export type AdmDocumentsReceiveResult = DocumentReceiptResult

export interface AdmDocumentsUserDocumentsParams {
    fields?: readonly AdministrationDocumentFields[]
}

export interface AdmDocumentsUserDocumentsOptions {
    fields?: readonly AdministrationDocumentFields[]
    accessToken?: AccessTokenCredentials
}

export type AdmDocumentsUserDocumentsResult = AdministrationDocument[]
