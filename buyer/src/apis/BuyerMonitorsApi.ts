import * as runtime from '../runtime.ts';
import {
  CreateBuyerMonitorRequest,
  CreateBuyerMonitorRequestFromJSON,
  CreateBuyerMonitorRequestToJSON,
  ListBuyerMonitorMatchesResponse,
  ListBuyerMonitorMatchesResponseFromJSON,
  ListBuyerMonitorMatchesResponseToJSON,
  ListBuyerMonitorsItem,
  ListBuyerMonitorsItemFromJSON,
  ListBuyerMonitorsItemToJSON,
  ListBuyerMonitorsResponse,
  ListBuyerMonitorsResponseFromJSON,
  ListBuyerMonitorsResponseToJSON,
  UpdateBuyerMonitorRequest,
  UpdateBuyerMonitorRequestFromJSON,
  UpdateBuyerMonitorRequestToJSON,
} from '../models/index.ts';

export interface CreateBuyerMonitorOperationRequest {
  createBuyerMonitorRequest: CreateBuyerMonitorRequest;
}

export interface DeleteBuyerMonitorRequest {
  id: string;
}

export interface ListBuyerMonitorMatchesRequest {
  id: string;
}

export interface UpdateBuyerMonitorOperationRequest {
  id: string;
  updateBuyerMonitorRequest?: UpdateBuyerMonitorRequest;
}

export class BuyerMonitorsApi extends runtime.BaseAPI {

  /**
   * Works immediately — there is no review step. The signing secret is returned ONCE, here; it is never readable again. The first sweep SEEDS without firing: a restock alert created while the item is already in stock has not observed a restock, and a new-listing monitor would otherwise deliver the entire back catalogue.
   * Watch a search, and be told when it matches.
   */
  async createBuyerMonitorRaw(requestParameters: CreateBuyerMonitorOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerMonitorsItem>> {
    if (requestParameters.createBuyerMonitorRequest === null || requestParameters.createBuyerMonitorRequest === undefined) {
      throw new runtime.RequiredError('createBuyerMonitorRequest','Required parameter requestParameters.createBuyerMonitorRequest was null or undefined when calling createBuyerMonitor.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/monitors`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerMonitorRequestToJSON(requestParameters.createBuyerMonitorRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerMonitorsItemFromJSON(jsonValue));
  }

  /**
   * Works immediately — there is no review step. The signing secret is returned ONCE, here; it is never readable again. The first sweep SEEDS without firing: a restock alert created while the item is already in stock has not observed a restock, and a new-listing monitor would otherwise deliver the entire back catalogue.
   * Watch a search, and be told when it matches.
   */
  async createBuyerMonitor(requestParameters: CreateBuyerMonitorOperationRequest, initOverrides?: RequestInit): Promise<ListBuyerMonitorsItem> {
    const response = await this.createBuyerMonitorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a monitor.
   */
  async deleteBuyerMonitorRaw(requestParameters: DeleteBuyerMonitorRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerMonitor.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/monitors/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Delete a monitor.
   */
  async deleteBuyerMonitor(requestParameters: DeleteBuyerMonitorRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteBuyerMonitorRaw(requestParameters, initOverrides);
  }

  /**
   * The read side of a `poll` monitor, and an audit trail for a `webhook` one — so a missed delivery does not mean lost data.
   * What this monitor has matched.
   */
  async listBuyerMonitorMatchesRaw(requestParameters: ListBuyerMonitorMatchesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerMonitorMatchesResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listBuyerMonitorMatches.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/monitors/{id}/matches`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerMonitorMatchesResponseFromJSON(jsonValue));
  }

  /**
   * The read side of a `poll` monitor, and an audit trail for a `webhook` one — so a missed delivery does not mean lost data.
   * What this monitor has matched.
   */
  async listBuyerMonitorMatches(requestParameters: ListBuyerMonitorMatchesRequest, initOverrides?: RequestInit): Promise<ListBuyerMonitorMatchesResponse> {
    const response = await this.listBuyerMonitorMatchesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your monitors.
   */
  async listBuyerMonitorsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerMonitorsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/monitors`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerMonitorsResponseFromJSON(jsonValue));
  }

  /**
   * Your monitors.
   */
  async listBuyerMonitors(initOverrides?: RequestInit): Promise<ListBuyerMonitorsResponse> {
    const response = await this.listBuyerMonitorsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Pause, resume or rename a monitor.
   */
  async updateBuyerMonitorRaw(requestParameters: UpdateBuyerMonitorOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerMonitorsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBuyerMonitor.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/monitors/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBuyerMonitorRequestToJSON(requestParameters.updateBuyerMonitorRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerMonitorsItemFromJSON(jsonValue));
  }

  /**
   * Pause, resume or rename a monitor.
   */
  async updateBuyerMonitor(requestParameters: UpdateBuyerMonitorOperationRequest, initOverrides?: RequestInit): Promise<ListBuyerMonitorsItem> {
    const response = await this.updateBuyerMonitorRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
