import * as runtime from '../runtime.ts';
import {
  CreateMobilePushTokenRequest,
  CreateMobilePushTokenRequestFromJSON,
  CreateMobilePushTokenRequestToJSON,
  DeleteMobilePushTokenResponse,
  DeleteMobilePushTokenResponseFromJSON,
  DeleteMobilePushTokenResponseToJSON,
  ListMobilePushTokensResponse,
  ListMobilePushTokensResponseFromJSON,
  ListMobilePushTokensResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
} from '../models/index.ts';

export interface CreateMobilePushTokenOperationRequest {
  createMobilePushTokenRequest: CreateMobilePushTokenRequest;
}

export class MobileApi extends runtime.BaseAPI {

  /**
   * Fire a no-op test push to this user\'s devices.
   */
  async createMobilePushTestRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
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
      path: `/v1/mobile/push-test`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Fire a no-op test push to this user\'s devices.
   */
  async createMobilePushTest(initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createMobilePushTestRaw(initOverrides);
    return await response.value();
  }

  /**
   * Register an Expo push token for this user.
   */
  async createMobilePushTokenRaw(requestParameters: CreateMobilePushTokenOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.createMobilePushTokenRequest === null || requestParameters.createMobilePushTokenRequest === undefined) {
      throw new runtime.RequiredError('createMobilePushTokenRequest','Required parameter requestParameters.createMobilePushTokenRequest was null or undefined when calling createMobilePushToken.');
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
      path: `/v1/mobile/push-token`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMobilePushTokenRequestToJSON(requestParameters.createMobilePushTokenRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Register an Expo push token for this user.
   */
  async createMobilePushToken(requestParameters: CreateMobilePushTokenOperationRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createMobilePushTokenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Clear ALL registered push tokens for this user.
   */
  async deleteMobilePushTokenRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteMobilePushTokenResponse>> {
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
      path: `/v1/mobile/push-tokens`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteMobilePushTokenResponseFromJSON(jsonValue));
  }

  /**
   * Clear ALL registered push tokens for this user.
   */
  async deleteMobilePushToken(initOverrides?: RequestInit): Promise<DeleteMobilePushTokenResponse> {
    const response = await this.deleteMobilePushTokenRaw(initOverrides);
    return await response.value();
  }

  /**
   * List registered Expo push tokens (masked).
   */
  async listMobilePushTokensRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMobilePushTokensResponse>> {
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
      path: `/v1/mobile/push-tokens`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMobilePushTokensResponseFromJSON(jsonValue));
  }

  /**
   * List registered Expo push tokens (masked).
   */
  async listMobilePushTokens(initOverrides?: RequestInit): Promise<ListMobilePushTokensResponse> {
    const response = await this.listMobilePushTokensRaw(initOverrides);
    return await response.value();
  }

}
