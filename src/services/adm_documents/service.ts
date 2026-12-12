import type { RequestExecutor } from "@/core/requester"
import { admDocumentsEndpoints } from "@/services/adm_documents/endpoints"
import type * as T from "@/services/adm_documents/types"

export class AdmDocumentsService {
    public constructor(private readonly request: RequestExecutor) {}

    public async getDocument(
        options: T.AdmDocumentsDocumentOptions,
    ): Promise<T.AdmDocumentsDocumentResult> {
        return await this.request.request(admDocumentsEndpoints.document, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    public async generateCode(
        options: T.AdmDocumentsGenerateCodeOptions,
    ): Promise<T.AdmDocumentsGenerateCodeResult> {
        return await this.request.request(admDocumentsEndpoints.generateCode, {
            params: {
                id: options.id,
                lang: options.lang,
            },
            token: options.accessToken,
        })
    }

    public async getUpd(options: T.AdmDocumentsGetUpdOptions): Promise<T.AdmDocumentsGetUpdResult> {
        return await this.request.request(admDocumentsEndpoints.getUpd, {
            params: {
                adm_document_id: options.admDocumentId,
            },
            token: options.accessToken,
        })
    }

    public async getUpo(options: T.AdmDocumentsGetUpoOptions): Promise<T.AdmDocumentsGetUpoResult> {
        return await this.request.request(admDocumentsEndpoints.getUpo, {
            params: {
                adm_document_id: options.admDocumentId,
            },
            token: options.accessToken,
        })
    }

    public async receive(
        options: T.AdmDocumentsReceiveOptions,
    ): Promise<T.AdmDocumentsReceiveResult> {
        return await this.request.request(admDocumentsEndpoints.receive, {
            params: {
                id: options.id,
                code: options.code,
            },
            token: options.accessToken,
        })
    }

    public async getUserDocuments(
        options: T.AdmDocumentsUserDocumentsOptions = {},
    ): Promise<T.AdmDocumentsUserDocumentsResult> {
        return await this.request.request(admDocumentsEndpoints.userDocuments, {
            params: {
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }
}
