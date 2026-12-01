import * as runtime from '../runtime.ts';
import {
  CreateSkuPresetPreviewRequest,
  CreateSkuPresetPreviewRequestFromJSON,
  CreateSkuPresetPreviewRequestToJSON,
  CreateSkuPresetPreviewResponse,
  CreateSkuPresetPreviewResponseFromJSON,
  CreateSkuPresetPreviewResponseToJSON,
  CreateSkuPresetRequest,
  CreateSkuPresetRequestFromJSON,
  CreateSkuPresetRequestToJSON,
  DeleteSkuPresetResponse,
  DeleteSkuPresetResponseFromJSON,
  DeleteSkuPresetResponseToJSON,
  ListSkuPresetsItem,
  ListSkuPresetsItemFromJSON,
  ListSkuPresetsItemToJSON,
  ListSkuPresetsResponse,
  ListSkuPresetsResponseFromJSON,
  ListSkuPresetsResponseToJSON,
  UpdateSkuPresetDefaultRequest,
  UpdateSkuPresetDefaultRequestFromJSON,
  UpdateSkuPresetDefaultRequestToJSON,
  UpdateSkuPresetDefaultResponse,
  UpdateSkuPresetDefaultResponseFromJSON,
  UpdateSkuPresetDefaultResponseToJSON,
  UpdateSkuPresetRequest,
  UpdateSkuPresetRequestFromJSON,
  UpdateSkuPresetRequestToJSON,
} from '../models/index.ts';

export interface CreateSkuPresetOperationRequest {
  createSkuPresetRequest: CreateSkuPresetRequest;
}

export interface CreateSkuPresetPreviewOperationRequest {
  createSkuPresetPreviewRequest: CreateSkuPresetPreviewRequest;
}

export interface DeleteSkuPresetRequest {
  id: string;
}

export interface GetSkuPresetRequest {
  id: string;
}

export interface UpdateSkuPresetOperationRequest {
  id: string;
  updateSkuPresetRequest: UpdateSkuPresetRequest;
}

export interface UpdateSkuPresetDefaultOperationRequest {
  updateSkuPresetDefaultRequest: UpdateSkuPresetDefaultRequest;
}

export class SkuPresetsApi extends runtime.BaseAPI {

