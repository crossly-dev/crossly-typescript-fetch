import * as runtime from '../runtime.ts';
import {
  CreateTradeBlockEvolutionClaimResponse,
  CreateTradeBlockEvolutionClaimResponseFromJSON,
  CreateTradeBlockEvolutionClaimResponseToJSON,
  CreateTradeBlockEvolutionRecipeRequest,
  CreateTradeBlockEvolutionRecipeRequestFromJSON,
  CreateTradeBlockEvolutionRecipeRequestToJSON,
  CreateTradeBlockEvolutionRecipeResponse,
  CreateTradeBlockEvolutionRecipeResponseFromJSON,
  CreateTradeBlockEvolutionRecipeResponseToJSON,
  CreateTradeBlockOfferRespondRequest,
  CreateTradeBlockOfferRespondRequestFromJSON,
  CreateTradeBlockOfferRespondRequestToJSON,
  CreateTradeBlockOfferRespondResponse,
  CreateTradeBlockOfferRespondResponseFromJSON,
  CreateTradeBlockOfferRespondResponseToJSON,
  CreateTradeBlockPostOfferRequest,
  CreateTradeBlockPostOfferRequestFromJSON,
  CreateTradeBlockPostOfferRequestToJSON,
  CreateTradeBlockSetRecipeRequest,
  CreateTradeBlockSetRecipeRequestFromJSON,
  CreateTradeBlockSetRecipeRequestToJSON,
  CreateTradeBlockSetRecipeResponse,
  CreateTradeBlockSetRecipeResponseFromJSON,
  CreateTradeBlockSetRecipeResponseToJSON,
  GetTradeBlockEvolutionResponse,
  GetTradeBlockEvolutionResponseFromJSON,
  GetTradeBlockEvolutionResponseToJSON,
  GetTradeBlockPostByIdResponse,
  GetTradeBlockPostByIdResponseFromJSON,
  GetTradeBlockPostByIdResponseToJSON,
  GetTradeBlockPostResponse,
  GetTradeBlockPostResponseFromJSON,
  GetTradeBlockPostResponseToJSON,
  GetTradeBlockTradeResponse,
  GetTradeBlockTradeResponseFromJSON,
  GetTradeBlockTradeResponseToJSON,
  IdResponse,
  IdResponseFromJSON,
  IdResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
} from '../models/index.ts';

export interface CreateTradeBlockEvolutionClaimRequest {
  id: string;
}

export interface CreateTradeBlockEvolutionRecipeOperationRequest {
  createTradeBlockEvolutionRecipeRequest: CreateTradeBlockEvolutionRecipeRequest;
}

export interface CreateTradeBlockOfferRespondOperationRequest {
  id: string;
  createTradeBlockOfferRespondRequest: CreateTradeBlockOfferRespondRequest;
}

export interface CreateTradeBlockPostCloseRequest {
  id: string;
}

export interface CreateTradeBlockPostOfferOperationRequest {
  id: string;
  createTradeBlockPostOfferRequest: CreateTradeBlockPostOfferRequest;
}

export interface CreateTradeBlockSetRecipeOperationRequest {
  createTradeBlockSetRecipeRequest: CreateTradeBlockSetRecipeRequest;
}

export interface GetTradeBlockPostRequest {
  kind?: GetTradeBlockPostKindEnum;
  categorySlug?: string;
  brand?: string;
  model?: string;
  q?: string;
  limit?: number;
  offset?: number;
}

export interface GetTradeBlockPostByIdRequest {
  id: string;
}

export class TradeBlockApi extends runtime.BaseAPI {

