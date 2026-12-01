import * as runtime from '../runtime.ts';
import {
  CreateBuyerDropJoinResponse,
  CreateBuyerDropJoinResponseFromJSON,
  CreateBuyerDropJoinResponseToJSON,
  DeleteBuyerDropJoinResponse,
  DeleteBuyerDropJoinResponseFromJSON,
  DeleteBuyerDropJoinResponseToJSON,
  GetBuyerDropMeResponse,
  GetBuyerDropMeResponseFromJSON,
  GetBuyerDropMeResponseToJSON,
} from '../models/index.ts';

export interface CreateBuyerDropJoinRequest {
  id: string;
}

export interface DeleteBuyerDropJoinRequest {
  id: string;
}

export interface GetBuyerDropMeRequest {
  id: string;
}

export class DropsApi extends runtime.BaseAPI {

  /**
   * Join a drop\'s line while it is open: one entry per account, the same odds as joining in the world. Repeating it returns the same entry.
   */
  async createBuyerDropJoinRaw(requestParameters: CreateBuyerDropJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerDropJoinResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerDropJoin.');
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
      path: `/v1/buyer/drops/{id}/join`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerDropJoinResponseFromJSON(jsonValue));
  }

  /**
   * Join a drop\'s line while it is open: one entry per account, the same odds as joining in the world. Repeating it returns the same entry.
   */
  async createBuyerDropJoin(requestParameters: CreateBuyerDropJoinRequest, initOverrides?: RequestInit): Promise<CreateBuyerDropJoinResponse> {
    const response = await this.createBuyerDropJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Leave a drop\'s line before the draw.
   */
  async deleteBuyerDropJoinRaw(requestParameters: DeleteBuyerDropJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteBuyerDropJoinResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerDropJoin.');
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
      path: `/v1/buyer/drops/{id}/join`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteBuyerDropJoinResponseFromJSON(jsonValue));
  }

  /**
   * Leave a drop\'s line before the draw.
   */
  async deleteBuyerDropJoin(requestParameters: DeleteBuyerDropJoinRequest, initOverrides?: RequestInit): Promise<DeleteBuyerDropJoinResponse> {
    const response = await this.deleteBuyerDropJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your entry in a drop: in line or not, your draw rank and outcome, and the checkout path while your 15-minute hold is live.
   */
  async getBuyerDropMeRaw(requestParameters: GetBuyerDropMeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerDropMeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerDropMe.');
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
      path: `/v1/buyer/drops/{id}/me`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerDropMeResponseFromJSON(jsonValue));
  }

  /**
   * Your entry in a drop: in line or not, your draw rank and outcome, and the checkout path while your 15-minute hold is live.
   */
  async getBuyerDropMe(requestParameters: GetBuyerDropMeRequest, initOverrides?: RequestInit): Promise<GetBuyerDropMeResponse> {
    const response = await this.getBuyerDropMeRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
