import * as runtime from '../runtime.ts';
import {
  CreateBreakDrawResponse,
  CreateBreakDrawResponseFromJSON,
  CreateBreakDrawResponseToJSON,
  CreateBreakRequest,
  CreateBreakRequestFromJSON,
  CreateBreakRequestToJSON,
  CreateBreakResponse,
  CreateBreakResponseFromJSON,
  CreateBreakResponseToJSON,
  CreateBreakSpotHitRequest,
  CreateBreakSpotHitRequestFromJSON,
  CreateBreakSpotHitRequestToJSON,
  DeleteLiveClipResponse,
  DeleteLiveClipResponseFromJSON,
  DeleteLiveClipResponseToJSON,
  GetBreakResponse,
  GetBreakResponseFromJSON,
  GetBreakResponseToJSON,
  ListBreaksResponse,
  ListBreaksResponseFromJSON,
  ListBreaksResponseToJSON,
} from '../models/index.ts';

export interface CreateBreakOperationRequest {
  createBreakRequest: CreateBreakRequest;
}

export interface CreateBreakCancelRequest {
  id: string;
}

export interface CreateBreakDrawRequest {
  id: string;
}

export interface CreateBreakOpenedRequest {
  id: string;
}

export interface CreateBreakSpotHitOperationRequest {
  id: string;
  spotId: string;
  createBreakSpotHitRequest: CreateBreakSpotHitRequest;
}

export interface GetBreakRequest {
  id: string;
}

export class BreaksApi extends runtime.BaseAPI {

  /**
   * Start a break on one of your listings: pick (buyers choose a spot) or random (drawn). The seed is committed now and revealed at the draw.
   */
  async createBreakRaw(requestParameters: CreateBreakOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBreakResponse>> {
    if (requestParameters.createBreakRequest === null || requestParameters.createBreakRequest === undefined) {
      throw new runtime.RequiredError('createBreakRequest','Required parameter requestParameters.createBreakRequest was null or undefined when calling createBreak.');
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
      path: `/v1/breaks`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBreakRequestToJSON(requestParameters.createBreakRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBreakResponseFromJSON(jsonValue));
  }

  /**
   * Start a break on one of your listings: pick (buyers choose a spot) or random (drawn). The seed is committed now and revealed at the draw.
   */
  async createBreak(requestParameters: CreateBreakOperationRequest, initOverrides?: RequestInit): Promise<CreateBreakResponse> {
    const response = await this.createBreakRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a break before any spot is paid for; after that, refund those orders instead (409).
   */
  async createBreakCancelRaw(requestParameters: CreateBreakCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBreakCancel.');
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
      path: `/v1/breaks/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a break before any spot is paid for; after that, refund those orders instead (409).
   */
  async createBreakCancel(requestParameters: CreateBreakCancelRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.createBreakCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Draw a sold-out random break: assigns spots from the committed seed and reveals it.
   */
  async createBreakDrawRaw(requestParameters: CreateBreakDrawRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBreakDrawResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBreakDraw.');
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
      path: `/v1/breaks/{id}/draw`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBreakDrawResponseFromJSON(jsonValue));
  }

  /**
   * Draw a sold-out random break: assigns spots from the committed seed and reveals it.
   */
  async createBreakDraw(requestParameters: CreateBreakDrawRequest, initOverrides?: RequestInit): Promise<CreateBreakDrawResponse> {
    const response = await this.createBreakDrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mark the product opened on stream.
   */
  async createBreakOpenedRaw(requestParameters: CreateBreakOpenedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBreakOpened.');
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
      path: `/v1/breaks/{id}/opened`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Mark the product opened on stream.
   */
  async createBreakOpened(requestParameters: CreateBreakOpenedRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.createBreakOpenedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Record what a spot pulled.
   */
  async createBreakSpotHitRaw(requestParameters: CreateBreakSpotHitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBreakSpotHit.');
    }

    if (requestParameters.spotId === null || requestParameters.spotId === undefined) {
      throw new runtime.RequiredError('spotId','Required parameter requestParameters.spotId was null or undefined when calling createBreakSpotHit.');
    }

    if (requestParameters.createBreakSpotHitRequest === null || requestParameters.createBreakSpotHitRequest === undefined) {
      throw new runtime.RequiredError('createBreakSpotHitRequest','Required parameter requestParameters.createBreakSpotHitRequest was null or undefined when calling createBreakSpotHit.');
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
      path: `/v1/breaks/{id}/spots/{spotId}/hits`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"spotId"}}`, encodeURIComponent(String(requestParameters.spotId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBreakSpotHitRequestToJSON(requestParameters.createBreakSpotHitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Record what a spot pulled.
   */
  async createBreakSpotHit(requestParameters: CreateBreakSpotHitOperationRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.createBreakSpotHitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A break’s board with every spot, its buyer and its hits.
   */
  async getBreakRaw(requestParameters: GetBreakRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBreakResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBreak.');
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
      path: `/v1/breaks/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBreakResponseFromJSON(jsonValue));
  }

  /**
   * A break’s board with every spot, its buyer and its hits.
   */
  async getBreak(requestParameters: GetBreakRequest, initOverrides?: RequestInit): Promise<GetBreakResponse> {
    const response = await this.getBreakRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your card breaks, newest first.
   */
  async listBreaksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBreaksResponse>> {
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
      path: `/v1/breaks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBreaksResponseFromJSON(jsonValue));
  }

  /**
   * Your card breaks, newest first.
   */
  async listBreaks(initOverrides?: RequestInit): Promise<ListBreaksResponse> {
    const response = await this.listBreaksRaw(initOverrides);
    return await response.value();
  }

}
