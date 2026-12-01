import * as runtime from '../runtime.ts';
import {
  CreatePriceRulePreviewResponse,
  CreatePriceRulePreviewResponseFromJSON,
  CreatePriceRulePreviewResponseToJSON,
  ListPriceRulesItem,
  ListPriceRulesItemFromJSON,
  ListPriceRulesItemToJSON,
  ListPriceRulesResponse,
  ListPriceRulesResponseFromJSON,
  ListPriceRulesResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  UpdatePriceRuleByIdRequest,
  UpdatePriceRuleByIdRequestFromJSON,
  UpdatePriceRuleByIdRequestToJSON,
  UpdatePriceRuleRequest,
  UpdatePriceRuleRequestFromJSON,
  UpdatePriceRuleRequestToJSON,
} from '../models/index.ts';

export interface DeletePriceRuleRequest {
  id: string;
}

export interface ListPriceRulesRequest {
  platform?: string;
}

export interface UpdatePriceRuleOperationRequest {
  updatePriceRuleRequest: UpdatePriceRuleRequest;
}

export interface UpdatePriceRuleByIdOperationRequest {
  id: string;
  updatePriceRuleByIdRequest: UpdatePriceRuleByIdRequest;
}

export class PriceRulesApi extends runtime.BaseAPI {

  /**
   * Compute the price each marketplace would list a listing (or a price) at.
   */
  async createPriceRulePreviewRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePriceRulePreviewResponse>> {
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
      path: `/v1/price-rules/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePriceRulePreviewResponseFromJSON(jsonValue));
  }

  /**
   * Compute the price each marketplace would list a listing (or a price) at.
   */
  async createPriceRulePreview(initOverrides?: RequestInit): Promise<CreatePriceRulePreviewResponse> {
    const response = await this.createPriceRulePreviewRaw(initOverrides);
    return await response.value();
  }

  /**
   * Delete a price rule.
   */
  async deletePriceRuleRaw(requestParameters: DeletePriceRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deletePriceRule.');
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
      path: `/v1/price-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a price rule.
   */
  async deletePriceRule(requestParameters: DeletePriceRuleRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deletePriceRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the seller\'s per-channel price rules.
   */
  async listPriceRulesRaw(requestParameters: ListPriceRulesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPriceRulesResponse>> {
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
      path: `/v1/price-rules`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPriceRulesResponseFromJSON(jsonValue));
  }

  /**
   * List the seller\'s per-channel price rules.
   */
  async listPriceRules(requestParameters: ListPriceRulesRequest = {}, initOverrides?: RequestInit): Promise<ListPriceRulesResponse> {
    const response = await this.listPriceRulesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create or replace the price rule for a platform (and optional account / category).
   */
  async updatePriceRuleRaw(requestParameters: UpdatePriceRuleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPriceRulesItem>> {
    if (requestParameters.updatePriceRuleRequest === null || requestParameters.updatePriceRuleRequest === undefined) {
      throw new runtime.RequiredError('updatePriceRuleRequest','Required parameter requestParameters.updatePriceRuleRequest was null or undefined when calling updatePriceRule.');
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
      path: `/v1/price-rules`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdatePriceRuleRequestToJSON(requestParameters.updatePriceRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPriceRulesItemFromJSON(jsonValue));
  }

  /**
   * Create or replace the price rule for a platform (and optional account / category).
   */
  async updatePriceRule(requestParameters: UpdatePriceRuleOperationRequest, initOverrides?: RequestInit): Promise<ListPriceRulesItem> {
    const response = await this.updatePriceRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update a price rule.
   */
  async updatePriceRuleByIdRaw(requestParameters: UpdatePriceRuleByIdOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPriceRulesItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updatePriceRuleById.');
    }

    if (requestParameters.updatePriceRuleByIdRequest === null || requestParameters.updatePriceRuleByIdRequest === undefined) {
      throw new runtime.RequiredError('updatePriceRuleByIdRequest','Required parameter requestParameters.updatePriceRuleByIdRequest was null or undefined when calling updatePriceRuleById.');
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
      path: `/v1/price-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdatePriceRuleByIdRequestToJSON(requestParameters.updatePriceRuleByIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPriceRulesItemFromJSON(jsonValue));
  }

  /**
   * Update a price rule.
   */
  async updatePriceRuleById(requestParameters: UpdatePriceRuleByIdOperationRequest, initOverrides?: RequestInit): Promise<ListPriceRulesItem> {
    const response = await this.updatePriceRuleByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
