import type { Course } from "@/services/courses/types"
import type { UsosId } from "@/types/common"
import type { MobilityDecision } from "@/services/mobility/types/decisions"
import type {
    MobilityAgreementKind,
    MobilityAgreementStatus,
    MobilityChangeReason,
    MobilityComponentKind,
    MobilityId,
    MobilityPointsType,
    MobilityVersionStatus,
} from "@/services/mobility/types/references"

export interface MobilityApproval {
    id?: UsosId
    la_version_id?: UsosId
    side?: "sending" | "receiving"
    full_name?: string
    position?: string
    email?: string
    timestamp?: string
}

export interface MobilityComponent {
    id?: UsosId
    la_version_id?: UsosId
    number?: number
    type?: MobilityComponentKind
    course?: Course
    points_count?: number
    points_type?: MobilityPointsType
    la_table?: "A" | "B" | "C"
    los_id?: string
    los_code?: string
    course_name?: string
    loi_id?: string
    courses_time?: string
    ects_credits?: number
    recognition_conditions?: string
    short_description?: string
    added_reason?: MobilityChangeReason | null
    removed_reason?: MobilityChangeReason | null
    changes_description?: string
}

export interface MobilityLearningAgreement {
    id?: UsosId
    mobility_id?: MobilityId
    mobility_type?: MobilityAgreementKind
    academic_year?: string
    eqf_level?: string | number
    learning_outcomes_url?: string
    provisions_url?: string
    versions?: MobilityVersion[]
    final_version?: MobilityVersion | null
    allowed_actions?: Array<
        "create_draft" | "copy_draft" | "delete_la" | "create_cnr" | "create_decision" | "fetch_pdf"
    >
    latest_significant_version_id?: UsosId | null
    date_created?: string
    technical_info?: unknown
    status?: MobilityAgreementStatus
    decision_to_link?: MobilityDecision | null
    decision?: MobilityDecision | null
}

export interface MobilityVersion {
    id?: UsosId
    la_id?: UsosId
    date_created?: string
    status?: MobilityVersionStatus
    status_description?: string
    approvals?: MobilityApproval[]
    components?: MobilityComponent[]
    comment?: string
    allowed_actions?: Array<
        "edit" | "approve" | "cancel_approvals" | "cancel" | "delete" | "edit_with_reason"
    >
    diff_from?: UsosId | null
    is_significant?: boolean
}
