import * as runtime from '../runtime.ts';
import {
  CreateFieldRulePreviewRequest,
  CreateFieldRulePreviewRequestFromJSON,
  CreateFieldRulePreviewRequestToJSON,
  CreateFieldRulePreviewResponse,
  CreateFieldRulePreviewResponseFromJSON,
  CreateFieldRulePreviewResponseToJSON,
  CreateFieldRuleReorderRequest,
  CreateFieldRuleReorderRequestFromJSON,
  CreateFieldRuleReorderRequestToJSON,
  CreateFieldRuleRequest,
  CreateFieldRuleRequestFromJSON,
  CreateFieldRuleRequestToJSON,
  ListFieldRulesItem,
  ListFieldRulesItemFromJSON,
  ListFieldRulesItemToJSON,
  ListFieldRulesResponse,
  ListFieldRulesResponseFromJSON,
  ListFieldRulesResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  UpdateFieldRuleRequest,
  UpdateFieldRuleRequestFromJSON,
  UpdateFieldRuleRequestToJSON,
} from '../models/index.ts';

export interface CreateFieldRuleOperationRequest {
  createFieldRuleRequest: CreateFieldRuleRequest;
}

export interface CreateFieldRulePreviewOperationRequest {
  createFieldRulePreviewRequest: CreateFieldRulePreviewRequest;
}

export interface CreateFieldRuleReorderOperationRequest {
  createFieldRuleReorderRequest: CreateFieldRuleReorderRequest;
}

export interface DeleteFieldRuleRequest {
  id: string;
}

export interface GetFieldRuleRequest {
  id: string;
}

export interface ListFieldRulesRequest {
  platform?: string;
}

export interface UpdateFieldRuleOperationRequest {
  id: string;
  updateFieldRuleRequest: UpdateFieldRuleRequest;
}

export class FieldRulesApi extends runtime.BaseAPI {

  /**
   * Create a per-channel field rule.
   */
  async createFieldRuleRaw(requestParameters: CreateFieldRuleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListFieldRulesItem>> {
    if (requestParameters.createFieldRuleRequest === null || requestParameters.createFieldRuleRequest === undefined) {
      throw new runtime.RequiredError('createFieldRuleRequest','Required parameter requestParameters.createFieldRuleRequest was null or undefined when calling createFieldRule.');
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
      path: `/v1/field-rules`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFieldRuleRequestToJSON(requestParameters.createFieldRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListFieldRulesItemFromJSON(jsonValue));
  }

  /**
   * Create a per-channel field rule.
   */
  async createFieldRule(requestParameters: CreateFieldRuleOperationRequest, initOverrides?: RequestInit): Promise<ListFieldRulesItem> {
    const response = await this.createFieldRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Preview field-rule output for a listing on one channel.
   */
  async createFieldRulePreviewRaw(requestParameters: CreateFieldRulePreviewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFieldRulePreviewResponse>> {
    if (requestParameters.createFieldRulePreviewRequest === null || requestParameters.createFieldRulePreviewRequest === undefined) {
      throw new runtime.RequiredError('createFieldRulePreviewRequest','Required parameter requestParameters.createFieldRulePreviewRequest was null or undefined when calling createFieldRulePreview.');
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
      path: `/v1/field-rules/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFieldRulePreviewRequestToJSON(requestParameters.createFieldRulePreviewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFieldRulePreviewResponseFromJSON(jsonValue));
  }

  /**
   * Preview field-rule output for a listing on one channel.
   */
  async createFieldRulePreview(requestParameters: CreateFieldRulePreviewOperationRequest, initOverrides?: RequestInit): Promise<CreateFieldRulePreviewResponse> {
    const response = await this.createFieldRulePreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the run order of several field rules.
   */
  async createFieldRuleReorderRaw(requestParameters: CreateFieldRuleReorderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.createFieldRuleReorderRequest === null || requestParameters.createFieldRuleReorderRequest === undefined) {
      throw new runtime.RequiredError('createFieldRuleReorderRequest','Required parameter requestParameters.createFieldRuleReorderRequest was null or undefined when calling createFieldRuleReorder.');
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
      path: `/v1/field-rules/reorder`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFieldRuleReorderRequestToJSON(requestParameters.createFieldRuleReorderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Set the run order of several field rules.
   */
  async createFieldRuleReorder(requestParameters: CreateFieldRuleReorderOperationRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createFieldRuleReorderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a field rule.
   */
  async deleteFieldRuleRaw(requestParameters: DeleteFieldRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteFieldRule.');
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
      path: `/v1/field-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a field rule.
   */
  async deleteFieldRule(requestParameters: DeleteFieldRuleRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteFieldRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one field rule.
   */
  async getFieldRuleRaw(requestParameters: GetFieldRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListFieldRulesItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getFieldRule.');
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
      path: `/v1/field-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListFieldRulesItemFromJSON(jsonValue));
  }

  /**
   * Get one field rule.
   */
  async getFieldRule(requestParameters: GetFieldRuleRequest, initOverrides?: RequestInit): Promise<ListFieldRulesItem> {
    const response = await this.getFieldRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the seller\'s per-channel field rules.
   */
  async listFieldRulesRaw(requestParameters: ListFieldRulesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListFieldRulesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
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
      path: `/v1/field-rules`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListFieldRulesResponseFromJSON(jsonValue));
  }

  /**
   * List the seller\'s per-channel field rules.
   */
  async listFieldRules(requestParameters: ListFieldRulesRequest = {}, initOverrides?: RequestInit): Promise<ListFieldRulesResponse> {
    const response = await this.listFieldRulesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update a field rule.
   */
  async updateFieldRuleRaw(requestParameters: UpdateFieldRuleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListFieldRulesItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateFieldRule.');
    }

    if (requestParameters.updateFieldRuleRequest === null || requestParameters.updateFieldRuleRequest === undefined) {
      throw new runtime.RequiredError('updateFieldRuleRequest','Required parameter requestParameters.updateFieldRuleRequest was null or undefined when calling updateFieldRule.');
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
      path: `/v1/field-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateFieldRuleRequestToJSON(requestParameters.updateFieldRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListFieldRulesItemFromJSON(jsonValue));
  }

  /**
   * Update a field rule.
   */
  async updateFieldRule(requestParameters: UpdateFieldRuleOperationRequest, initOverrides?: RequestInit): Promise<ListFieldRulesItem> {
    const response = await this.updateFieldRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
