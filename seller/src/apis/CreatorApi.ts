import * as runtime from '../runtime.ts';
import {
  CreateCreatorExperienceKeyRequest,
  CreateCreatorExperienceKeyRequestFromJSON,
  CreateCreatorExperienceKeyRequestToJSON,
  CreateCreatorExperienceKeyResponse,
  CreateCreatorExperienceKeyResponseFromJSON,
  CreateCreatorExperienceKeyResponseToJSON,
  CreateCreatorExperienceKeyResponseN201,
  CreateCreatorExperienceKeyResponseN201FromJSON,
  CreateCreatorExperienceKeyResponseN201ToJSON,
  CreateCreatorExperienceKeyRotateRequest,
  CreateCreatorExperienceKeyRotateRequestFromJSON,
  CreateCreatorExperienceKeyRotateRequestToJSON,
  CreateCreatorExperienceKeyRotateResponse,
  CreateCreatorExperienceKeyRotateResponseFromJSON,
  CreateCreatorExperienceKeyRotateResponseToJSON,
  CreateCreatorExperienceKeyRotateResponseN201,
  CreateCreatorExperienceKeyRotateResponseN201FromJSON,
  CreateCreatorExperienceKeyRotateResponseN201ToJSON,
  DeleteCreatorExperienceKeyResponse,
  DeleteCreatorExperienceKeyResponseFromJSON,
  DeleteCreatorExperienceKeyResponseToJSON,
  GetCreatorEntitlementResponse,
  GetCreatorEntitlementResponseFromJSON,
  GetCreatorEntitlementResponseToJSON,
  ListCreatorExperienceKeysResponse,
  ListCreatorExperienceKeysResponseFromJSON,
  ListCreatorExperienceKeysResponseToJSON,
} from '../models/index.ts';

export interface CreateCreatorExperienceKeyOperationRequest {
  createCreatorExperienceKeyRequest?: CreateCreatorExperienceKeyRequest;
}

export interface CreateCreatorExperienceKeyRotateOperationRequest {
  id: string;
  createCreatorExperienceKeyRotateRequest?: CreateCreatorExperienceKeyRotateRequest;
}

export interface DeleteCreatorExperienceKeyRequest {
  id: string;
}

export interface ListCreatorExperienceKeysRequest {
  includeRevoked?: boolean;
  experienceId?: string;
}

export class CreatorApi extends runtime.BaseAPI {

  /**
   * Issue an experience API key for a back-end or CI: name, creator scopes (worlds:*, items:write — only ones your token holds), an IP allowlist (CIDRs; 0.0.0.0/0 + ::/0 for anywhere), optional experienceIds and expiresInDays. The token is in the response ONCE.
   */
  async createCreatorExperienceKeyRaw(requestParameters: CreateCreatorExperienceKeyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCreatorExperienceKeyResponse>> {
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
      path: `/v1/creator/experience-keys`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorExperienceKeyRequestToJSON(requestParameters.createCreatorExperienceKeyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCreatorExperienceKeyResponseFromJSON(jsonValue));
  }

  /**
   * Issue an experience API key for a back-end or CI: name, creator scopes (worlds:*, items:write — only ones your token holds), an IP allowlist (CIDRs; 0.0.0.0/0 + ::/0 for anywhere), optional experienceIds and expiresInDays. The token is in the response ONCE.
   */
  async createCreatorExperienceKey(requestParameters: CreateCreatorExperienceKeyOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateCreatorExperienceKeyResponse> {
    const response = await this.createCreatorExperienceKeyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rotate a key: a replacement with the same settings (its token shown ONCE); the old key keeps working for overlapHours (default 24, 0 = revoke now, max 168).
   */
  async createCreatorExperienceKeyRotateRaw(requestParameters: CreateCreatorExperienceKeyRotateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCreatorExperienceKeyRotateResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCreatorExperienceKeyRotate.');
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
      path: `/v1/creator/experience-keys/{id}/rotate`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorExperienceKeyRotateRequestToJSON(requestParameters.createCreatorExperienceKeyRotateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCreatorExperienceKeyRotateResponseFromJSON(jsonValue));
  }

  /**
   * Rotate a key: a replacement with the same settings (its token shown ONCE); the old key keeps working for overlapHours (default 24, 0 = revoke now, max 168).
   */
  async createCreatorExperienceKeyRotate(requestParameters: CreateCreatorExperienceKeyRotateOperationRequest, initOverrides?: RequestInit): Promise<CreateCreatorExperienceKeyRotateResponse> {
    const response = await this.createCreatorExperienceKeyRotateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revoke an experience key now. Never needs a plan: a credential must always be revocable.
   */
  async deleteCreatorExperienceKeyRaw(requestParameters: DeleteCreatorExperienceKeyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteCreatorExperienceKeyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteCreatorExperienceKey.');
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
      path: `/v1/creator/experience-keys/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteCreatorExperienceKeyResponseFromJSON(jsonValue));
  }

  /**
   * Revoke an experience key now. Never needs a plan: a credential must always be revocable.
   */
  async deleteCreatorExperienceKey(requestParameters: DeleteCreatorExperienceKeyRequest, initOverrides?: RequestInit): Promise<DeleteCreatorExperienceKeyResponse> {
    const response = await this.deleteCreatorExperienceKeyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What you can do in Creator Studio: your plan, whether you can author, grandfathering, and every limit with used and remaining. Read by web, apps, SDK and MCP alike.
   */
  async getCreatorEntitlementRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorEntitlementResponse>> {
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
      path: `/v1/creator/entitlements`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorEntitlementResponseFromJSON(jsonValue));
  }

  /**
   * What you can do in Creator Studio: your plan, whether you can author, grandfathering, and every limit with used and remaining. Read by web, apps, SDK and MCP alike.
   */
  async getCreatorEntitlement(initOverrides?: RequestInit): Promise<GetCreatorEntitlementResponse> {
    const response = await this.getCreatorEntitlementRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your experience API keys, newest first (never the secret). ?includeRevoked=true for the history; ?experienceId= for the keys that reach one game (a game\'s own keys are narrowed to it alone). Cursor-paged: pass pagination.nextCursor back as ?cursor=.
   */
  async listCreatorExperienceKeysRaw(requestParameters: ListCreatorExperienceKeysRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorExperienceKeysResponse>> {
    const queryParameters: any = {};

    if (requestParameters.includeRevoked !== undefined) {
      queryParameters['includeRevoked'] = requestParameters.includeRevoked;
    }

    if (requestParameters.experienceId !== undefined) {
      queryParameters['experienceId'] = requestParameters.experienceId;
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
      path: `/v1/creator/experience-keys`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorExperienceKeysResponseFromJSON(jsonValue));
  }

  /**
   * Your experience API keys, newest first (never the secret). ?includeRevoked=true for the history; ?experienceId= for the keys that reach one game (a game\'s own keys are narrowed to it alone). Cursor-paged: pass pagination.nextCursor back as ?cursor=.
   */
  async listCreatorExperienceKeys(requestParameters: ListCreatorExperienceKeysRequest = {}, initOverrides?: RequestInit): Promise<ListCreatorExperienceKeysResponse> {
    const response = await this.listCreatorExperienceKeysRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
