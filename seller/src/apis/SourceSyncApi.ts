import * as runtime from '../runtime.ts';
import {
  CreateSourceSyncSyncResponse,
  CreateSourceSyncSyncResponseFromJSON,
  CreateSourceSyncSyncResponseToJSON,
  GetSourceSyncLocationResponse,
  GetSourceSyncLocationResponseFromJSON,
  GetSourceSyncLocationResponseToJSON,
  ListSourceSyncEventsResponse,
  ListSourceSyncEventsResponseFromJSON,
  ListSourceSyncEventsResponseToJSON,
  ListSourceSyncItem,
  ListSourceSyncItemFromJSON,
  ListSourceSyncItemToJSON,
  ListSourceSyncResponse,
  ListSourceSyncResponseFromJSON,
  ListSourceSyncResponseToJSON,
  UpdateSourceSyncLocationRequest,
  UpdateSourceSyncLocationRequestFromJSON,
  UpdateSourceSyncLocationRequestToJSON,
  UpdateSourceSyncRequest,
  UpdateSourceSyncRequestFromJSON,
  UpdateSourceSyncRequestToJSON,
} from '../models/index.ts';

export interface CreateSourceSyncSyncRequest {
  platform: CreateSourceSyncSyncPlatformEnum;
}

export interface GetSourceSyncLocationRequest {
  platform: GetSourceSyncLocationPlatformEnum;
}

export interface ListSourceSyncEventsRequest {
  platform?: ListSourceSyncEventsPlatformEnum;
  limit?: number;
}

export interface UpdateSourceSyncOperationRequest {
  platform: UpdateSourceSyncPlatformEnum;
  updateSourceSyncRequest?: UpdateSourceSyncRequest;
}

export interface UpdateSourceSyncLocationOperationRequest {
  platform: UpdateSourceSyncLocationPlatformEnum;
  updateSourceSyncLocationRequest: UpdateSourceSyncLocationRequest;
}

export class SourceSyncApi extends runtime.BaseAPI {

