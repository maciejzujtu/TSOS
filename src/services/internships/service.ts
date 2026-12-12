import type { RequestExecutor } from "@/core/requester"
import { internshipsEndpoints } from "@/services/internships/endpoints"
import type * as T from "@/services/internships/types"

export class InternshipsService {
    public constructor(private readonly request: RequestExecutor) {}

    /** @beta */
    public async createCompany(
        options: T.InternshipsCreateCompanyOptions,
    ): Promise<T.InternshipsCreateCompanyResult> {
        return await this.request.request(internshipsEndpoints.createCompany, {
            params: {
                name_pl: options.namePl,
                country: options.country,
                name_en: options.nameEn,
                nip: options.nip,
                parent_company_id: options.parentCompanyId,
                www: options.www,
                email: options.email,
                street: options.street,
                building_number: options.buildingNumber,
                apartment_number: options.apartmentNumber,
                postal_code: options.postalCode,
                foreign_postal_code: options.foreignPostalCode,
                city: options.city,
                phone_number: options.phoneNumber,
                fac_id: options.facId,
            },
        })
    }

    /** @beta */
    public async updateCompany(
        options: T.InternshipsUpdateCompanyOptions,
    ): Promise<T.InternshipsUpdateCompanyResult> {
        return await this.request.request(internshipsEndpoints.updateCompany, {
            params: {
                company_id: options.companyId,
                name_pl: options.namePl,
                name_en: options.nameEn,
                nip: options.nip,
                parent_company_id: options.parentCompanyId,
                www: options.www,
                email: options.email,
                street: options.street,
                building_number: options.buildingNumber,
                apartment_number: options.apartmentNumber,
                postal_code: options.postalCode,
                foreign_postal_code: options.foreignPostalCode,
                city: options.city,
                country: options.country,
                phone_number: options.phoneNumber,
            },
        })
    }
}
