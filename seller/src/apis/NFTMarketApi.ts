import * as runtime from '../runtime.ts';
import {
  CreateNftMarketExternalResaleRequest,
  CreateNftMarketExternalResaleRequestFromJSON,
  CreateNftMarketExternalResaleRequestToJSON,
  CreateNftMarketExternalResaleResponse,
  CreateNftMarketExternalResaleResponseFromJSON,
  CreateNftMarketExternalResaleResponseToJSON,
  CreateNftMarketListingConfirmSaleRequest,
  CreateNftMarketListingConfirmSaleRequestFromJSON,
  CreateNftMarketListingConfirmSaleRequestToJSON,
  CreateNftMarketListingRequest,
  CreateNftMarketListingRequestFromJSON,
  CreateNftMarketListingRequestToJSON,
  CreateNftMarketListingResponse,
  CreateNftMarketListingResponseFromJSON,
  CreateNftMarketListingResponseToJSON,
  GetNftMarketListingResponse,
  GetNftMarketListingResponseFromJSON,
  GetNftMarketListingResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
} from '../models/index.ts';

export interface CreateNftMarketExternalResaleOperationRequest {
  createNftMarketExternalResaleRequest: CreateNftMarketExternalResaleRequest;
}

export interface CreateNftMarketListingOperationRequest {
  createNftMarketListingRequest: CreateNftMarketListingRequest;
}

export interface CreateNftMarketListingCancelRequest {
  id: string;
}

export interface CreateNftMarketListingConfirmSaleOperationRequest {
  id: string;
  createNftMarketListingConfirmSaleRequest: CreateNftMarketListingConfirmSaleRequest;
}

export class NFTMarketApi extends runtime.BaseAPI {

  /**
   * Ops: record a Crossly NFT resold on ANY marketplace — maps mint → design and funds the pot. Admin PAT only.
   */
  async createNftMarketExternalResaleRaw(requestParameters: CreateNftMarketExternalResaleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateNftMarketExternalResaleResponse>> {
    if (requestParameters.createNftMarketExternalResaleRequest === null || requestParameters.createNftMarketExternalResaleRequest === undefined) {
      throw new runtime.RequiredError('createNftMarketExternalResaleRequest','Required parameter requestParameters.createNftMarketExternalResaleRequest was null or undefined when calling createNftMarketExternalResale.');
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
      path: `/v1/nft-market/external-resale`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateNftMarketExternalResaleRequestToJSON(requestParameters.createNftMarketExternalResaleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateNftMarketExternalResaleResponseFromJSON(jsonValue));
  }

  /**
   * Ops: record a Crossly NFT resold on ANY marketplace — maps mint → design and funds the pot. Admin PAT only.
   */
  async createNftMarketExternalResale(requestParameters: CreateNftMarketExternalResaleOperationRequest, initOverrides?: RequestInit): Promise<CreateNftMarketExternalResaleResponse> {
    const response = await this.createNftMarketExternalResaleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List an NFT you own for resale on the Crossly marketplace.
   */
  async createNftMarketListingRaw(requestParameters: CreateNftMarketListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateNftMarketListingResponse>> {
    if (requestParameters.createNftMarketListingRequest === null || requestParameters.createNftMarketListingRequest === undefined) {
      throw new runtime.RequiredError('createNftMarketListingRequest','Required parameter requestParameters.createNftMarketListingRequest was null or undefined when calling createNftMarketListing.');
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
      path: `/v1/nft-market/listings`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateNftMarketListingRequestToJSON(requestParameters.createNftMarketListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateNftMarketListingResponseFromJSON(jsonValue));
  }

  /**
   * List an NFT you own for resale on the Crossly marketplace.
   */
  async createNftMarketListing(requestParameters: CreateNftMarketListingOperationRequest, initOverrides?: RequestInit): Promise<CreateNftMarketListingResponse> {
    const response = await this.createNftMarketListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel one of your open NFT listings.
   */
  async createNftMarketListingCancelRaw(requestParameters: CreateNftMarketListingCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createNftMarketListingCancel.');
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
      path: `/v1/nft-market/listings/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Cancel one of your open NFT listings.
   */
  async createNftMarketListingCancel(requestParameters: CreateNftMarketListingCancelRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createNftMarketListingCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ops: record a finalized on-Crossly NFT sale (verifies the royalty landed, funds the pot). Admin PAT only.
   */
  async createNftMarketListingConfirmSaleRaw(requestParameters: CreateNftMarketListingConfirmSaleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createNftMarketListingConfirmSale.');
    }

    if (requestParameters.createNftMarketListingConfirmSaleRequest === null || requestParameters.createNftMarketListingConfirmSaleRequest === undefined) {
      throw new runtime.RequiredError('createNftMarketListingConfirmSaleRequest','Required parameter requestParameters.createNftMarketListingConfirmSaleRequest was null or undefined when calling createNftMarketListingConfirmSale.');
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
      path: `/v1/nft-market/listings/{id}/confirm-sale`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateNftMarketListingConfirmSaleRequestToJSON(requestParameters.createNftMarketListingConfirmSaleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Ops: record a finalized on-Crossly NFT sale (verifies the royalty landed, funds the pot). Admin PAT only.
   */
  async createNftMarketListingConfirmSale(requestParameters: CreateNftMarketListingConfirmSaleOperationRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createNftMarketListingConfirmSaleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Browse open on-platform NFT listings (Crossly cosmetics for resale in CBX/SOL).
   */
  async getNftMarketListingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetNftMarketListingResponse>> {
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
      path: `/v1/nft-market/listings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetNftMarketListingResponseFromJSON(jsonValue));
  }

  /**
   * Browse open on-platform NFT listings (Crossly cosmetics for resale in CBX/SOL).
   */
  async getNftMarketListing(initOverrides?: RequestInit): Promise<GetNftMarketListingResponse> {
    const response = await this.getNftMarketListingRaw(initOverrides);
    return await response.value();
  }

}
