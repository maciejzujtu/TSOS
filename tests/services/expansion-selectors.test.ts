import type {
    BuildingPrimaryFields,
    CommitteePrimaryFields,
    CustomGroupPrimaryFields,
    InstaddrAddressPrimaryFields,
    MeetingsCourseUnitField,
    PrgroupsDescriptorPrimaryFields,
    PrgroupsPrimaryGroupPrimaryFields,
    SlipsTemplateSearchFields,
} from "@"

type Assert<Condition extends true> = Condition
type Excludes<Field, Forbidden> = Extract<Field, Forbidden> extends never ? true : false

// These assertions fail typecheck if primary-only operations regain secondary selectors.
export type ExpansionSelectorContracts = [
    Assert<Excludes<BuildingPrimaryFields, "rooms" | "related_faculties" | "all_phone_numbers">>,
    Assert<Excludes<CommitteePrimaryFields, "functions" | "members">>,
    Assert<
        Excludes<CustomGroupPrimaryFields, "primary_groups" | "custom_groups" | "users" | "emails">
    >,
    Assert<Excludes<InstaddrAddressPrimaryFields, "assigned_users" | "assigned_users[id]">>,
    Assert<
        Excludes<
            PrgroupsDescriptorPrimaryFields,
            "source" | "assigned_users" | "auto_assigned_users"
        >
    >,
    Assert<Excludes<PrgroupsPrimaryGroupPrimaryFields, "subgroups" | "subgroups_deep" | "users">>,
    Assert<Excludes<MeetingsCourseUnitField, "groups" | "assessment_criteria" | "bibliography">>,
    Assert<Excludes<SlipsTemplateSearchFields, "match">>,
    Assert<"id" extends CustomGroupPrimaryFields ? true : false>,
    Assert<"faculty[id]" extends InstaddrAddressPrimaryFields ? true : false>,
]
