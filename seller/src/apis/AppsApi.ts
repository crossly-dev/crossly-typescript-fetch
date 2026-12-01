import * as runtime from '../runtime.ts';
import {
  GetAppEarningResponse,
  GetAppEarningResponseFromJSON,
  GetAppEarningResponseToJSON,
  GetAppListingAllowanceResponse,
  GetAppListingAllowanceResponseFromJSON,
  GetAppListingAllowanceResponseToJSON,
  ListAppsItem,
  ListAppsItemFromJSON,
  ListAppsItemToJSON,
  ListAppsResponse,
  ListAppsResponseFromJSON,
  ListAppsResponseToJSON,
} from '../models/index.ts';

export interface GetAppRequest {
  clientId: string;
}

export interface GetAppEarningRequest {
  id: string;
}

export interface GetAppListingAllowanceRequest {
  id: string;
}

export interface ListAppsRequest {
  directory?: ListAppsDirectoryEnum;
  sort?: ListAppsSortEnum;
  featured?: ListAppsFeaturedEnum;
  category?: string;
  q?: string;
  limit?: number;
  cursor?: string;
}

export class AppsApi extends runtime.BaseAPI {

  /**
   * Get one listed app by client id or profile slug. 404 if it is not in the directory.
   */
  async getAppRaw(requestParameters: GetAppRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAppsItem>> {
    if (requestParameters.clientId === null || requestParameters.clientId === undefined) {
      throw new runtime.RequiredError('clientId','Required parameter requestParameters.clientId was null or undefined when calling getApp.');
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
      path: `/v1/apps/{clientId}`.replace(`{${"clientId"}}`, encodeURIComponent(String(requestParameters.clientId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAppsItemFromJSON(jsonValue));
  }

  /**
   * Get one listed app by client id or profile slug. 404 if it is not in the directory.
   */
  async getApp(requestParameters: GetAppRequest, initOverrides?: RequestInit): Promise<ListAppsItem> {
    const response = await this.getAppRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your store\'s OAuth app\'s revenue-share earnings: summary (with the store they pay out to) + ledger. The app\'s store owner, or a teammate with apps:read on it.
   */
  async getAppEarningRaw(requestParameters: GetAppEarningRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAppEarningResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getAppEarning.');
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
      path: `/v1/apps/{id}/earnings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAppEarningResponseFromJSON(jsonValue));
  }

  /**
   * Your store\'s OAuth app\'s revenue-share earnings: summary (with the store they pay out to) + ledger. The app\'s store owner, or a teammate with apps:read on it.
   */
  async getAppEarning(requestParameters: GetAppEarningRequest, initOverrides?: RequestInit): Promise<GetAppEarningResponse> {
    const response = await this.getAppEarningRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your OAuth app\'s listing allowance (read-only): whether staff let sellers list above their plan through it, its limitMode (separate pool or shared with the plan), limitPeriod (total or monthly), the per-seller limit and the platform scope. Owner only.
   */
  async getAppListingAllowanceRaw(requestParameters: GetAppListingAllowanceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAppListingAllowanceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getAppListingAllowance.');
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
      path: `/v1/apps/{id}/listing-allowance`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAppListingAllowanceResponseFromJSON(jsonValue));
  }

  /**
   * Your OAuth app\'s listing allowance (read-only): whether staff let sellers list above their plan through it, its limitMode (separate pool or shared with the plan), limitPeriod (total or monthly), the per-seller limit and the platform scope. Owner only.
   */
  async getAppListingAllowance(requestParameters: GetAppListingAllowanceRequest, initOverrides?: RequestInit): Promise<GetAppListingAllowanceResponse> {
    const response = await this.getAppListingAllowanceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Browse the public Crossly app directories: seller apps, buyer apps or both (search, category, sort, featured, paging).
   */
  async listAppsRaw(requestParameters: ListAppsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAppsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.directory !== undefined) {
      queryParameters['directory'] = requestParameters.directory;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    if (requestParameters.featured !== undefined) {
      queryParameters['featured'] = requestParameters.featured;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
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
      path: `/v1/apps`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAppsResponseFromJSON(jsonValue));
  }

  /**
   * Browse the public Crossly app directories: seller apps, buyer apps or both (search, category, sort, featured, paging).
   */
  async listApps(requestParameters: ListAppsRequest = {}, initOverrides?: RequestInit): Promise<ListAppsResponse> {
    const response = await this.listAppsRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListAppsDirectoryEnum {
  Seller = 'seller',
  Buyer = 'buyer',
  All = 'all'
}
export enum ListAppsSortEnum {
  Popular = 'popular',
  Newest = 'newest',
  Verified = 'verified'
}
export enum ListAppsFeaturedEnum {
  True = 'true',
  False = 'false'
}
