import * as runtime from '../runtime.ts';
import {
  CreateCompWatchlistRequest,
  CreateCompWatchlistRequestFromJSON,
  CreateCompWatchlistRequestToJSON,
  CreateCompWatchlistScrapeResponse,
  CreateCompWatchlistScrapeResponseFromJSON,
  CreateCompWatchlistScrapeResponseToJSON,
  ListCompWatchlistRecentResponse,
  ListCompWatchlistRecentResponseFromJSON,
  ListCompWatchlistRecentResponseToJSON,
  ListCompWatchlistsItem,
  ListCompWatchlistsItemFromJSON,
  ListCompWatchlistsItemToJSON,
  ListCompWatchlistsResponse,
  ListCompWatchlistsResponseFromJSON,
  ListCompWatchlistsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
} from '../models/index.ts';

export interface CreateCompWatchlistOperationRequest {
  createCompWatchlistRequest: CreateCompWatchlistRequest;
}

export interface CreateCompWatchlistScrapeRequest {
  id: string;
}

export interface DeleteCompWatchlistRequest {
  id: string;
}

export interface ListCompWatchlistRecentRequest {
  id: string;
}

export class CompWatchlistsApi extends runtime.BaseAPI {

  /**
   * Create a sold-comp watchlist.
   */
  async createCompWatchlistRaw(requestParameters: CreateCompWatchlistOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCompWatchlistsItem>> {
    if (requestParameters.createCompWatchlistRequest === null || requestParameters.createCompWatchlistRequest === undefined) {
      throw new runtime.RequiredError('createCompWatchlistRequest','Required parameter requestParameters.createCompWatchlistRequest was null or undefined when calling createCompWatchlist.');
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
      path: `/v1/comp-watchlists`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCompWatchlistRequestToJSON(requestParameters.createCompWatchlistRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCompWatchlistsItemFromJSON(jsonValue));
  }

  /**
   * Create a sold-comp watchlist.
   */
  async createCompWatchlist(requestParameters: CreateCompWatchlistOperationRequest, initOverrides?: RequestInit): Promise<ListCompWatchlistsItem> {
    const response = await this.createCompWatchlistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Manually trigger a watchlist scrape.
   */
  async createCompWatchlistScrapeRaw(requestParameters: CreateCompWatchlistScrapeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCompWatchlistScrapeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCompWatchlistScrape.');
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
      path: `/v1/comp-watchlists/{id}/scrape`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCompWatchlistScrapeResponseFromJSON(jsonValue));
  }

  /**
   * Manually trigger a watchlist scrape.
   */
  async createCompWatchlistScrape(requestParameters: CreateCompWatchlistScrapeRequest, initOverrides?: RequestInit): Promise<CreateCompWatchlistScrapeResponse> {
    const response = await this.createCompWatchlistScrapeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a sold-comp watchlist.
   */
  async deleteCompWatchlistRaw(requestParameters: DeleteCompWatchlistRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteCompWatchlist.');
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
      path: `/v1/comp-watchlists/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a sold-comp watchlist.
   */
  async deleteCompWatchlist(requestParameters: DeleteCompWatchlistRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteCompWatchlistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Recent external sold comps matching this watchlist.
   */
  async listCompWatchlistRecentRaw(requestParameters: ListCompWatchlistRecentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCompWatchlistRecentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listCompWatchlistRecent.');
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
      path: `/v1/comp-watchlists/{id}/recent`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCompWatchlistRecentResponseFromJSON(jsonValue));
  }

  /**
   * Recent external sold comps matching this watchlist.
   */
  async listCompWatchlistRecent(requestParameters: ListCompWatchlistRecentRequest, initOverrides?: RequestInit): Promise<ListCompWatchlistRecentResponse> {
    const response = await this.listCompWatchlistRecentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the seller\'s sold-comp watchlists.
   */
  async listCompWatchlistsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCompWatchlistsResponse>> {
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
      path: `/v1/comp-watchlists`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCompWatchlistsResponseFromJSON(jsonValue));
  }

  /**
   * List the seller\'s sold-comp watchlists.
   */
  async listCompWatchlists(initOverrides?: RequestInit): Promise<ListCompWatchlistsResponse> {
    const response = await this.listCompWatchlistsRaw(initOverrides);
    return await response.value();
  }

}
