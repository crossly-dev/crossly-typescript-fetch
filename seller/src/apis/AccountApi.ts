import * as runtime from '../runtime.ts';
import {
  CreateAccountCancelDeletionResponse,
  CreateAccountCancelDeletionResponseFromJSON,
  CreateAccountCancelDeletionResponseToJSON,
  CreateAccountIdentityVerificationStartRequest,
  CreateAccountIdentityVerificationStartRequestFromJSON,
  CreateAccountIdentityVerificationStartRequestToJSON,
  CreateAccountLogoutAllResponse,
  CreateAccountLogoutAllResponseFromJSON,
  CreateAccountLogoutAllResponseToJSON,
  CreateAccountReconfirmDeletionRequest,
  CreateAccountReconfirmDeletionRequestFromJSON,
  CreateAccountReconfirmDeletionRequestToJSON,
  CreateAccountReconfirmDeletionResponse,
  CreateAccountReconfirmDeletionResponseFromJSON,
  CreateAccountReconfirmDeletionResponseToJSON,
  CreateAccountRequestDeletionRequest,
  CreateAccountRequestDeletionRequestFromJSON,
  CreateAccountRequestDeletionRequestToJSON,
  CreateAccountRequestDeletionResponse,
  CreateAccountRequestDeletionResponseFromJSON,
  CreateAccountRequestDeletionResponseToJSON,
  CreateAuthSessionSignOutRequest,
  CreateAuthSessionSignOutRequestFromJSON,
  CreateAuthSessionSignOutRequestToJSON,
  CreateAuthSessionSignOutResponse,
  CreateAuthSessionSignOutResponseFromJSON,
  CreateAuthSessionSignOutResponseToJSON,
  CreateWorldMatureVerifyResponse,
  CreateWorldMatureVerifyResponseFromJSON,
  CreateWorldMatureVerifyResponseToJSON,
  DeleteAuthSessionResponse,
  DeleteAuthSessionResponseFromJSON,
  DeleteAuthSessionResponseToJSON,
  GetAccountClosureChecklistResponse,
  GetAccountClosureChecklistResponseFromJSON,
  GetAccountClosureChecklistResponseToJSON,
  GetAccountDeletionStatusResponse,
  GetAccountDeletionStatusResponseFromJSON,
  GetAccountDeletionStatusResponseToJSON,
  GetAccountIdentityVerificationResponse,
  GetAccountIdentityVerificationResponseFromJSON,
  GetAccountIdentityVerificationResponseToJSON,
  GetAccountNotificationPreferenceResponse,
  GetAccountNotificationPreferenceResponseFromJSON,
  GetAccountNotificationPreferenceResponseToJSON,
  GetAccountSignInIdentityResponse,
  GetAccountSignInIdentityResponseFromJSON,
  GetAccountSignInIdentityResponseToJSON,
  GetMeResponse,
  GetMeResponseFromJSON,
  GetMeResponseToJSON,
  GetMembershipResponse,
  GetMembershipResponseFromJSON,
  GetMembershipResponseToJSON,
  ListAuthSessionsResponse,
  ListAuthSessionsResponseFromJSON,
  ListAuthSessionsResponseToJSON,
  ListConnectedAppsResponse,
  ListConnectedAppsResponseFromJSON,
  ListConnectedAppsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  SuccessResponse,
  SuccessResponseFromJSON,
  SuccessResponseToJSON,
  UpdateAccountNotificationPreference2Request,
  UpdateAccountNotificationPreference2RequestFromJSON,
  UpdateAccountNotificationPreference2RequestToJSON,
  UpdateAccountNotificationPreferenceRequest,
  UpdateAccountNotificationPreferenceRequestFromJSON,
  UpdateAccountNotificationPreferenceRequestToJSON,
} from '../models/index.ts';

export interface CreateAccountIdentityVerificationStartOperationRequest {
  createAccountIdentityVerificationStartRequest: CreateAccountIdentityVerificationStartRequest;
}

