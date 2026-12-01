import * as runtime from '../runtime.ts';
import {
  CreateStoreSettingCopyRequest,
  CreateStoreSettingCopyRequestFromJSON,
  CreateStoreSettingCopyRequestToJSON,
  CreateStoreSettingCopyResponse,
  CreateStoreSettingCopyResponseFromJSON,
  CreateStoreSettingCopyResponseToJSON,
  CreateStoreSettingImportRequest,
  CreateStoreSettingImportRequestFromJSON,
  CreateStoreSettingImportRequestToJSON,
  CreateStoreSettingImportResponse,
  CreateStoreSettingImportResponseFromJSON,
  CreateStoreSettingImportResponseToJSON,
  GetStoreSettingExportResponse,
  GetStoreSettingExportResponseFromJSON,
  GetStoreSettingExportResponseToJSON,
} from '../models/index.ts';

export interface CreateStoreSettingCopyOperationRequest {
  createStoreSettingCopyRequest: CreateStoreSettingCopyRequest;
}

export interface CreateStoreSettingImportOperationRequest {
  createStoreSettingImportRequest: CreateStoreSettingImportRequest;
}

export interface CreateStoreSettingImportPreviewRequest {
  createStoreSettingImportRequest: CreateStoreSettingImportRequest;
}

export interface GetStoreSettingCopyPreviewRequest {
  fromStorefrontId: string;
  toStorefrontIds: string;
  families?: string;
  mode?: GetStoreSettingCopyPreviewModeEnum;
}

export interface GetStoreSettingExportRequest {
  storefrontId: string;
  families?: string;
}

export class StoreSettingsApi extends runtime.BaseAPI {

