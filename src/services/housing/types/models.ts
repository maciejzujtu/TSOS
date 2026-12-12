import type { User } from "@/services/users/types"
import type { LangDict, UsosId } from "@/types/common"

export interface HousingAllocationPeriod {
    id?: UsosId
    term_id?: string
    status_name?: LangDict
    status_desc?: LangDict
    start_date?: string
    end_date?: string
}

export interface HousingResidentType {
    id?: UsosId
    name?: LangDict
}

export interface HousingDormroomType {
    id?: UsosId
    name?: LangDict
}

export interface HousingDormitory {
    id?: UsosId
    name?: LangDict
    short_name?: LangDict
    can_i_manage?: boolean
    dormrooms?: HousingDormroom[] | null
}

export interface HousingDormroom {
    id?: UsosId
    number?: string
    type?: HousingDormroomType
    dormitory?: HousingDormitory
    capacity?: number
}

export interface HousingAssignment {
    id?: UsosId
    user?: User
    dormitory?: HousingDormitory
    resident_type?: HousingResidentType | null
    dormroom_type?: HousingDormroomType
    allocation_period?: HousingAllocationPeriod
    number_of_places?: number
    assigned_from?: string
    expiry_date?: string | null
    can_i_extend?: boolean
    why_cant_i_extend?: LangDict | null
    assigned_to?: string
    trustee_name?: LangDict
    residences?: HousingResidence[]
}

export interface HousingResidence {
    id?: UsosId
    assignment?: HousingAssignment | null
    user?: User
    dormroom?: HousingDormroom
    check_in_date?: string
    check_out_date?: string
    resident_type?: HousingResidentType
}

export interface HousingCheckInReceipt {
    success: true
    residence_id: UsosId
}

export type HousingIndex<Result> = Result[] | Record<string, Result>
export type HousingAllocationPeriodFields = keyof HousingAllocationPeriod
export type HousingResidentTypeFields = keyof HousingResidentType
export type HousingDormroomTypeFields = keyof HousingDormroomType
export type HousingDormitoryFields = keyof HousingDormitory | `dormrooms[${string}]`
export type HousingDormroomFields =
    keyof HousingDormroom | `type[${string}]` | `dormitory[${string}]`
export type HousingAssignmentFields =
    | keyof HousingAssignment
    | `${"user" | "dormitory" | "resident_type" | "dormroom_type" | "allocation_period" | "residences"}[${string}]`
export type HousingResidenceFields =
    keyof HousingResidence | `${"assignment" | "user" | "dormroom" | "resident_type"}[${string}]`
