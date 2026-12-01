import * as runtime from '../runtime.ts';
import {
  CreateSavedViewRequest,
  CreateSavedViewRequestFromJSON,
  CreateSavedViewRequestToJSON,
  ListSavedViewsItem,
  ListSavedViewsItemFromJSON,
  ListSavedViewsItemToJSON,
  ListSavedViewsResponse,
  ListSavedViewsResponseFromJSON,
  ListSavedViewsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  UpdateSavedViewRequest,
  UpdateSavedViewRequestFromJSON,
  UpdateSavedViewRequestToJSON,
} from '../models/index.ts';

export interface CreateSavedViewOperationRequest {
  createSavedViewRequest: CreateSavedViewRequest;
}

export interface DeleteSavedViewRequest {
  id: string;
}

export interface ListSavedViewsRequest {
  resource?: string;
}

export interface UpdateSavedViewOperationRequest {
  id: string;
  updateSavedViewRequest: UpdateSavedViewRequest;
}

export class SavedViewsApi extends runtime.BaseAPI {

  /**
   * Create a saved view in the store (private or shared, optionally pinned).
   */
  async createSavedViewRaw(requestParameters: CreateSavedViewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSavedViewsItem>> {
    if (requestParameters.createSavedViewRequest === null || requestParameters.createSavedViewRequest === undefined) {
      throw new runtime.RequiredError('createSavedViewRequest','Required parameter requestParameters.createSavedViewRequest was null or undefined when calling createSavedView.');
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
      path: `/v1/saved-views`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSavedViewRequestToJSON(requestParameters.createSavedViewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSavedViewsItemFromJSON(jsonValue));
  }

  /**
   * Create a saved view in the store (private or shared, optionally pinned).
   */
  async createSavedView(requestParameters: CreateSavedViewOperationRequest, initOverrides?: RequestInit): Promise<ListSavedViewsItem> {
    const response = await this.createSavedViewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a saved view.
   */
  async deleteSavedViewRaw(requestParameters: DeleteSavedViewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteSavedView.');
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
      path: `/v1/saved-views/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a saved view.
   */
  async deleteSavedView(requestParameters: DeleteSavedViewRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteSavedViewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the seller\'s saved views in the store (private ones of the caller + the store\'s shared ones).
   */
  async listSavedViewsRaw(requestParameters: ListSavedViewsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSavedViewsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.resource !== undefined) {
      queryParameters['resource'] = requestParameters.resource;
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
      path: `/v1/saved-views`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSavedViewsResponseFromJSON(jsonValue));
  }

  /**
   * List the seller\'s saved views in the store (private ones of the caller + the store\'s shared ones).
   */
  async listSavedViews(requestParameters: ListSavedViewsRequest = {}, initOverrides?: RequestInit): Promise<ListSavedViewsResponse> {
    const response = await this.listSavedViewsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update a saved view, or set it as your default.
   */
  async updateSavedViewRaw(requestParameters: UpdateSavedViewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSavedViewsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateSavedView.');
    }

    if (requestParameters.updateSavedViewRequest === null || requestParameters.updateSavedViewRequest === undefined) {
      throw new runtime.RequiredError('updateSavedViewRequest','Required parameter requestParameters.updateSavedViewRequest was null or undefined when calling updateSavedView.');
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
      path: `/v1/saved-views/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSavedViewRequestToJSON(requestParameters.updateSavedViewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSavedViewsItemFromJSON(jsonValue));
  }

  /**
   * Update a saved view, or set it as your default.
   */
  async updateSavedView(requestParameters: UpdateSavedViewOperationRequest, initOverrides?: RequestInit): Promise<ListSavedViewsItem> {
    const response = await this.updateSavedViewRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
