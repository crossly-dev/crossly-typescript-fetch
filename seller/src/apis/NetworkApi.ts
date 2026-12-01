import * as runtime from '../runtime.ts';
import {
  CreateNetworkPoolResponse,
  CreateNetworkPoolResponseFromJSON,
  CreateNetworkPoolResponseToJSON,
  GetNetworkPoolResponse,
  GetNetworkPoolResponseFromJSON,
  GetNetworkPoolResponseToJSON,
  GetNetworkPoolSizeResponse,
  GetNetworkPoolSizeResponseFromJSON,
  GetNetworkPoolSizeResponseToJSON,
  ListNetworkPoolLogResponse,
  ListNetworkPoolLogResponseFromJSON,
  ListNetworkPoolLogResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  UpdateNetworkPoolRequest,
  UpdateNetworkPoolRequestFromJSON,
  UpdateNetworkPoolRequestToJSON,
} from '../models/index.ts';

export interface ListNetworkPoolLogRequest {
  limit?: number;
}

export interface UpdateNetworkPoolOperationRequest {
  updateNetworkPoolRequest: UpdateNetworkPoolRequest;
}

export class NetworkApi extends runtime.BaseAPI {

  /**
   * Join the Crossly Network reciprocal engagement pool.
   */
  async createNetworkPoolRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateNetworkPoolResponse>> {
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
      path: `/v1/network/pool`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateNetworkPoolResponseFromJSON(jsonValue));
  }

  /**
   * Join the Crossly Network reciprocal engagement pool.
   */
  async createNetworkPool(initOverrides?: RequestInit): Promise<CreateNetworkPoolResponse> {
    const response = await this.createNetworkPoolRaw(initOverrides);
    return await response.value();
  }

  /**
   * Leave the Crossly Network pool.
   */
  async deleteNetworkPoolRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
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
      path: `/v1/network/pool`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Leave the Crossly Network pool.
   */
  async deleteNetworkPool(initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteNetworkPoolRaw(initOverrides);
    return await response.value();
  }

  /**
   * The seller\'s Crossly Network pool membership row.
   */
  async getNetworkPoolRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetNetworkPoolResponse>> {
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
      path: `/v1/network/pool`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetNetworkPoolResponseFromJSON(jsonValue));
  }

  /**
   * The seller\'s Crossly Network pool membership row.
   */
  async getNetworkPool(initOverrides?: RequestInit): Promise<GetNetworkPoolResponse> {
    const response = await this.getNetworkPoolRaw(initOverrides);
    return await response.value();
  }

  /**
   * Total members in the Crossly Network pool.
   */
  async getNetworkPoolSizeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetNetworkPoolSizeResponse>> {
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
      path: `/v1/network/pool/size`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetNetworkPoolSizeResponseFromJSON(jsonValue));
  }

  /**
   * Total members in the Crossly Network pool.
   */
  async getNetworkPoolSize(initOverrides?: RequestInit): Promise<GetNetworkPoolSizeResponse> {
    const response = await this.getNetworkPoolSizeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Recent engagement history — both sent and received.
   */
  async listNetworkPoolLogRaw(requestParameters: ListNetworkPoolLogRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListNetworkPoolLogResponse>> {
    const queryParameters: any = {};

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
      path: `/v1/network/pool/log`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListNetworkPoolLogResponseFromJSON(jsonValue));
  }

  /**
   * Recent engagement history — both sent and received.
   */
  async listNetworkPoolLog(requestParameters: ListNetworkPoolLogRequest = {}, initOverrides?: RequestInit): Promise<ListNetworkPoolLogResponse> {
    const response = await this.listNetworkPoolLogRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update per-action toggles + platforms on pool membership.
   */
  async updateNetworkPoolRaw(requestParameters: UpdateNetworkPoolOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.updateNetworkPoolRequest === null || requestParameters.updateNetworkPoolRequest === undefined) {
      throw new runtime.RequiredError('updateNetworkPoolRequest','Required parameter requestParameters.updateNetworkPoolRequest was null or undefined when calling updateNetworkPool.');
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
      path: `/v1/network/pool`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateNetworkPoolRequestToJSON(requestParameters.updateNetworkPoolRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Update per-action toggles + platforms on pool membership.
   */
  async updateNetworkPool(requestParameters: UpdateNetworkPoolOperationRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.updateNetworkPoolRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
