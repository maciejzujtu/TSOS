import type { EndpointDefinition } from "@/core/endpoint"
import type * as T from "@/services/adm_documents/types"

export interface AdmDocumentsEndpoints {
    document: EndpointDefinition<T.AdmDocumentsDocumentParams, T.AdmDocumentsDocumentResult>
    generateCode: EndpointDefinition<
        T.AdmDocumentsGenerateCodeParams,
        T.AdmDocumentsGenerateCodeResult
    >
    getUpd: EndpointDefinition<T.AdmDocumentsGetUpdParams, T.AdmDocumentsGetUpdResult>
    getUpo: EndpointDefinition<T.AdmDocumentsGetUpoParams, T.AdmDocumentsGetUpoResult>
    receive: EndpointDefinition<T.AdmDocumentsReceiveParams, T.AdmDocumentsReceiveResult>
    userDocuments: EndpointDefinition<
        T.AdmDocumentsUserDocumentsParams,
        T.AdmDocumentsUserDocumentsResult
    >
}

export const admDocumentsEndpoints: AdmDocumentsEndpoints = {
    document: {
        path: "services/adm_documents/document",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
            scopes: ["adm_documents"],
        },
    },
    generateCode: {
        path: "services/adm_documents/generate_code",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
            scopes: ["adm_documents"],
        },
    },
    getUpd: {
        path: "services/adm_documents/get_upd",
        method: "GET",
        response: "text",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["adm_documents"],
        },
    },
    getUpo: {
        path: "services/adm_documents/get_upo",
        method: "GET",
        response: "text",
        auth: {
            consumer: "required",
            token: "required",
            sslRequired: true,
            scopes: ["adm_documents"],
        },
    },
    receive: {
        path: "services/adm_documents/receive",
        method: "POST",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
            scopes: ["adm_documents"],
        },
    },
    userDocuments: {
        path: "services/adm_documents/user_documents",
        method: "GET",
        response: "json",
        auth: {
            consumer: "required",
            token: "optional",
            sslRequired: true,
            scopes: ["adm_documents"],
        },
    },
}