  /**
   * Copy settings (policies, shipping, listing defaults, product feeds, …) from one of your stores to others.
   */
  async createStoreSettingCopyRaw(requestParameters: CreateStoreSettingCopyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStoreSettingCopyResponse>> {
    if (requestParameters.createStoreSettingCopyRequest === null || requestParameters.createStoreSettingCopyRequest === undefined) {
      throw new runtime.RequiredError('createStoreSettingCopyRequest','Required parameter requestParameters.createStoreSettingCopyRequest was null or undefined when calling createStoreSettingCopy.');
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
      path: `/v1/store-settings/copy`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStoreSettingCopyRequestToJSON(requestParameters.createStoreSettingCopyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStoreSettingCopyResponseFromJSON(jsonValue));
  }

  /**
   * Copy settings (policies, shipping, listing defaults, product feeds, …) from one of your stores to others.
   */
  async createStoreSettingCopy(requestParameters: CreateStoreSettingCopyOperationRequest, initOverrides?: RequestInit): Promise<CreateStoreSettingCopyResponse> {
    const response = await this.createStoreSettingCopyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Import a settings file (from the export) into one of your stores.
   */
  async createStoreSettingImportRaw(requestParameters: CreateStoreSettingImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStoreSettingImportResponse>> {
    if (requestParameters.createStoreSettingImportRequest === null || requestParameters.createStoreSettingImportRequest === undefined) {
      throw new runtime.RequiredError('createStoreSettingImportRequest','Required parameter requestParameters.createStoreSettingImportRequest was null or undefined when calling createStoreSettingImport.');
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
      path: `/v1/store-settings/import`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStoreSettingImportRequestToJSON(requestParameters.createStoreSettingImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStoreSettingImportResponseFromJSON(jsonValue));
  }

  /**
   * Import a settings file (from the export) into one of your stores.
   */
  async createStoreSettingImport(requestParameters: CreateStoreSettingImportOperationRequest, initOverrides?: RequestInit): Promise<CreateStoreSettingImportResponse> {
    const response = await this.createStoreSettingImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Preview importing a settings file into one of your stores: per group, rows to add, overwrite, skip and remove.
   */
  async createStoreSettingImportPreviewRaw(requestParameters: CreateStoreSettingImportPreviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStoreSettingImportResponse>> {
    if (requestParameters.createStoreSettingImportRequest === null || requestParameters.createStoreSettingImportRequest === undefined) {
      throw new runtime.RequiredError('createStoreSettingImportRequest','Required parameter requestParameters.createStoreSettingImportRequest was null or undefined when calling createStoreSettingImportPreview.');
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
      path: `/v1/store-settings/import/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStoreSettingImportRequestToJSON(requestParameters.createStoreSettingImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStoreSettingImportResponseFromJSON(jsonValue));
  }

  /**
   * Preview importing a settings file into one of your stores: per group, rows to add, overwrite, skip and remove.
   */
  async createStoreSettingImportPreview(requestParameters: CreateStoreSettingImportPreviewRequest, initOverrides?: RequestInit): Promise<CreateStoreSettingImportResponse> {
    const response = await this.createStoreSettingImportPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Preview copying settings from one of your stores to others: per store and group, rows to add, overwrite, skip and remove.
   */
  async getStoreSettingCopyPreviewRaw(requestParameters: GetStoreSettingCopyPreviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStoreSettingCopyResponse>> {
    if (requestParameters.fromStorefrontId === null || requestParameters.fromStorefrontId === undefined) {
      throw new runtime.RequiredError('fromStorefrontId','Required parameter requestParameters.fromStorefrontId was null or undefined when calling getStoreSettingCopyPreview.');
    }

    if (requestParameters.toStorefrontIds === null || requestParameters.toStorefrontIds === undefined) {
      throw new runtime.RequiredError('toStorefrontIds','Required parameter requestParameters.toStorefrontIds was null or undefined when calling getStoreSettingCopyPreview.');
    }

    const queryParameters: any = {};

    if (requestParameters.fromStorefrontId !== undefined) {
      queryParameters['fromStorefrontId'] = requestParameters.fromStorefrontId;
    }

    if (requestParameters.toStorefrontIds !== undefined) {
      queryParameters['toStorefrontIds'] = requestParameters.toStorefrontIds;
    }

    if (requestParameters.families !== undefined) {
      queryParameters['families'] = requestParameters.families;
    }

    if (requestParameters.mode !== undefined) {
      queryParameters['mode'] = requestParameters.mode;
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
      path: `/v1/store-settings/copy/preview`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStoreSettingCopyResponseFromJSON(jsonValue));
  }

  /**
   * Preview copying settings from one of your stores to others: per store and group, rows to add, overwrite, skip and remove.
   */
  async getStoreSettingCopyPreview(requestParameters: GetStoreSettingCopyPreviewRequest, initOverrides?: RequestInit): Promise<CreateStoreSettingCopyResponse> {
    const response = await this.getStoreSettingCopyPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Export one of your stores’ settings (policies, shipping, listing defaults, product feeds, …) as a JSON file.
   */
  async getStoreSettingExportRaw(requestParameters: GetStoreSettingExportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStoreSettingExportResponse>> {
    if (requestParameters.storefrontId === null || requestParameters.storefrontId === undefined) {
      throw new runtime.RequiredError('storefrontId','Required parameter requestParameters.storefrontId was null or undefined when calling getStoreSettingExport.');
    }

    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
    }

    if (requestParameters.families !== undefined) {
      queryParameters['families'] = requestParameters.families;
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
      path: `/v1/store-settings/export`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStoreSettingExportResponseFromJSON(jsonValue));
  }

  /**
   * Export one of your stores’ settings (policies, shipping, listing defaults, product feeds, …) as a JSON file.
   */
  async getStoreSettingExport(requestParameters: GetStoreSettingExportRequest, initOverrides?: RequestInit): Promise<GetStoreSettingExportResponse> {
    const response = await this.getStoreSettingExportRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetStoreSettingCopyPreviewModeEnum {
  Merge = 'merge',
  Replace = 'replace'
}
