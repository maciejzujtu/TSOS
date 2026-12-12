import type { RequestExecutor } from "@/core/requester"
import { oauth2Endpoints } from "@/services/oauth2/endpoints"
import type * as T from "@/services/oauth2/types"

export class OAuth2Service {
    public constructor(private readonly request: RequestExecutor) {}

    /** @beta */
    public async getImpersonatedToken(
        options: T.OAuth2ImpersonatedTokenOptions,
    ): Promise<T.OAuth2IssuedToken> {
        return await this.request.request(oauth2Endpoints.impersonatedToken, {
            params: {
                scopes: options.scopes,
                user_id: options.userId,
            },
            token: options.accessToken,
        })
    }
}
