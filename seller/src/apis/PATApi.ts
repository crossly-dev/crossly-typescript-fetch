import * as runtime from '../runtime.ts';
import {
  CreatePatRequest,
  CreatePatRequestFromJSON,
  CreatePatRequestToJSON,
  CreatePatResponse,
  CreatePatResponseFromJSON,
  CreatePatResponseToJSON,
  GetPatScopeResponse,
  GetPatScopeResponseFromJSON,
  GetPatScopeResponseToJSON,
  ListPatResponse,
  ListPatResponseFromJSON,
  ListPatResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
} from '../models/index.ts';

export interface CreatePatOperationRequest {
  createPatRequest: CreatePatRequest;
}

export interface DeletePatRequest {
  id: string;
}

export class PATApi extends runtime.BaseAPI {

  /**
   * Mint a new PAT. Full token returned ONCE — store it on the client.
   */
  async createPatRaw(requestParameters: CreatePatOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePatResponse>> {
    if (requestParameters.createPatRequest === null || requestParameters.createPatRequest === undefined) {
      throw new runtime.RequiredError('createPatRequest','Required parameter requestParameters.createPatRequest was null or undefined when calling createPat.');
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
      path: `/v1/pat`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePatRequestToJSON(requestParameters.createPatRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePatResponseFromJSON(jsonValue));
  }

  /**
   * Mint a new PAT. Full token returned ONCE — store it on the client.
   */
  async createPat(requestParameters: CreatePatOperationRequest, initOverrides?: RequestInit): Promise<CreatePatResponse> {
    const response = await this.createPatRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revoke a PAT by id.
   */
  async deletePatRaw(requestParameters: DeletePatRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deletePat.');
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
      path: `/v1/pat/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Revoke a PAT by id.
   */
  async deletePat(requestParameters: DeletePatRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deletePatRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the canonical scope catalog.
   */
  async getPatScopeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPatScopeResponse>> {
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
      path: `/v1/pat/scopes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPatScopeResponseFromJSON(jsonValue));
  }

  /**
   * List the canonical scope catalog.
   */
  async getPatScope(initOverrides?: RequestInit): Promise<GetPatScopeResponse> {
    const response = await this.getPatScopeRaw(initOverrides);
    return await response.value();
  }

  /**
   * List the caller\'s PATs (preview only). Optional: q (name or prefix), scope, lastUsed (7d|30d|90d|never|stale), status (active|expired|revoked|all), page, pageSize.
   */
  async listPatRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPatResponse>> {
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
      path: `/v1/pat`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPatResponseFromJSON(jsonValue));
  }

  /**
   * List the caller\'s PATs (preview only). Optional: q (name or prefix), scope, lastUsed (7d|30d|90d|never|stale), status (active|expired|revoked|all), page, pageSize.
   */
  async listPat(initOverrides?: RequestInit): Promise<ListPatResponse> {
    const response = await this.listPatRaw(initOverrides);
    return await response.value();
  }

}