  /**
   * Create a named SKU preset in the store (optionally the default).
   */
  async createSkuPresetRaw(requestParameters: CreateSkuPresetOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSkuPresetsItem>> {
    if (requestParameters.createSkuPresetRequest === null || requestParameters.createSkuPresetRequest === undefined) {
      throw new runtime.RequiredError('createSkuPresetRequest','Required parameter requestParameters.createSkuPresetRequest was null or undefined when calling createSkuPreset.');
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
      path: `/v1/sku-presets`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSkuPresetRequestToJSON(requestParameters.createSkuPresetRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSkuPresetsItemFromJSON(jsonValue));
  }

  /**
   * Create a named SKU preset in the store (optionally the default).
   */
  async createSkuPreset(requestParameters: CreateSkuPresetOperationRequest, initOverrides?: RequestInit): Promise<ListSkuPresetsItem> {
    const response = await this.createSkuPresetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Generate a SKU from a saved preset (presetId) or an unsaved template, for the given listing fields (or a sample listing when fields is omitted). Nothing is written.
   */
  async createSkuPresetPreviewRaw(requestParameters: CreateSkuPresetPreviewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSkuPresetPreviewResponse>> {
    if (requestParameters.createSkuPresetPreviewRequest === null || requestParameters.createSkuPresetPreviewRequest === undefined) {
      throw new runtime.RequiredError('createSkuPresetPreviewRequest','Required parameter requestParameters.createSkuPresetPreviewRequest was null or undefined when calling createSkuPresetPreview.');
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
      path: `/v1/sku-presets/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSkuPresetPreviewRequestToJSON(requestParameters.createSkuPresetPreviewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSkuPresetPreviewResponseFromJSON(jsonValue));
  }

  /**
   * Generate a SKU from a saved preset (presetId) or an unsaved template, for the given listing fields (or a sample listing when fields is omitted). Nothing is written.
   */
  async createSkuPresetPreview(requestParameters: CreateSkuPresetPreviewOperationRequest, initOverrides?: RequestInit): Promise<CreateSkuPresetPreviewResponse> {
    const response = await this.createSkuPresetPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a SKU preset of the store.
   */
  async deleteSkuPresetRaw(requestParameters: DeleteSkuPresetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSkuPresetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteSkuPreset.');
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
      path: `/v1/sku-presets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSkuPresetResponseFromJSON(jsonValue));
  }

  /**
   * Delete a SKU preset of the store.
   */
  async deleteSkuPreset(requestParameters: DeleteSkuPresetRequest, initOverrides?: RequestInit): Promise<DeleteSkuPresetResponse> {
    const response = await this.deleteSkuPresetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one SKU preset of the store.
   */
  async getSkuPresetRaw(requestParameters: GetSkuPresetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSkuPresetsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getSkuPreset.');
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
      path: `/v1/sku-presets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSkuPresetsItemFromJSON(jsonValue));
  }

  /**
   * Get one SKU preset of the store.
   */
  async getSkuPreset(requestParameters: GetSkuPresetRequest, initOverrides?: RequestInit): Promise<ListSkuPresetsItem> {
    const response = await this.getSkuPresetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the store\'s SKU presets, which one is the default, and the template new listings auto-fill their SKU from (meta.autoFill).
   */
  async listSkuPresetsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSkuPresetsResponse>> {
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
      path: `/v1/sku-presets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSkuPresetsResponseFromJSON(jsonValue));
  }

  /**
   * List the store\'s SKU presets, which one is the default, and the template new listings auto-fill their SKU from (meta.autoFill).
   */
  async listSkuPresets(initOverrides?: RequestInit): Promise<ListSkuPresetsResponse> {
    const response = await this.listSkuPresetsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Rename a SKU preset, change its template, or make it the store\'s default.
   */
  async updateSkuPresetRaw(requestParameters: UpdateSkuPresetOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSkuPresetsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateSkuPreset.');
    }

    if (requestParameters.updateSkuPresetRequest === null || requestParameters.updateSkuPresetRequest === undefined) {
      throw new runtime.RequiredError('updateSkuPresetRequest','Required parameter requestParameters.updateSkuPresetRequest was null or undefined when calling updateSkuPreset.');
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
      path: `/v1/sku-presets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSkuPresetRequestToJSON(requestParameters.updateSkuPresetRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSkuPresetsItemFromJSON(jsonValue));
  }

  /**
   * Rename a SKU preset, change its template, or make it the store\'s default.
   */
  async updateSkuPreset(requestParameters: UpdateSkuPresetOperationRequest, initOverrides?: RequestInit): Promise<ListSkuPresetsItem> {
    const response = await this.updateSkuPresetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Choose the store\'s default SKU preset, which auto-fills the SKU of new listings created without one. presetId null clears it (manual SKUs).
   */
  async updateSkuPresetDefaultRaw(requestParameters: UpdateSkuPresetDefaultOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateSkuPresetDefaultResponse>> {
    if (requestParameters.updateSkuPresetDefaultRequest === null || requestParameters.updateSkuPresetDefaultRequest === undefined) {
      throw new runtime.RequiredError('updateSkuPresetDefaultRequest','Required parameter requestParameters.updateSkuPresetDefaultRequest was null or undefined when calling updateSkuPresetDefault.');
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
      path: `/v1/sku-presets/default`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSkuPresetDefaultRequestToJSON(requestParameters.updateSkuPresetDefaultRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateSkuPresetDefaultResponseFromJSON(jsonValue));
  }

  /**
   * Choose the store\'s default SKU preset, which auto-fills the SKU of new listings created without one. presetId null clears it (manual SKUs).
   */
  async updateSkuPresetDefault(requestParameters: UpdateSkuPresetDefaultOperationRequest, initOverrides?: RequestInit): Promise<UpdateSkuPresetDefaultResponse> {
    const response = await this.updateSkuPresetDefaultRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
