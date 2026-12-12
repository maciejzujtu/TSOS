import type {
    MobilityCoordinatorOptions,
    MobilityCoordinatorParams,
    MobilityCreateExternalUserOptions,
    MobilityCreateExternalUserParams,
    MobilityDecisionOptions,
    MobilityExternalUserOptions,
    MobilityMobilityOptions,
    MobilityStudentOptions,
    MobilityStudentParams,
    MobilityUpdateDecisionOptions,
    MobilityUpdateDecisionParams,
    MobilityUpdateExternalUserOptions,
    MobilityUpdateExternalUserParams,
} from "@/services/mobility/types"

type FieldsOf<Options extends { fields?: readonly string[] }> = NonNullable<
    Options["fields"]
>[number]
type AssertNever<Value extends never> = Value

type SecondaryMobilityFields =
    | "learning_agreements"
    | "application_programme"
    | "application_year_of_study"
    | "student_programme"
    | "year_of_study"
    | "supervisor"
    | "organizational_supervisor"
    | `learning_agreements[${string}]`
    | `application_programme[${string}]`
    | `student_programme[${string}]`
    | `supervisor[${string}]`
    | `organizational_supervisor[${string}]`

type StudentAndCoordinatorFields = FieldsOf<
    | MobilityStudentOptions
    | MobilityStudentParams
    | MobilityCoordinatorOptions
    | MobilityCoordinatorParams
>

type ExternalUserMutationFields = FieldsOf<
    | MobilityCreateExternalUserOptions
    | MobilityCreateExternalUserParams
    | MobilityUpdateExternalUserOptions
    | MobilityUpdateExternalUserParams
>

type DecisionMutationFields = FieldsOf<MobilityUpdateDecisionOptions | MobilityUpdateDecisionParams>

type SecondaryDecisionFields =
    | "external_courses"
    | "decision_points"
    | "decisions_courses"
    | `external_courses[${string}]`
    | `decision_points[${string}]`
    | `decisions_courses[${string}]`

// These assertions are checked by tsc; widening a primary-only signature must fail.
type PrimaryMobilityRejectsSecondary = AssertNever<
    Extract<SecondaryMobilityFields, StudentAndCoordinatorFields>
>
type PrimaryMobilityAcceptsNested = AssertNever<
    Exclude<"id" | "user[first_name]" | "contact_person[email]", StudentAndCoordinatorFields>
>
type ExternalUserMutationsRejectInstitution = AssertNever<
    Extract<"institution" | `institution[${string}]`, ExternalUserMutationFields>
>
type ExternalUserMutationsAcceptPrimary = AssertNever<
    Exclude<"id" | "first_name" | "last_name" | "email", ExternalUserMutationFields>
>
type DecisionMutationRejectsSecondary = AssertNever<
    Extract<SecondaryDecisionFields, DecisionMutationFields>
>
type DecisionMutationAcceptsPrimary = AssertNever<
    Exclude<"id" | "term[id]" | "mobility[id]", DecisionMutationFields>
>
type FullMobilityRetainsSecondary = AssertNever<
    Exclude<SecondaryMobilityFields, FieldsOf<MobilityMobilityOptions>>
>
type FullExternalUserRetainsInstitution = AssertNever<
    Exclude<"institution" | `institution[${string}]`, FieldsOf<MobilityExternalUserOptions>>
>
type FullDecisionRetainsSecondary = AssertNever<
    Exclude<SecondaryDecisionFields, FieldsOf<MobilityDecisionOptions>>
>
