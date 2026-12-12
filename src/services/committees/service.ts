import type { RequestExecutor } from "@/core/requester"
import { committeesEndpoints } from "@/services/committees/endpoints"
import type * as T from "@/services/committees/types"

export class CommitteesService {
    public constructor(private readonly request: RequestExecutor) {}

    /** @beta */
    public async getCommittee(
        options: T.CommitteesCommitteeOptions,
    ): Promise<T.CommitteesCommitteeResult> {
        return await this.request.request(committeesEndpoints.committee, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getCommitteesIndex(
        options: T.CommitteesCommitteesIndexOptions = {},
    ): Promise<T.CommitteesCommitteesIndexResult> {
        return await this.request.request(committeesEndpoints.committeesIndex, {
            params: {
                faculty_id: options.facultyId,
                with_subfaculties: options.withSubfaculties,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getFunction(
        options: T.CommitteesFunctionOptions,
    ): Promise<T.CommitteesFunctionResult> {
        return await this.request.request(committeesEndpoints.function, {
            params: {
                id: options.id,
                fields: options.fields,
            },
            token: options.accessToken,
        })
    }

    /** @beta */
    public async getMember(options: T.CommitteesMemberOptions): Promise<T.CommitteesMemberResult> {
        return await this.request.request(committeesEndpoints.member, {
            params: {
                committee_id: options.committeeId,
                user_id: options.userId,
                fields: options.fields,
            },
        })
    }
}