export interface CreateAccountReconfirmDeletionOperationRequest {
  createAccountReconfirmDeletionRequest?: CreateAccountReconfirmDeletionRequest;
}

export interface CreateAccountRequestDeletionOperationRequest {
  createAccountRequestDeletionRequest?: CreateAccountRequestDeletionRequest;
}

export interface CreateAuthSessionSignOutOperationRequest {
  createAuthSessionSignOutRequest: CreateAuthSessionSignOutRequest;
}

export interface DeleteAuthSessionBySessionIdRequest {
  sessionId: string;
}

export interface DeleteConnectedAppRequest {
  grantId: string;
}

export interface ListAuthSessionsRequest {
  q?: string;
  status?: ListAuthSessionsStatusEnum;
  deviceType?: ListAuthSessionsDeviceTypeEnum;
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}

export interface UpdateAccountNotificationPreferenceOperationRequest {
  updateAccountNotificationPreferenceRequest: UpdateAccountNotificationPreferenceRequest;
}

export interface UpdateAccountNotificationPreference2OperationRequest {
  updateAccountNotificationPreference2Request: UpdateAccountNotificationPreference2Request;
}

export class AccountApi extends runtime.BaseAPI {

  /**
   * Cancel a pending account deletion.
   */
  async createAccountCancelDeletionRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAccountCancelDeletionResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/cancel-deletion`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAccountCancelDeletionResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a pending account deletion.
   */
  async createAccountCancelDeletion(initOverrides?: RequestInit): Promise<CreateAccountCancelDeletionResponse> {
    const response = await this.createAccountCancelDeletionRaw(initOverrides);
    return await response.value();
  }

  /**
   * alreadyVerified:true when there is nothing to do. Nothing is verified until a person completes the link.
   * Start the identity check (photo ID + selfie). Returns a Stripe-hosted URL the person completes.
   */
  async createAccountIdentityVerificationStartRaw(requestParameters: CreateAccountIdentityVerificationStartOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldMatureVerifyResponse>> {
    if (requestParameters.createAccountIdentityVerificationStartRequest === null || requestParameters.createAccountIdentityVerificationStartRequest === undefined) {
      throw new runtime.RequiredError('createAccountIdentityVerificationStartRequest','Required parameter requestParameters.createAccountIdentityVerificationStartRequest was null or undefined when calling createAccountIdentityVerificationStart.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/identity-verification/start`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAccountIdentityVerificationStartRequestToJSON(requestParameters.createAccountIdentityVerificationStartRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldMatureVerifyResponseFromJSON(jsonValue));
  }

  /**
   * alreadyVerified:true when there is nothing to do. Nothing is verified until a person completes the link.
   * Start the identity check (photo ID + selfie). Returns a Stripe-hosted URL the person completes.
   */
  async createAccountIdentityVerificationStart(requestParameters: CreateAccountIdentityVerificationStartOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldMatureVerifyResponse> {
    const response = await this.createAccountIdentityVerificationStartRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revoke every browser auth session for this user.
   */
  async createAccountLogoutAllRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAccountLogoutAllResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/logout-all`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAccountLogoutAllResponseFromJSON(jsonValue));
  }

  /**
   * Revoke every browser auth session for this user.
   */
  async createAccountLogoutAll(initOverrides?: RequestInit): Promise<CreateAccountLogoutAllResponse> {
    const response = await this.createAccountLogoutAllRaw(initOverrides);
    return await response.value();
  }

  /**
   * Confirm again a deletion paused because the account was in use.
   */
  async createAccountReconfirmDeletionRaw(requestParameters: CreateAccountReconfirmDeletionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAccountReconfirmDeletionResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/reconfirm-deletion`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAccountReconfirmDeletionRequestToJSON(requestParameters.createAccountReconfirmDeletionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAccountReconfirmDeletionResponseFromJSON(jsonValue));
  }

  /**
   * Confirm again a deletion paused because the account was in use.
   */
  async createAccountReconfirmDeletion(requestParameters: CreateAccountReconfirmDeletionOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateAccountReconfirmDeletionResponse> {
    const response = await this.createAccountReconfirmDeletionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Schedule account deletion after a grace period. Requires confirmEmail.
   */
  async createAccountRequestDeletionRaw(requestParameters: CreateAccountRequestDeletionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAccountRequestDeletionResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/request-deletion`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAccountRequestDeletionRequestToJSON(requestParameters.createAccountRequestDeletionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAccountRequestDeletionResponseFromJSON(jsonValue));
  }

  /**
   * Schedule account deletion after a grace period. Requires confirmEmail.
   */
  async createAccountRequestDeletion(requestParameters: CreateAccountRequestDeletionOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateAccountRequestDeletionResponse> {
    const response = await this.createAccountRequestDeletionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sign out several sessions at once.
   */
  async createAuthSessionSignOutRaw(requestParameters: CreateAuthSessionSignOutOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAuthSessionSignOutResponse>> {
    if (requestParameters.createAuthSessionSignOutRequest === null || requestParameters.createAuthSessionSignOutRequest === undefined) {
      throw new runtime.RequiredError('createAuthSessionSignOutRequest','Required parameter requestParameters.createAuthSessionSignOutRequest was null or undefined when calling createAuthSessionSignOut.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/auth/sessions/sign-out`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAuthSessionSignOutRequestToJSON(requestParameters.createAuthSessionSignOutRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAuthSessionSignOutResponseFromJSON(jsonValue));
  }

  /**
   * Sign out several sessions at once.
   */
  async createAuthSessionSignOut(requestParameters: CreateAuthSessionSignOutOperationRequest, initOverrides?: RequestInit): Promise<CreateAuthSessionSignOutResponse> {
    const response = await this.createAuthSessionSignOutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revoke all active browser sessions.
   */
  async deleteAuthSessionRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteAuthSessionResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/auth/sessions`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteAuthSessionResponseFromJSON(jsonValue));
  }

  /**
   * Revoke all active browser sessions.
   */
  async deleteAuthSession(initOverrides?: RequestInit): Promise<DeleteAuthSessionResponse> {
    const response = await this.deleteAuthSessionRaw(initOverrides);
    return await response.value();
  }

  /**
   * Revoke a single browser session by id.
   */
  async deleteAuthSessionBySessionIdRaw(requestParameters: DeleteAuthSessionBySessionIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SuccessResponse>> {
    if (requestParameters.sessionId === null || requestParameters.sessionId === undefined) {
      throw new runtime.RequiredError('sessionId','Required parameter requestParameters.sessionId was null or undefined when calling deleteAuthSessionBySessionId.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/auth/sessions/{sessionId}`.replace(`{${"sessionId"}}`, encodeURIComponent(String(requestParameters.sessionId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SuccessResponseFromJSON(jsonValue));
  }

  /**
   * Revoke a single browser session by id.
   */
  async deleteAuthSessionBySessionId(requestParameters: DeleteAuthSessionBySessionIdRequest, initOverrides?: RequestInit): Promise<SuccessResponse> {
    const response = await this.deleteAuthSessionBySessionIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect a third-party app. Its tokens stop working immediately.
   */
  async deleteConnectedAppRaw(requestParameters: DeleteConnectedAppRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.grantId === null || requestParameters.grantId === undefined) {
      throw new runtime.RequiredError('grantId','Required parameter requestParameters.grantId was null or undefined when calling deleteConnectedApp.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/connected-apps/{grantId}`.replace(`{${"grantId"}}`, encodeURIComponent(String(requestParameters.grantId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect a third-party app. Its tokens stop working immediately.
   */
  async deleteConnectedApp(requestParameters: DeleteConnectedAppRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteConnectedAppRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What closing the account will and will not do, before you request it.
   */
  async getAccountClosureChecklistRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAccountClosureChecklistResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/closure-checklist`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAccountClosureChecklistResponseFromJSON(jsonValue));
  }

  /**
   * What closing the account will and will not do, before you request it.
   */
  async getAccountClosureChecklist(initOverrides?: RequestInit): Promise<GetAccountClosureChecklistResponse> {
    const response = await this.getAccountClosureChecklistRaw(initOverrides);
    return await response.value();
  }

  /**
   * Get the currently-pending deletion request, if any.
   */
  async getAccountDeletionStatusRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAccountDeletionStatusResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/deletion-status`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAccountDeletionStatusResponseFromJSON(jsonValue));
  }

  /**
   * Get the currently-pending deletion request, if any.
   */
  async getAccountDeletionStatus(initOverrides?: RequestInit): Promise<GetAccountDeletionStatusResponse> {
    const response = await this.getAccountDeletionStatusRaw(initOverrides);
    return await response.value();
  }

  /**
   * status is unverified, requires_input, processing, verified or canceled. requires_input with a lastError { code, reason } is a failed try the person can redo on the same link (start returns it); processing is being reviewed; neither is a decline, only canceled is. attempts counts the failed tries. ageVerified passes the age-restricted checkout gate. message is the next step in words (null once verified).
   * Your identity verification: one status for the whole account, read by every feature that needs ID.
   */
  async getAccountIdentityVerificationRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAccountIdentityVerificationResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/identity-verification`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAccountIdentityVerificationResponseFromJSON(jsonValue));
  }

  /**
   * status is unverified, requires_input, processing, verified or canceled. requires_input with a lastError { code, reason } is a failed try the person can redo on the same link (start returns it); processing is being reviewed; neither is a decline, only canceled is. attempts counts the failed tries. ageVerified passes the age-restricted checkout gate. message is the next step in words (null once verified).
   * Your identity verification: one status for the whole account, read by every feature that needs ID.
   */
  async getAccountIdentityVerification(initOverrides?: RequestInit): Promise<GetAccountIdentityVerificationResponse> {
    const response = await this.getAccountIdentityVerificationRaw(initOverrides);
    return await response.value();
  }

  /**
   * Which notifications reach you, per event and channel (email, push, in-app).
   */
  async getAccountNotificationPreferenceRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAccountNotificationPreferenceResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/notification-preferences`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAccountNotificationPreferenceResponseFromJSON(jsonValue));
  }

  /**
   * Which notifications reach you, per event and channel (email, push, in-app).
   */
  async getAccountNotificationPreference(initOverrides?: RequestInit): Promise<GetAccountNotificationPreferenceResponse> {
    const response = await this.getAccountNotificationPreferenceRaw(initOverrides);
    return await response.value();
  }

  /**
   * How you sign in (Atlas): linked providers, password, passkeys, two-step.
   */
  async getAccountSignInIdentityRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAccountSignInIdentityResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/sign-in-identity`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAccountSignInIdentityResponseFromJSON(jsonValue));
  }

  /**
   * How you sign in (Atlas): linked providers, password, passkeys, two-step.
   */
  async getAccountSignInIdentity(initOverrides?: RequestInit): Promise<GetAccountSignInIdentityResponse> {
    const response = await this.getAccountSignInIdentityRaw(initOverrides);
    return await response.value();
  }

  /**
   * Identity check — authenticated user + PAT scopes + account state.
   */
  async getMeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/me`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMeResponseFromJSON(jsonValue));
  }

  /**
   * Identity check — authenticated user + PAT scopes + account state.
   */
  async getMe(initOverrides?: RequestInit): Promise<GetMeResponse> {
    const response = await this.getMeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Returns the active tier (or null), the period end, and the concrete benefit values for that tier. Benefits are the single source of truth shared with the web and mobile clients.
   * The caller\'s Crossly One membership status and benefits.
   */
  async getMembershipRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMembershipResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/membership`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMembershipResponseFromJSON(jsonValue));
  }

  /**
   * Returns the active tier (or null), the period end, and the concrete benefit values for that tier. Benefits are the single source of truth shared with the web and mobile clients.
   * The caller\'s Crossly One membership status and benefits.
   */
  async getMembership(initOverrides?: RequestInit): Promise<GetMembershipResponse> {
    const response = await this.getMembershipRaw(initOverrides);
    return await response.value();
  }

  /**
   * List, search and filter your sign-in sessions.
   */
  async listAuthSessionsRaw(requestParameters: ListAuthSessionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAuthSessionsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.deviceType !== undefined) {
      queryParameters['deviceType'] = requestParameters.deviceType;
    }

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/auth/sessions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAuthSessionsResponseFromJSON(jsonValue));
  }

  /**
   * List, search and filter your sign-in sessions.
   */
  async listAuthSessions(requestParameters: ListAuthSessionsRequest = {}, initOverrides?: RequestInit): Promise<ListAuthSessionsResponse> {
    const response = await this.listAuthSessionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List third-party OAuth apps with access to this account, each with its publisher (the store that owns it). Optional: q, scope, lastUsed (7d|30d|90d|never|stale), page, pageSize.
   */
  async listConnectedAppsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListConnectedAppsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/connected-apps`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListConnectedAppsResponseFromJSON(jsonValue));
  }

  /**
   * List third-party OAuth apps with access to this account, each with its publisher (the store that owns it). Optional: q, scope, lastUsed (7d|30d|90d|never|stale), page, pageSize.
   */
  async listConnectedApps(initOverrides?: RequestInit): Promise<ListConnectedAppsResponse> {
    const response = await this.listConnectedAppsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Turn notifications on or off per event and channel (email, push, in-app).
   */
  async updateAccountNotificationPreferenceRaw(requestParameters: UpdateAccountNotificationPreferenceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAccountNotificationPreferenceResponse>> {
    if (requestParameters.updateAccountNotificationPreferenceRequest === null || requestParameters.updateAccountNotificationPreferenceRequest === undefined) {
      throw new runtime.RequiredError('updateAccountNotificationPreferenceRequest','Required parameter requestParameters.updateAccountNotificationPreferenceRequest was null or undefined when calling updateAccountNotificationPreference.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/notification-preferences`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateAccountNotificationPreferenceRequestToJSON(requestParameters.updateAccountNotificationPreferenceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAccountNotificationPreferenceResponseFromJSON(jsonValue));
  }

  /**
   * Turn notifications on or off per event and channel (email, push, in-app).
   */
  async updateAccountNotificationPreference(requestParameters: UpdateAccountNotificationPreferenceOperationRequest, initOverrides?: RequestInit): Promise<GetAccountNotificationPreferenceResponse> {
    const response = await this.updateAccountNotificationPreferenceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set quiet hours and the daily or weekly digest, for you or for one store you work in.
   */
  async updateAccountNotificationPreference2Raw(requestParameters: UpdateAccountNotificationPreference2OperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAccountNotificationPreferenceResponse>> {
    if (requestParameters.updateAccountNotificationPreference2Request === null || requestParameters.updateAccountNotificationPreference2Request === undefined) {
      throw new runtime.RequiredError('updateAccountNotificationPreference2Request','Required parameter requestParameters.updateAccountNotificationPreference2Request was null or undefined when calling updateAccountNotificationPreference2.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/account/notification-preferences`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateAccountNotificationPreference2RequestToJSON(requestParameters.updateAccountNotificationPreference2Request),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAccountNotificationPreferenceResponseFromJSON(jsonValue));
  }

  /**
   * Set quiet hours and the daily or weekly digest, for you or for one store you work in.
   */
  async updateAccountNotificationPreference2(requestParameters: UpdateAccountNotificationPreference2OperationRequest, initOverrides?: RequestInit): Promise<GetAccountNotificationPreferenceResponse> {
    const response = await this.updateAccountNotificationPreference2Raw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListAuthSessionsStatusEnum {
  Active = 'active',
  Expired = 'expired',
  All = 'all'
}
export enum ListAuthSessionsDeviceTypeEnum {
  All = 'all',
  Desktop = 'desktop',
  Mobile = 'mobile',
  Tablet = 'tablet',
  App = 'app',
  Unknown = 'unknown'
}
