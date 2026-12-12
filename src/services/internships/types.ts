import type { AccessTokenCredentials } from "@/core/auth"
import type { UsosId } from "@/types/common"

export interface InternshipsCreateCompanyParams {
    name_pl: string
    country: string
    name_en?: string
    nip?: string
    parent_company_id?: UsosId
    www?: string
    email?: string
    street?: string
    building_number?: string
    apartment_number?: string
    postal_code?: string
    foreign_postal_code?: string
    city?: string
    phone_number?: string
    fac_id?: UsosId
}

export interface InternshipsCreateCompanyOptions {
    namePl: string
    country: string
    nameEn?: string
    nip?: string
    parentCompanyId?: UsosId
    www?: string
    email?: string
    street?: string
    buildingNumber?: string
    apartmentNumber?: string
    postalCode?: string
    foreignPostalCode?: string
    city?: string
    phoneNumber?: string
    facId?: UsosId
}

export type InternshipsCreateCompanyResult = { company_id: UsosId }

export interface InternshipsUpdateCompanyParams {
    company_id: UsosId
    name_pl?: string
    name_en?: string
    nip?: string
    parent_company_id?: UsosId
    www?: string
    email?: string
    street?: string
    building_number?: string
    apartment_number?: string
    postal_code?: string
    foreign_postal_code?: string
    city?: string
    country?: string
    phone_number?: string
}

export interface InternshipsUpdateCompanyOptions {
    companyId: UsosId
    namePl?: string
    nameEn?: string
    nip?: string
    parentCompanyId?: UsosId
    www?: string
    email?: string
    street?: string
    buildingNumber?: string
    apartmentNumber?: string
    postalCode?: string
    foreignPostalCode?: string
    city?: string
    country?: string
    phoneNumber?: string
}

export type InternshipsUpdateCompanyResult = Record<string, never>
