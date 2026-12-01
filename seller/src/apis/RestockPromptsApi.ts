import * as runtime from '../runtime.ts';
import {
  CreateRestockPromptRepublishRequest,
  CreateRestockPromptRepublishRequestFromJSON,
  CreateRestockPromptRepublishRequestToJSON,
  CreateRestockPromptRepublishResponse,
  CreateRestockPromptRepublishResponseFromJSON,
  CreateRestockPromptRepublishResponseToJSON,
  GetRestockPromptSettingResponse,
  GetRestockPromptSettingResponseFromJSON,
  GetRestockPromptSettingResponseToJSON,
  ListRestockPromptsResponse,
  ListRestockPromptsResponseFromJSON,
  ListRestockPromptsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
} from '../models/index.ts';

export interface CreateRestockPromptDismissRequest {
  id: string;
}

export interface CreateRestockPromptRepublishOperationRequest {
  id: string;
  createRestockPromptRepublishRequest: CreateRestockPromptRepublishRequest;
}

export interface UpdateRestockPromptSettingRequest {
  getRestockPromptSettingResponse: GetRestockPromptSettingResponse;
}

export class RestockPromptsApi extends runtime.BaseAPI {

  /**
   * Dismiss a pending restock prompt.
   */
  async createRestockPromptDismissRaw(requestParameters: CreateRestockPromptDismissRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRestockPromptDismiss.');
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
      path: `/v1/restock-prompts/{id}/dismiss`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Dismiss a pending restock prompt.
   */
  async createRestockPromptDismiss(requestParameters: CreateRestockPromptDismissRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createRestockPromptDismissRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Republish a restock prompt to platforms.
   */
  async createRestockPromptRepublishRaw(requestParameters: CreateRestockPromptRepublishOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRestockPromptRepublishResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRestockPromptRepublish.');
    }

    if (requestParameters.createRestockPromptRepublishRequest === null || requestParameters.createRestockPromptRepublishRequest === undefined) {
      throw new runtime.RequiredError('createRestockPromptRepublishRequest','Required parameter requestParameters.createRestockPromptRepublishRequest was null or undefined when calling createRestockPromptRepublish.');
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
      path: `/v1/restock-prompts/{id}/republish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateRestockPromptRepublishRequestToJSON(requestParameters.createRestockPromptRepublishRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRestockPromptRepublishResponseFromJSON(jsonValue));
  }

  /**
   * Republish a restock prompt to platforms.
   */
  async createRestockPromptRepublish(requestParameters: CreateRestockPromptRepublishOperationRequest, initOverrides?: RequestInit): Promise<CreateRestockPromptRepublishResponse> {
    const response = await this.createRestockPromptRepublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * autoRepublish (default true): when an item that sold out comes back in stock, Crossly republishes it to the marketplaces it came off without asking. False: a restock prompt is raised instead. A listing the seller ended by hand is never republished automatically. The setting is per platform account now (GET /api/v1/channel-accounts/:accountId/settings → restock.autoRepublish); this reads true only while every account of the store has it on. Removed next release.
   * Deprecated: whether every platform account of the store republishes restocked items automatically.
   */
  async getRestockPromptSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetRestockPromptSettingResponse>> {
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
      path: `/v1/restock-prompts/settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetRestockPromptSettingResponseFromJSON(jsonValue));
  }

  /**
   * autoRepublish (default true): when an item that sold out comes back in stock, Crossly republishes it to the marketplaces it came off without asking. False: a restock prompt is raised instead. A listing the seller ended by hand is never republished automatically. The setting is per platform account now (GET /api/v1/channel-accounts/:accountId/settings → restock.autoRepublish); this reads true only while every account of the store has it on. Removed next release.
   * Deprecated: whether every platform account of the store republishes restocked items automatically.
   */
  async getRestockPromptSetting(initOverrides?: RequestInit): Promise<GetRestockPromptSettingResponse> {
    const response = await this.getRestockPromptSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * List pending restock prompts.
   */
  async listRestockPromptsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListRestockPromptsResponse>> {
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
      path: `/v1/restock-prompts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListRestockPromptsResponseFromJSON(jsonValue));
  }

  /**
   * List pending restock prompts.
   */
  async listRestockPrompts(initOverrides?: RequestInit): Promise<ListRestockPromptsResponse> {
    const response = await this.listRestockPromptsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: turn automatic republish on or off for every platform account of the store at once. Use PUT /api/v1/channel-accounts/:accountId/settings { autoRepublish } per account (removed next release).
   */
  async updateRestockPromptSettingRaw(requestParameters: UpdateRestockPromptSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetRestockPromptSettingResponse>> {
    if (requestParameters.getRestockPromptSettingResponse === null || requestParameters.getRestockPromptSettingResponse === undefined) {
      throw new runtime.RequiredError('getRestockPromptSettingResponse','Required parameter requestParameters.getRestockPromptSettingResponse was null or undefined when calling updateRestockPromptSetting.');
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
      path: `/v1/restock-prompts/settings`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: GetRestockPromptSettingResponseToJSON(requestParameters.getRestockPromptSettingResponse),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetRestockPromptSettingResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: turn automatic republish on or off for every platform account of the store at once. Use PUT /api/v1/channel-accounts/:accountId/settings { autoRepublish } per account (removed next release).
   */
  async updateRestockPromptSetting(requestParameters: UpdateRestockPromptSettingRequest, initOverrides?: RequestInit): Promise<GetRestockPromptSettingResponse> {
    const response = await this.updateRestockPromptSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