  /**
   * Reconcile a store now: re-read its whole catalogue and apply every change (runs in the background; 202).
   */
  async createSourceSyncSyncRaw(requestParameters: CreateSourceSyncSyncRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSourceSyncSyncResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createSourceSyncSync.');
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
      path: `/v1/source-sync/{platform}/sync`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSourceSyncSyncResponseFromJSON(jsonValue));
  }

  /**
   * Reconcile a store now: re-read its whole catalogue and apply every change (runs in the background; 202).
   */
  async createSourceSyncSync(requestParameters: CreateSourceSyncSyncRequest, initOverrides?: RequestInit): Promise<CreateSourceSyncSyncResponse> {
    const response = await this.createSourceSyncSyncRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * POS only (lightspeed_r, lightspeed_x, square): the shops/outlets/locations on the account and which one Crossly syncs stock and sales with.
   */
  async getSourceSyncLocationRaw(requestParameters: GetSourceSyncLocationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSourceSyncLocationResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getSourceSyncLocation.');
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
      path: `/v1/source-sync/{platform}/locations`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSourceSyncLocationResponseFromJSON(jsonValue));
  }

  /**
   * POS only (lightspeed_r, lightspeed_x, square): the shops/outlets/locations on the account and which one Crossly syncs stock and sales with.
   */
  async getSourceSyncLocation(requestParameters: GetSourceSyncLocationRequest, initOverrides?: RequestInit): Promise<GetSourceSyncLocationResponse> {
    const response = await this.getSourceSyncLocationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List source-capable stores with their continuous-sync settings and status.
   */
  async listSourceSyncRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSourceSyncResponse>> {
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
      path: `/v1/source-sync`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSourceSyncResponseFromJSON(jsonValue));
  }

  /**
   * List source-capable stores with their continuous-sync settings and status.
   */
  async listSourceSync(initOverrides?: RequestInit): Promise<ListSourceSyncResponse> {
    const response = await this.listSourceSyncRaw(initOverrides);
    return await response.value();
  }

  /**
   * Recent source-sync activity: each webhook delivery and reconcile change, with its outcome.
   */
  async listSourceSyncEventsRaw(requestParameters: ListSourceSyncEventsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSourceSyncEventsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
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
      path: `/v1/source-sync/events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSourceSyncEventsResponseFromJSON(jsonValue));
  }

  /**
   * Recent source-sync activity: each webhook delivery and reconcile change, with its outcome.
   */
  async listSourceSyncEvents(requestParameters: ListSourceSyncEventsRequest = {}, initOverrides?: RequestInit): Promise<ListSourceSyncEventsResponse> {
    const response = await this.listSourceSyncEventsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update a store\'s source-sync settings: on/off, source-owned fields, deletion handling, auto-export channels.
   */
  async updateSourceSyncRaw(requestParameters: UpdateSourceSyncOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSourceSyncItem>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling updateSourceSync.');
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
      path: `/v1/source-sync/{platform}`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSourceSyncRequestToJSON(requestParameters.updateSourceSyncRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSourceSyncItemFromJSON(jsonValue));
  }

  /**
   * Update a store\'s source-sync settings: on/off, source-owned fields, deletion handling, auto-export channels.
   */
  async updateSourceSync(requestParameters: UpdateSourceSyncOperationRequest, initOverrides?: RequestInit): Promise<ListSourceSyncItem> {
    const response = await this.updateSourceSyncRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * POS only: choose the shop (R-Series) / outlet (X-Series) / Square location whose stock and sales Crossly syncs. Must be one GET .../locations lists.
   */
  async updateSourceSyncLocationRaw(requestParameters: UpdateSourceSyncLocationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSourceSyncLocationResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling updateSourceSyncLocation.');
    }

    if (requestParameters.updateSourceSyncLocationRequest === null || requestParameters.updateSourceSyncLocationRequest === undefined) {
      throw new runtime.RequiredError('updateSourceSyncLocationRequest','Required parameter requestParameters.updateSourceSyncLocationRequest was null or undefined when calling updateSourceSyncLocation.');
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
      path: `/v1/source-sync/{platform}/location`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSourceSyncLocationRequestToJSON(requestParameters.updateSourceSyncLocationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSourceSyncLocationResponseFromJSON(jsonValue));
  }

  /**
   * POS only: choose the shop (R-Series) / outlet (X-Series) / Square location whose stock and sales Crossly syncs. Must be one GET .../locations lists.
   */
  async updateSourceSyncLocation(requestParameters: UpdateSourceSyncLocationOperationRequest, initOverrides?: RequestInit): Promise<GetSourceSyncLocationResponse> {
    const response = await this.updateSourceSyncLocationRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum CreateSourceSyncSyncPlatformEnum {
  Shopify = 'shopify',
  Woocommerce = 'woocommerce',
  Bigcommerce = 'bigcommerce',
  Wix = 'wix',
  Squarespace = 'squarespace',
  LightspeedR = 'lightspeed_r',
  LightspeedX = 'lightspeed_x',
  Square = 'square'
}
export enum GetSourceSyncLocationPlatformEnum {
  LightspeedR = 'lightspeed_r',
  LightspeedX = 'lightspeed_x',
  Square = 'square'
}
export enum ListSourceSyncEventsPlatformEnum {
  Shopify = 'shopify',
  Woocommerce = 'woocommerce',
  Bigcommerce = 'bigcommerce',
  Wix = 'wix',
  Squarespace = 'squarespace',
  LightspeedR = 'lightspeed_r',
  LightspeedX = 'lightspeed_x',
  Square = 'square'
}
export enum UpdateSourceSyncPlatformEnum {
  Shopify = 'shopify',
  Woocommerce = 'woocommerce',
  Bigcommerce = 'bigcommerce',
  Wix = 'wix',
  Squarespace = 'squarespace',
  LightspeedR = 'lightspeed_r',
  LightspeedX = 'lightspeed_x',
  Square = 'square'
}
export enum UpdateSourceSyncLocationPlatformEnum {
  LightspeedR = 'lightspeed_r',
  LightspeedX = 'lightspeed_x',
  Square = 'square'
}