  /**
   * Burn COSM and mint the evolved (or set-master) NFT for one of your unlocks.
   */
  async createTradeBlockEvolutionClaimRaw(requestParameters: CreateTradeBlockEvolutionClaimRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTradeBlockEvolutionClaimResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTradeBlockEvolutionClaim.');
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
      path: `/v1/trade-block/evolutions/{id}/claim`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTradeBlockEvolutionClaimResponseFromJSON(jsonValue));
  }

  /**
   * Burn COSM and mint the evolved (or set-master) NFT for one of your unlocks.
   */
  async createTradeBlockEvolutionClaim(requestParameters: CreateTradeBlockEvolutionClaimRequest, initOverrides?: RequestInit): Promise<CreateTradeBlockEvolutionClaimResponse> {
    const response = await this.createTradeBlockEvolutionClaimRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Author a Trade Evolution recipe (a graded item or pair that, when swapped, unlocks a cosmetic you designed). Born unreviewed until ops approves.
   */
  async createTradeBlockEvolutionRecipeRaw(requestParameters: CreateTradeBlockEvolutionRecipeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTradeBlockEvolutionRecipeResponse>> {
    if (requestParameters.createTradeBlockEvolutionRecipeRequest === null || requestParameters.createTradeBlockEvolutionRecipeRequest === undefined) {
      throw new runtime.RequiredError('createTradeBlockEvolutionRecipeRequest','Required parameter requestParameters.createTradeBlockEvolutionRecipeRequest was null or undefined when calling createTradeBlockEvolutionRecipe.');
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
      path: `/v1/trade-block/evolution-recipes`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTradeBlockEvolutionRecipeRequestToJSON(requestParameters.createTradeBlockEvolutionRecipeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTradeBlockEvolutionRecipeResponseFromJSON(jsonValue));
  }

  /**
   * Author a Trade Evolution recipe (a graded item or pair that, when swapped, unlocks a cosmetic you designed). Born unreviewed until ops approves.
   */
  async createTradeBlockEvolutionRecipe(requestParameters: CreateTradeBlockEvolutionRecipeOperationRequest, initOverrides?: RequestInit): Promise<CreateTradeBlockEvolutionRecipeResponse> {
    const response = await this.createTradeBlockEvolutionRecipeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accept, decline, counter, or withdraw a Trade Block offer.
   */
  async createTradeBlockOfferRespondRaw(requestParameters: CreateTradeBlockOfferRespondOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTradeBlockOfferRespondResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTradeBlockOfferRespond.');
    }

    if (requestParameters.createTradeBlockOfferRespondRequest === null || requestParameters.createTradeBlockOfferRespondRequest === undefined) {
      throw new runtime.RequiredError('createTradeBlockOfferRespondRequest','Required parameter requestParameters.createTradeBlockOfferRespondRequest was null or undefined when calling createTradeBlockOfferRespond.');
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
      path: `/v1/trade-block/offers/{id}/respond`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTradeBlockOfferRespondRequestToJSON(requestParameters.createTradeBlockOfferRespondRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTradeBlockOfferRespondResponseFromJSON(jsonValue));
  }

  /**
   * Accept, decline, counter, or withdraw a Trade Block offer.
   */
  async createTradeBlockOfferRespond(requestParameters: CreateTradeBlockOfferRespondOperationRequest, initOverrides?: RequestInit): Promise<CreateTradeBlockOfferRespondResponse> {
    const response = await this.createTradeBlockOfferRespondRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Close one of your posts so it stops taking offers.
   */
  async createTradeBlockPostCloseRaw(requestParameters: CreateTradeBlockPostCloseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTradeBlockPostClose.');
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
      path: `/v1/trade-block/posts/{id}/close`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Close one of your posts so it stops taking offers.
   */
  async createTradeBlockPostClose(requestParameters: CreateTradeBlockPostCloseRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createTradeBlockPostCloseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Respond to a post with a concrete swap: items on each side (0..N), optional cash.
   */
  async createTradeBlockPostOfferRaw(requestParameters: CreateTradeBlockPostOfferOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<IdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTradeBlockPostOffer.');
    }

    if (requestParameters.createTradeBlockPostOfferRequest === null || requestParameters.createTradeBlockPostOfferRequest === undefined) {
      throw new runtime.RequiredError('createTradeBlockPostOfferRequest','Required parameter requestParameters.createTradeBlockPostOfferRequest was null or undefined when calling createTradeBlockPostOffer.');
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
      path: `/v1/trade-block/posts/{id}/offers`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTradeBlockPostOfferRequestToJSON(requestParameters.createTradeBlockPostOfferRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IdResponseFromJSON(jsonValue));
  }

  /**
   * Respond to a post with a concrete swap: items on each side (0..N), optional cash.
   */
  async createTradeBlockPostOffer(requestParameters: CreateTradeBlockPostOfferOperationRequest, initOverrides?: RequestInit): Promise<IdResponse> {
    const response = await this.createTradeBlockPostOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Author a set-completion recipe (a set of items that, once assembled through trading, unlocks a set-master cosmetic you designed). Born unreviewed until ops approves.
   */
  async createTradeBlockSetRecipeRaw(requestParameters: CreateTradeBlockSetRecipeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTradeBlockSetRecipeResponse>> {
    if (requestParameters.createTradeBlockSetRecipeRequest === null || requestParameters.createTradeBlockSetRecipeRequest === undefined) {
      throw new runtime.RequiredError('createTradeBlockSetRecipeRequest','Required parameter requestParameters.createTradeBlockSetRecipeRequest was null or undefined when calling createTradeBlockSetRecipe.');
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
      path: `/v1/trade-block/set-recipes`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTradeBlockSetRecipeRequestToJSON(requestParameters.createTradeBlockSetRecipeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTradeBlockSetRecipeResponseFromJSON(jsonValue));
  }

  /**
   * Author a set-completion recipe (a set of items that, once assembled through trading, unlocks a set-master cosmetic you designed). Born unreviewed until ops approves.
   */
  async createTradeBlockSetRecipe(requestParameters: CreateTradeBlockSetRecipeOperationRequest, initOverrides?: RequestInit): Promise<CreateTradeBlockSetRecipeResponse> {
    const response = await this.createTradeBlockSetRecipeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List your Trade Evolution unlocks — completed swaps that unlocked an evolved or set-master NFT you can mint by burning COSM.
   */
  async getTradeBlockEvolutionRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTradeBlockEvolutionResponse>> {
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
      path: `/v1/trade-block/evolutions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTradeBlockEvolutionResponseFromJSON(jsonValue));
  }

  /**
   * List your Trade Evolution unlocks — completed swaps that unlocked an evolved or set-master NFT you can mint by burning COSM.
   */
  async getTradeBlockEvolution(initOverrides?: RequestInit): Promise<GetTradeBlockEvolutionResponse> {
    const response = await this.getTradeBlockEvolutionRaw(initOverrides);
    return await response.value();
  }

  /**
   * Browse open Trade Block posts (wants + offers) on the Crossly Market.
   */
  async getTradeBlockPostRaw(requestParameters: GetTradeBlockPostRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTradeBlockPostResponse>> {
    const queryParameters: any = {};

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
    }

    if (requestParameters.categorySlug !== undefined) {
      queryParameters['categorySlug'] = requestParameters.categorySlug;
    }

    if (requestParameters.brand !== undefined) {
      queryParameters['brand'] = requestParameters.brand;
    }

    if (requestParameters.model !== undefined) {
      queryParameters['model'] = requestParameters.model;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.offset !== undefined) {
      queryParameters['offset'] = requestParameters.offset;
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
      path: `/v1/trade-block/posts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTradeBlockPostResponseFromJSON(jsonValue));
  }

  /**
   * Browse open Trade Block posts (wants + offers) on the Crossly Market.
   */
  async getTradeBlockPost(requestParameters: GetTradeBlockPostRequest = {}, initOverrides?: RequestInit): Promise<GetTradeBlockPostResponse> {
    const response = await this.getTradeBlockPostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one Trade Block post with its items and open-offer count.
   */
  async getTradeBlockPostByIdRaw(requestParameters: GetTradeBlockPostByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTradeBlockPostByIdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTradeBlockPostById.');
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
      path: `/v1/trade-block/posts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTradeBlockPostByIdResponseFromJSON(jsonValue));
  }

  /**
   * Get one Trade Block post with its items and open-offer count.
   */
  async getTradeBlockPostById(requestParameters: GetTradeBlockPostByIdRequest, initOverrides?: RequestInit): Promise<GetTradeBlockPostByIdResponse> {
    const response = await this.getTradeBlockPostByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the trades you are a party to, newest first.
   */
  async getTradeBlockTradeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTradeBlockTradeResponse>> {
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
      path: `/v1/trade-block/trades`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTradeBlockTradeResponseFromJSON(jsonValue));
  }

  /**
   * List the trades you are a party to, newest first.
   */
  async getTradeBlockTrade(initOverrides?: RequestInit): Promise<GetTradeBlockTradeResponse> {
    const response = await this.getTradeBlockTradeRaw(initOverrides);
    return await response.value();
  }

}

export enum GetTradeBlockPostKindEnum {
  Want = 'want',
  Offer = 'offer'
}
