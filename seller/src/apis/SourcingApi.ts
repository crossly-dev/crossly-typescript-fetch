import * as runtime from '../runtime.ts';
import {
  CreateSourcingReceiptRequest,
  CreateSourcingReceiptRequestFromJSON,
  CreateSourcingReceiptRequestToJSON,
  CreateSourcingReceiptResponse,
  CreateSourcingReceiptResponseFromJSON,
  CreateSourcingReceiptResponseToJSON,
  GetSourcingReceiptResponse,
  GetSourcingReceiptResponseFromJSON,
  GetSourcingReceiptResponseToJSON,
  ListSourcingDemandMineResponse,
  ListSourcingDemandMineResponseFromJSON,
  ListSourcingDemandMineResponseToJSON,
  ListSourcingDemandResponse,
  ListSourcingDemandResponseFromJSON,
  ListSourcingDemandResponseToJSON,
} from '../models/index.ts';

export interface CreateSourcingReceiptOperationRequest {
  createSourcingReceiptRequest: CreateSourcingReceiptRequest;
}

export interface ListSourcingDemandRequest {
  days?: number;
  minLooks?: number;
  limit?: number;
}

export interface ListSourcingDemandMineRequest {
  days?: number;
  minLookers?: number;
  limit?: number;
}

export class SourcingApi extends runtime.BaseAPI {

  /**
   * Append a parsed receipt to the sourcing ledger.
   */
  async createSourcingReceiptRaw(requestParameters: CreateSourcingReceiptOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSourcingReceiptResponse>> {
    if (requestParameters.createSourcingReceiptRequest === null || requestParameters.createSourcingReceiptRequest === undefined) {
      throw new runtime.RequiredError('createSourcingReceiptRequest','Required parameter requestParameters.createSourcingReceiptRequest was null or undefined when calling createSourcingReceipt.');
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
      path: `/v1/sourcing/receipts`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSourcingReceiptRequestToJSON(requestParameters.createSourcingReceiptRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSourcingReceiptResponseFromJSON(jsonValue));
  }

  /**
   * Append a parsed receipt to the sourcing ledger.
   */
  async createSourcingReceipt(requestParameters: CreateSourcingReceiptOperationRequest, initOverrides?: RequestInit): Promise<CreateSourcingReceiptResponse> {
    const response = await this.createSourcingReceiptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List parsed sourcing receipts in this user\'s ledger.
   */
  async getSourcingReceiptRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSourcingReceiptResponse>> {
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
      path: `/v1/sourcing/receipts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSourcingReceiptResponseFromJSON(jsonValue));
  }

  /**
   * List parsed sourcing receipts in this user\'s ledger.
   */
  async getSourcingReceipt(initOverrides?: RequestInit): Promise<GetSourcingReceiptResponse> {
    const response = await this.getSourcingReceiptRaw(initOverrides);
    return await response.value();
  }

  /**
   * Aggregate demand observed by the Scout extension, ranked by MISSES — the times somebody asked and we had nothing. `medianPageCents` is what the retailers were charging, which is the number to source against. Anonymous in every case; there is no per-buyer view of this.
   * Items buyers looked for on other sites that Crossly did not have.
   */
  async listSourcingDemandRaw(requestParameters: ListSourcingDemandRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSourcingDemandResponse>> {
    const queryParameters: any = {};

    if (requestParameters.days !== undefined) {
      queryParameters['days'] = requestParameters.days;
    }

    if (requestParameters.minLooks !== undefined) {
      queryParameters['minLooks'] = requestParameters.minLooks;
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
      path: `/v1/sourcing/demand`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSourcingDemandResponseFromJSON(jsonValue));
  }

  /**
   * Aggregate demand observed by the Scout extension, ranked by MISSES — the times somebody asked and we had nothing. `medianPageCents` is what the retailers were charging, which is the number to source against. Anonymous in every case; there is no per-buyer view of this.
   * Items buyers looked for on other sites that Crossly did not have.
   */
  async listSourcingDemand(requestParameters: ListSourcingDemandRequest = {}, initOverrides?: RequestInit): Promise<ListSourcingDemandResponse> {
    const response = await this.listSourcingDemandRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Unmet buyer demand for items you hold or have sold before.
   */
  async listSourcingDemandMineRaw(requestParameters: ListSourcingDemandMineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSourcingDemandMineResponse>> {
    const queryParameters: any = {};

    if (requestParameters.days !== undefined) {
      queryParameters['days'] = requestParameters.days;
    }

    if (requestParameters.minLookers !== undefined) {
      queryParameters['minLookers'] = requestParameters.minLookers;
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
      path: `/v1/sourcing/demand/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSourcingDemandMineResponseFromJSON(jsonValue));
  }

  /**
   * Unmet buyer demand for items you hold or have sold before.
   */
  async listSourcingDemandMine(requestParameters: ListSourcingDemandMineRequest = {}, initOverrides?: RequestInit): Promise<ListSourcingDemandMineResponse> {
    const response = await this.listSourcingDemandMineRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
