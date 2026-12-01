import * as runtime from '../runtime.ts';
import {
  CreateBuyerIdentifyRequest,
  CreateBuyerIdentifyRequestFromJSON,
  CreateBuyerIdentifyRequestToJSON,
  CreateBuyerIdentifyResponse,
  CreateBuyerIdentifyResponseFromJSON,
  CreateBuyerIdentifyResponseToJSON,
  CreateBuyerLockonConfirmRequest,
  CreateBuyerLockonConfirmRequestFromJSON,
  CreateBuyerLockonConfirmRequestToJSON,
  CreateBuyerLockonConfirmResponse,
  CreateBuyerLockonConfirmResponseFromJSON,
  CreateBuyerLockonConfirmResponseToJSON,
  CreateBuyerLockonObserveRequest,
  CreateBuyerLockonObserveRequestFromJSON,
  CreateBuyerLockonObserveRequestToJSON,
  CreateBuyerLockonRequest,
  CreateBuyerLockonRequestFromJSON,
  CreateBuyerLockonRequestToJSON,
  CreateBuyerLockonResponse,
  CreateBuyerLockonResponseFromJSON,
  CreateBuyerLockonResponseToJSON,
  CreateBuyerScanRequest,
  CreateBuyerScanRequestFromJSON,
  CreateBuyerScanRequestToJSON,
  CreateBuyerScanResponse,
  CreateBuyerScanResponseFromJSON,
  CreateBuyerScanResponseToJSON,
  CreateBuyerScanSessionEndResponse,
  CreateBuyerScanSessionEndResponseFromJSON,
  CreateBuyerScanSessionEndResponseToJSON,
  CreateBuyerScanSessionRequest,
  CreateBuyerScanSessionRequestFromJSON,
  CreateBuyerScanSessionRequestToJSON,
  CreateBuyerScanSessionResponse,
  CreateBuyerScanSessionResponseFromJSON,
  CreateBuyerScanSessionResponseToJSON,
  GetBuyerAnywhereResponse,
  GetBuyerAnywhereResponseFromJSON,
  GetBuyerAnywhereResponseToJSON,
  GetBuyerCatalogFacetResponse,
  GetBuyerCatalogFacetResponseFromJSON,
  GetBuyerCatalogFacetResponseToJSON,
  GetBuyerCatalogFxResponse,
  GetBuyerCatalogFxResponseFromJSON,
  GetBuyerCatalogFxResponseToJSON,
  GetBuyerCatalogListingAvailabilityResponse,
  GetBuyerCatalogListingAvailabilityResponseFromJSON,
  GetBuyerCatalogListingAvailabilityResponseToJSON,
  GetBuyerCatalogListingResponse,
  GetBuyerCatalogListingResponseFromJSON,
  GetBuyerCatalogListingResponseToJSON,
  GetBuyerCatalogListingShippingResponse,
  GetBuyerCatalogListingShippingResponseFromJSON,
  GetBuyerCatalogListingShippingResponseToJSON,
  GetBuyerListingLandedCostResponse,
  GetBuyerListingLandedCostResponseFromJSON,
  GetBuyerListingLandedCostResponseToJSON,
  GetBuyerScanSessionResponse,
  GetBuyerScanSessionResponseFromJSON,
  GetBuyerScanSessionResponseToJSON,
  ListBuyerCatalogBrowseResponse,
  ListBuyerCatalogBrowseResponseFromJSON,
  ListBuyerCatalogBrowseResponseToJSON,
  ListBuyerCatalogListingSoldHistoryResponse,
  ListBuyerCatalogListingSoldHistoryResponseFromJSON,
  ListBuyerCatalogListingSoldHistoryResponseToJSON,
  ListBuyerCatalogSearchResponse,
  ListBuyerCatalogSearchResponseFromJSON,
  ListBuyerCatalogSearchResponseToJSON,
  ListBuyerCatalogSellersResponse,
  ListBuyerCatalogSellersResponseFromJSON,
  ListBuyerCatalogSellersResponseToJSON,
  ListBuyerScanSessionsResponse,
  ListBuyerScanSessionsResponseFromJSON,
  ListBuyerScanSessionsResponseToJSON,
} from '../models/index.ts';

export interface CreateBuyerIdentifyOperationRequest {
  createBuyerIdentifyRequest: CreateBuyerIdentifyRequest;
}

export interface CreateBuyerLockonOperationRequest {
  createBuyerLockonRequest: CreateBuyerLockonRequest;
}

export interface CreateBuyerLockonConfirmOperationRequest {
  id: string;
  createBuyerLockonConfirmRequest: CreateBuyerLockonConfirmRequest;
}

export interface CreateBuyerLockonObserveOperationRequest {
  id: string;
  createBuyerLockonObserveRequest?: CreateBuyerLockonObserveRequest;
}

export interface CreateBuyerScanOperationRequest {
  createBuyerScanRequest: CreateBuyerScanRequest;
}

export interface CreateBuyerScanSessionOperationRequest {
  createBuyerScanSessionRequest?: CreateBuyerScanSessionRequest;
}

export interface CreateBuyerScanSessionEndRequest {
  id: string;
}

export interface GetBuyerAnywhereRequest {
  ns: GetBuyerAnywhereNsEnum;
  value: string;
  pagePriceCents?: number;
  currency?: string;
}

export interface GetBuyerCatalogListingRequest {
  slug: string;
}

export interface GetBuyerCatalogListingAvailabilityRequest {
  slug: string;
}

export interface GetBuyerCatalogListingShippingRequest {
  slug: string;
  zip?: string;
  state?: string;
  country?: string;
  quantity?: number;
}

export interface GetBuyerListingLandedCostRequest {
  country: string;
  slug: string;
  postalCode?: string;
  quantity?: number;
}

export interface GetBuyerScanSessionRequest {
  id: string;
}

export interface ListBuyerCatalogBrowseRequest {
  q?: string;
  format?: ListBuyerCatalogBrowseFormatEnum;
  returns?: ListBuyerCatalogBrowseReturnsEnum;
  sold?: ListBuyerCatalogBrowseSoldEnum;
  size?: string;
  color?: string;
  shipsTo?: string;
  sort?: ListBuyerCatalogBrowseSortEnum;
  minPriceCents?: number;
  maxPriceCents?: number;
  page?: number;
  limit?: number;
  brand?: string;
  condition?: string;
  category?: string;
  subcategory?: string;
  freeShipping?: ListBuyerCatalogBrowseFreeShippingEnum;
  localPickup?: ListBuyerCatalogBrowseLocalPickupEnum;
  deals?: ListBuyerCatalogBrowseDealsEnum;
  state?: string;
  zip?: string;
}

export interface ListBuyerCatalogListingSoldHistoryRequest {
  slug: string;
}

export interface ListBuyerCatalogSearchRequest {
  q?: string;
  brand?: string;
  category?: string;
  condition?: string;
  seller?: string;
  minPriceCents?: number;
  maxPriceCents?: number;
  listedAfter?: string;
  inStockOnly?: ListBuyerCatalogSearchInStockOnlyEnum;
  sort?: ListBuyerCatalogSearchSortEnum;
  limit?: number;
  cursor?: string;
}

export interface ListBuyerCatalogSellersRequest {
  q: string;
  limit?: number;
}

export class BuyerCatalogApi extends runtime.BaseAPI {

  /**
   * The gesture endpoint for Live Shop. Runs a cost ladder: a decoded BARCODE resolves in ~50ms for nothing; failing that, self-hosted CLIP matches the catalogue; failing that, a vision model names it (the only rung that costs anything, capped per buyer per day). `hud` is pre-formatted for a 600×600 lens — one headline, one subline, up to three fact chips and exactly ONE action, because a pinch cannot choose between buttons. A vision label is WORDS, never an identity: it names the thing so the buyer can search, and never drives a price comparison.
   * Identify a held object and return a HUD-ready answer.
   */
  async createBuyerIdentifyRaw(requestParameters: CreateBuyerIdentifyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerIdentifyResponse>> {
    if (requestParameters.createBuyerIdentifyRequest === null || requestParameters.createBuyerIdentifyRequest === undefined) {
      throw new runtime.RequiredError('createBuyerIdentifyRequest','Required parameter requestParameters.createBuyerIdentifyRequest was null or undefined when calling createBuyerIdentify.');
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
      path: `/v1/buyer/identify`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerIdentifyRequestToJSON(requestParameters.createBuyerIdentifyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerIdentifyResponseFromJSON(jsonValue));
  }

  /**
   * The gesture endpoint for Live Shop. Runs a cost ladder: a decoded BARCODE resolves in ~50ms for nothing; failing that, self-hosted CLIP matches the catalogue; failing that, a vision model names it (the only rung that costs anything, capped per buyer per day). `hud` is pre-formatted for a 600×600 lens — one headline, one subline, up to three fact chips and exactly ONE action, because a pinch cannot choose between buttons. A vision label is WORDS, never an identity: it names the thing so the buyer can search, and never drives a price comparison.
   * Identify a held object and return a HUD-ready answer.
   */
  async createBuyerIdentify(requestParameters: CreateBuyerIdentifyOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerIdentifyResponse> {
    const response = await this.createBuyerIdentifyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open this when on-device tracking acquires an object, then post observations to it as the buyer turns the thing over. The answer improves as evidence arrives — the style code inside a shoe settles what the front of it could not.
   * Lock on to an object the buyer is holding.
   */
  async createBuyerLockonRaw(requestParameters: CreateBuyerLockonOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerLockonResponse>> {
    if (requestParameters.createBuyerLockonRequest === null || requestParameters.createBuyerLockonRequest === undefined) {
      throw new runtime.RequiredError('createBuyerLockonRequest','Required parameter requestParameters.createBuyerLockonRequest was null or undefined when calling createBuyerLockon.');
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
      path: `/v1/buyer/lockons`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerLockonRequestToJSON(requestParameters.createBuyerLockonRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerLockonResponseFromJSON(jsonValue));
  }

  /**
   * Open this when on-device tracking acquires an object, then post observations to it as the buyer turns the thing over. The answer improves as evidence arrives — the style code inside a shoe settles what the front of it could not.
   * Lock on to an object the buyer is holding.
   */
  async createBuyerLockon(requestParameters: CreateBuyerLockonOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerLockonResponse> {
    const response = await this.createBuyerLockonRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Promotes a text match to a CONFIRMED identity — the strongest evidence in the system, because a person holding the object said yes. Validated against the candidates we actually offered, so it cannot be claimed about an arbitrary product.
   * The buyer picked one of the candidates.
   */
  async createBuyerLockonConfirmRaw(requestParameters: CreateBuyerLockonConfirmOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerLockonConfirmResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerLockonConfirm.');
    }

    if (requestParameters.createBuyerLockonConfirmRequest === null || requestParameters.createBuyerLockonConfirmRequest === undefined) {
      throw new runtime.RequiredError('createBuyerLockonConfirmRequest','Required parameter requestParameters.createBuyerLockonConfirmRequest was null or undefined when calling createBuyerLockonConfirm.');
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
      path: `/v1/buyer/lockons/{id}/confirm`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerLockonConfirmRequestToJSON(requestParameters.createBuyerLockonConfirmRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerLockonConfirmResponseFromJSON(jsonValue));
  }

  /**
   * Promotes a text match to a CONFIRMED identity — the strongest evidence in the system, because a person holding the object said yes. Validated against the candidates we actually offered, so it cannot be claimed about an arbitrary product.
   * The buyer picked one of the candidates.
   */
  async createBuyerLockonConfirm(requestParameters: CreateBuyerLockonConfirmOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerLockonConfirmResponse> {
    const response = await this.createBuyerLockonConfirmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send only what you LEARNED: a decoded barcode, newly-read OCR text, or a frame when neither settled it. Do not post every frame — tracking and decoding happen on-device for free, and this endpoint is for evidence, not video. Evidence is RANKED (confirmed > barcode > ocr > visual), so a late weak reading can never overwrite a strong early one. When text evidence finds several products, `candidates` comes back for the buyer to pick from — a vision label is words, and only a human confirmation turns it into an identity we will price against.
   * Add what this frame revealed, and get the current best answer.
   */
  async createBuyerLockonObserveRaw(requestParameters: CreateBuyerLockonObserveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerLockonConfirmResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerLockonObserve.');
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
      path: `/v1/buyer/lockons/{id}/observe`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerLockonObserveRequestToJSON(requestParameters.createBuyerLockonObserveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerLockonConfirmResponseFromJSON(jsonValue));
  }

  /**
   * Send only what you LEARNED: a decoded barcode, newly-read OCR text, or a frame when neither settled it. Do not post every frame — tracking and decoding happen on-device for free, and this endpoint is for evidence, not video. Evidence is RANKED (confirmed > barcode > ocr > visual), so a late weak reading can never overwrite a strong early one. When text evidence finds several products, `candidates` comes back for the buyer to pick from — a vision label is words, and only a human confirmation turns it into an identity we will price against.
   * Add what this frame revealed, and get the current best answer.
   */
  async createBuyerLockonObserve(requestParameters: CreateBuyerLockonObserveOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerLockonConfirmResponse> {
    const response = await this.createBuyerLockonObserveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send a barcode identifier OR a photo. A BARCODE establishes identity, so the response carries a full price verdict across Crossly and other retailers. A PHOTO establishes resemblance only: you get visual matches from the Crossly catalogue, and a price verdict ONLY if the matched listing carries a real identifier. When it does not, `comparable` is false and there is no verdict — a price comparison built on a visual guess is a claim about a different product. Most second-hand items have no identifier by nature, so this is expected rather than a failure.
   * Identify a physical item and find the cheapest place to buy it.
   */
  async createBuyerScanRaw(requestParameters: CreateBuyerScanOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerScanResponse>> {
    if (requestParameters.createBuyerScanRequest === null || requestParameters.createBuyerScanRequest === undefined) {
      throw new runtime.RequiredError('createBuyerScanRequest','Required parameter requestParameters.createBuyerScanRequest was null or undefined when calling createBuyerScan.');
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
      path: `/v1/buyer/scan`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerScanRequestToJSON(requestParameters.createBuyerScanRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerScanResponseFromJSON(jsonValue));
  }

  /**
   * Send a barcode identifier OR a photo. A BARCODE establishes identity, so the response carries a full price verdict across Crossly and other retailers. A PHOTO establishes resemblance only: you get visual matches from the Crossly catalogue, and a price verdict ONLY if the matched listing carries a real identifier. When it does not, `comparable` is false and there is no verdict — a price comparison built on a visual guess is a claim about a different product. Most second-hand items have no identifier by nature, so this is expected rather than a failure.
   * Identify a physical item and find the cheapest place to buy it.
   */
  async createBuyerScan(requestParameters: CreateBuyerScanOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerScanResponse> {
    const response = await this.createBuyerScanRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Call this when the glasses connect, then pass the returned id as `sessionId` on each scan. Opening a session CLOSES any other live one — a person is in one shop at a time, and two live sessions split a trip across both.
   * Open a Live Shop session.
   */
  async createBuyerScanSessionRaw(requestParameters: CreateBuyerScanSessionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerScanSessionResponse>> {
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
      path: `/v1/buyer/scan/sessions`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerScanSessionRequestToJSON(requestParameters.createBuyerScanSessionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerScanSessionResponseFromJSON(jsonValue));
  }

  /**
   * Call this when the glasses connect, then pass the returned id as `sessionId` on each scan. Opening a session CLOSES any other live one — a person is in one shop at a time, and two live sessions split a trip across both.
   * Open a Live Shop session.
   */
  async createBuyerScanSession(requestParameters: CreateBuyerScanSessionOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateBuyerScanSessionResponse> {
    const response = await this.createBuyerScanSessionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Close a Live Shop session.
   */
  async createBuyerScanSessionEndRaw(requestParameters: CreateBuyerScanSessionEndRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerScanSessionEndResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerScanSessionEnd.');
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
      path: `/v1/buyer/scan/sessions/{id}/end`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerScanSessionEndResponseFromJSON(jsonValue));
  }

  /**
   * Close a Live Shop session.
   */
  async createBuyerScanSessionEnd(requestParameters: CreateBuyerScanSessionEndRequest, initOverrides?: RequestInit): Promise<CreateBuyerScanSessionEndResponse> {
    const response = await this.createBuyerScanSessionEndRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Answers with a VERDICT, not a list: crossly_best, offsite_cheaper, offsite_only or no_match. Offsite offers come from licensed affiliate product feeds, are ranked CHEAPEST-FIRST — commission only ever breaks a sub-$1 tie — and only appear when they beat the price you passed in. `shippingUnknown: true` means a compared price omitted postage, so present the result as \"before postage\" rather than as a delivered total. Crossly wins ties within $1; beyond that the honest answer wins.
   * Cheapest source for an item — Crossly first, then other retailers.
   */
  async getBuyerAnywhereRaw(requestParameters: GetBuyerAnywhereRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerAnywhereResponse>> {
    if (requestParameters.ns === null || requestParameters.ns === undefined) {
      throw new runtime.RequiredError('ns','Required parameter requestParameters.ns was null or undefined when calling getBuyerAnywhere.');
    }

    if (requestParameters.value === null || requestParameters.value === undefined) {
      throw new runtime.RequiredError('value','Required parameter requestParameters.value was null or undefined when calling getBuyerAnywhere.');
    }

    const queryParameters: any = {};

    if (requestParameters.ns !== undefined) {
      queryParameters['ns'] = requestParameters.ns;
    }

    if (requestParameters.value !== undefined) {
      queryParameters['value'] = requestParameters.value;
    }

    if (requestParameters.pagePriceCents !== undefined) {
      queryParameters['pagePriceCents'] = requestParameters.pagePriceCents;
    }

    if (requestParameters.currency !== undefined) {
      queryParameters['currency'] = requestParameters.currency;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/anywhere`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerAnywhereResponseFromJSON(jsonValue));
  }

  /**
   * Answers with a VERDICT, not a list: crossly_best, offsite_cheaper, offsite_only or no_match. Offsite offers come from licensed affiliate product feeds, are ranked CHEAPEST-FIRST — commission only ever breaks a sub-$1 tie — and only appear when they beat the price you passed in. `shippingUnknown: true` means a compared price omitted postage, so present the result as \"before postage\" rather than as a delivered total. Crossly wins ties within $1; beyond that the honest answer wins.
   * Cheapest source for an item — Crossly first, then other retailers.
   */
  async getBuyerAnywhere(requestParameters: GetBuyerAnywhereRequest, initOverrides?: RequestInit): Promise<GetBuyerAnywhereResponse> {
    const response = await this.getBuyerAnywhereRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The vocabulary the search filters accept. Counts are live, so a filter built from this will never return an empty page for a value that has since sold out.
   * Brands, categories and conditions that currently have stock.
   */
  async getBuyerCatalogFacetRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCatalogFacetResponse>> {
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
      path: `/v1/buyer/catalog/facets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCatalogFacetResponseFromJSON(jsonValue));
  }

  /**
   * The vocabulary the search filters accept. Counts are live, so a filter built from this will never return an empty page for a value that has since sold out.
   * Brands, categories and conditions that currently have stock.
   */
  async getBuyerCatalogFacet(initOverrides?: RequestInit): Promise<GetBuyerCatalogFacetResponse> {
    const response = await this.getBuyerCatalogFacetRaw(initOverrides);
    return await response.value();
  }

  /**
   * ECB daily reference rates rebased to US dollars: `rates.EUR = 0.92` means $1 ≈ €0.92. `asOf` is the ECB publication date (null until the first refresh). For showing an approximate price only — every Crossly price and charge is in USD, and the card issuer sets the final exchange rate.
   * Display-only exchange rates (units per 1 USD).
   */
  async getBuyerCatalogFxRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCatalogFxResponse>> {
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
      path: `/v1/buyer/catalog/fx`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCatalogFxResponseFromJSON(jsonValue));
  }

  /**
   * ECB daily reference rates rebased to US dollars: `rates.EUR = 0.92` means $1 ≈ €0.92. `asOf` is the ECB publication date (null until the first refresh). For showing an approximate price only — every Crossly price and charge is in USD, and the card issuer sets the final exchange rate.
   * Display-only exchange rates (units per 1 USD).
   */
  async getBuyerCatalogFx(initOverrides?: RequestInit): Promise<GetBuyerCatalogFxResponse> {
    const response = await this.getBuyerCatalogFxRaw(initOverrides);
    return await response.value();
  }

  /**
   * One listing, in full.
   */
  async getBuyerCatalogListingRaw(requestParameters: GetBuyerCatalogListingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCatalogListingResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerCatalogListing.');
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
      path: `/v1/buyer/catalog/listings/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCatalogListingResponseFromJSON(jsonValue));
  }

  /**
   * One listing, in full.
   */
  async getBuyerCatalogListing(requestParameters: GetBuyerCatalogListingRequest, initOverrides?: RequestInit): Promise<GetBuyerCatalogListingResponse> {
    const response = await this.getBuyerCatalogListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The cheapest endpoint here, and the one to poll if you are going to poll — a single indexed row, no joins beyond stock, and an ETag so an unchanged answer is a 304. If you want to be TOLD instead of asking, create a monitor.
   * Is it still buyable, and at what price.
   */
  async getBuyerCatalogListingAvailabilityRaw(requestParameters: GetBuyerCatalogListingAvailabilityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCatalogListingAvailabilityResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerCatalogListingAvailability.');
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
      path: `/v1/buyer/catalog/listings/{slug}/availability`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCatalogListingAvailabilityResponseFromJSON(jsonValue));
  }

  /**
   * The cheapest endpoint here, and the one to poll if you are going to poll — a single indexed row, no joins beyond stock, and an ETag so an unchanged answer is a 304. If you want to be TOLD instead of asking, create a monitor.
   * Is it still buyable, and at what price.
   */
  async getBuyerCatalogListingAvailability(requestParameters: GetBuyerCatalogListingAvailabilityRequest, initOverrides?: RequestInit): Promise<GetBuyerCatalogListingAvailabilityResponse> {
    const response = await this.getBuyerCatalogListingAvailabilityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Lists every shipping service the seller offers to `country` (default: the seller’s own country) with its price for `quantity` units and its delivery window in business days (handling included). `zip` is required for a domestic quote; `state` is optional. `shipsToCountry: false` means the seller does not ship there (`noShipMessage` says why); `partial: true` means a ZIP or postcode could change the answer. Pass a service `id` as `shippingServiceId` to POST /api/v1/buyer/checkout, or in `shippingServiceBySeller` to POST /api/v1/buyer/cart/quote. A seller on \"buyer pays: calculated\" prices each allowed carrier service from the live label rate for this parcel plus their handling fee (rates cached 15 minutes): those services carry `carrier` and `carrierService`, and `calculatedAtCheckout: true` means a ZIP is needed first.
   * Shipping services and prices to a destination.
   */
  async getBuyerCatalogListingShippingRaw(requestParameters: GetBuyerCatalogListingShippingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerCatalogListingShippingResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerCatalogListingShipping.');
    }

    const queryParameters: any = {};

    if (requestParameters.zip !== undefined) {
      queryParameters['zip'] = requestParameters.zip;
    }

    if (requestParameters.state !== undefined) {
      queryParameters['state'] = requestParameters.state;
    }

    if (requestParameters.country !== undefined) {
      queryParameters['country'] = requestParameters.country;
    }

    if (requestParameters.quantity !== undefined) {
      queryParameters['quantity'] = requestParameters.quantity;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/listings/{slug}/shipping`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerCatalogListingShippingResponseFromJSON(jsonValue));
  }

  /**
   * Lists every shipping service the seller offers to `country` (default: the seller’s own country) with its price for `quantity` units and its delivery window in business days (handling included). `zip` is required for a domestic quote; `state` is optional. `shipsToCountry: false` means the seller does not ship there (`noShipMessage` says why); `partial: true` means a ZIP or postcode could change the answer. Pass a service `id` as `shippingServiceId` to POST /api/v1/buyer/checkout, or in `shippingServiceBySeller` to POST /api/v1/buyer/cart/quote. A seller on \"buyer pays: calculated\" prices each allowed carrier service from the live label rate for this parcel plus their handling fee (rates cached 15 minutes): those services carry `carrier` and `carrierService`, and `calculatedAtCheckout: true` means a ZIP is needed first.
   * Shipping services and prices to a destination.
   */
  async getBuyerCatalogListingShipping(requestParameters: GetBuyerCatalogListingShippingRequest, initOverrides?: RequestInit): Promise<GetBuyerCatalogListingShippingResponse> {
    const response = await this.getBuyerCatalogListingShippingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Quotes the import duties, import taxes and fees for this listing shipped to `country` (ISO 3166-1 alpha-2), using the cheapest shipping service the seller offers there. `status: included` means checkout charges them now and the parcel ships DDP — no bill at the door; `unavailable` means it ships DDU and `notice` says the carrier or customs may charge on delivery; `none` means the parcel does not cross a border. Amounts are US-dollar cents. Answers 503 with `missingEnv` when landed-cost quoting is not configured on this deployment.
   * Import duties, taxes and fees to a country (landed cost).
   */
  async getBuyerListingLandedCostRaw(requestParameters: GetBuyerListingLandedCostRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerListingLandedCostResponse>> {
    if (requestParameters.country === null || requestParameters.country === undefined) {
      throw new runtime.RequiredError('country','Required parameter requestParameters.country was null or undefined when calling getBuyerListingLandedCost.');
    }

    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getBuyerListingLandedCost.');
    }

    const queryParameters: any = {};

    if (requestParameters.country !== undefined) {
      queryParameters['country'] = requestParameters.country;
    }

    if (requestParameters.postalCode !== undefined) {
      queryParameters['postalCode'] = requestParameters.postalCode;
    }

    if (requestParameters.quantity !== undefined) {
      queryParameters['quantity'] = requestParameters.quantity;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/listings/{slug}/landed-cost`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerListingLandedCostResponseFromJSON(jsonValue));
  }

  /**
   * Quotes the import duties, import taxes and fees for this listing shipped to `country` (ISO 3166-1 alpha-2), using the cheapest shipping service the seller offers there. `status: included` means checkout charges them now and the parcel ships DDP — no bill at the door; `unavailable` means it ships DDU and `notice` says the carrier or customs may charge on delivery; `none` means the parcel does not cross a border. Amounts are US-dollar cents. Answers 503 with `missingEnv` when landed-cost quoting is not configured on this deployment.
   * Import duties, taxes and fees to a country (landed cost).
   */
  async getBuyerListingLandedCost(requestParameters: GetBuyerListingLandedCostRequest, initOverrides?: RequestInit): Promise<GetBuyerListingLandedCostResponse> {
    const response = await this.getBuyerListingLandedCostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Verdicts are returned EXACTLY as they were given at the time, not re-priced. A history screen that silently refreshes old prices shows a saving that was never actually on offer.
   * One trip and everything it found.
   */
  async getBuyerScanSessionRaw(requestParameters: GetBuyerScanSessionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerScanSessionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerScanSession.');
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
      path: `/v1/buyer/scan/sessions/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerScanSessionResponseFromJSON(jsonValue));
  }

  /**
   * Verdicts are returned EXACTLY as they were given at the time, not re-priced. A history screen that silently refreshes old prices shows a saving that was never actually on offer.
   * One trip and everything it found.
   */
  async getBuyerScanSession(requestParameters: GetBuyerScanSessionRequest, initOverrides?: RequestInit): Promise<GetBuyerScanSessionResponse> {
    const response = await this.getBuyerScanSessionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Page-numbered and capped at 50 pages of up to 60, like the storefront. For walking the whole catalogue use /v1/buyer/catalog/search, which pages by cursor. Prices are integer CENTS (`minPriceCents=2500` is $25.00). `sold=true` returns recent sales of matching listings (last 90 days) with `soldPriceCents` and `soldAt`, instead of live stock.
   * Browse the way the shop does — buying format, returns, size, color, sold items, Best Match.
   */
  async listBuyerCatalogBrowseRaw(requestParameters: ListBuyerCatalogBrowseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerCatalogBrowseResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.format !== undefined) {
      queryParameters['format'] = requestParameters.format;
    }

    if (requestParameters.returns !== undefined) {
      queryParameters['returns'] = requestParameters.returns;
    }

    if (requestParameters.sold !== undefined) {
      queryParameters['sold'] = requestParameters.sold;
    }

    if (requestParameters.size !== undefined) {
      queryParameters['size'] = requestParameters.size;
    }

    if (requestParameters.color !== undefined) {
      queryParameters['color'] = requestParameters.color;
    }

    if (requestParameters.shipsTo !== undefined) {
      queryParameters['shipsTo'] = requestParameters.shipsTo;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    if (requestParameters.minPriceCents !== undefined) {
      queryParameters['minPriceCents'] = requestParameters.minPriceCents;
    }

    if (requestParameters.maxPriceCents !== undefined) {
      queryParameters['maxPriceCents'] = requestParameters.maxPriceCents;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.brand !== undefined) {
      queryParameters['brand'] = requestParameters.brand;
    }

    if (requestParameters.condition !== undefined) {
      queryParameters['condition'] = requestParameters.condition;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.subcategory !== undefined) {
      queryParameters['subcategory'] = requestParameters.subcategory;
    }

    if (requestParameters.freeShipping !== undefined) {
      queryParameters['freeShipping'] = requestParameters.freeShipping;
    }

    if (requestParameters.localPickup !== undefined) {
      queryParameters['localPickup'] = requestParameters.localPickup;
    }

    if (requestParameters.deals !== undefined) {
      queryParameters['deals'] = requestParameters.deals;
    }

    if (requestParameters.state !== undefined) {
      queryParameters['state'] = requestParameters.state;
    }

    if (requestParameters.zip !== undefined) {
      queryParameters['zip'] = requestParameters.zip;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/browse`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerCatalogBrowseResponseFromJSON(jsonValue));
  }

  /**
   * Page-numbered and capped at 50 pages of up to 60, like the storefront. For walking the whole catalogue use /v1/buyer/catalog/search, which pages by cursor. Prices are integer CENTS (`minPriceCents=2500` is $25.00). `sold=true` returns recent sales of matching listings (last 90 days) with `soldPriceCents` and `soldAt`, instead of live stock.
   * Browse the way the shop does — buying format, returns, size, color, sold items, Best Match.
   */
  async listBuyerCatalogBrowse(requestParameters: ListBuyerCatalogBrowseRequest = {}, initOverrides?: RequestInit): Promise<ListBuyerCatalogBrowseResponse> {
    const response = await this.listBuyerCatalogBrowseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * This listing only — never \"similar items\", which would mean matching other listings by resemblance. Prices are per unit, in cents, excluding shipping and tax.
   * What THIS listing has sold for, newest first (last 50), with the median.
   */
  async listBuyerCatalogListingSoldHistoryRaw(requestParameters: ListBuyerCatalogListingSoldHistoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerCatalogListingSoldHistoryResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listBuyerCatalogListingSoldHistory.');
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
      path: `/v1/buyer/catalog/listings/{slug}/sold-history`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerCatalogListingSoldHistoryResponseFromJSON(jsonValue));
  }

  /**
   * This listing only — never \"similar items\", which would mean matching other listings by resemblance. Prices are per unit, in cents, excluding shipping and tax.
   * What THIS listing has sold for, newest first (last 50), with the median.
   */
  async listBuyerCatalogListingSoldHistory(requestParameters: ListBuyerCatalogListingSoldHistoryRequest, initOverrides?: RequestInit): Promise<ListBuyerCatalogListingSoldHistoryResponse> {
    const response = await this.listBuyerCatalogListingSoldHistoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Keyset-paginated. Pass the `nextCursor` you were given back as `cursor`; page 500 costs the same as page 1. Cursors are opaque — do not parse them. Responses carry an ETag: send it back as If-None-Match and an unchanged page answers 304, which is free. `sort=popular` is deliberately unavailable, because a cursor into a continuously-reordering list silently skips rows.
   * Search the Crossly catalogue.
   */
  async listBuyerCatalogSearchRaw(requestParameters: ListBuyerCatalogSearchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerCatalogSearchResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.brand !== undefined) {
      queryParameters['brand'] = requestParameters.brand;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.condition !== undefined) {
      queryParameters['condition'] = requestParameters.condition;
    }

    if (requestParameters.seller !== undefined) {
      queryParameters['seller'] = requestParameters.seller;
    }

    if (requestParameters.minPriceCents !== undefined) {
      queryParameters['minPriceCents'] = requestParameters.minPriceCents;
    }

    if (requestParameters.maxPriceCents !== undefined) {
      queryParameters['maxPriceCents'] = requestParameters.maxPriceCents;
    }

    if (requestParameters.listedAfter !== undefined) {
      queryParameters['listedAfter'] = requestParameters.listedAfter;
    }

    if (requestParameters.inStockOnly !== undefined) {
      queryParameters['inStockOnly'] = requestParameters.inStockOnly;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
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
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/search`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerCatalogSearchResponseFromJSON(jsonValue));
  }

  /**
   * Keyset-paginated. Pass the `nextCursor` you were given back as `cursor`; page 500 costs the same as page 1. Cursors are opaque — do not parse them. Responses carry an ETag: send it back as If-None-Match and an unchanged page answers 304, which is free. `sort=popular` is deliberately unavailable, because a cursor into a continuously-reordering list silently skips rows.
   * Search the Crossly catalogue.
   */
  async listBuyerCatalogSearch(requestParameters: ListBuyerCatalogSearchRequest = {}, initOverrides?: RequestInit): Promise<ListBuyerCatalogSearchResponse> {
    const response = await this.listBuyerCatalogSearchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Only shops that have listed on Crossly. Exact matches first, then prefix, then by live listing count.
   * Find a seller by shop handle or shop name.
   */
  async listBuyerCatalogSellersRaw(requestParameters: ListBuyerCatalogSellersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerCatalogSellersResponse>> {
    if (requestParameters.q === null || requestParameters.q === undefined) {
      throw new runtime.RequiredError('q','Required parameter requestParameters.q was null or undefined when calling listBuyerCatalogSellers.');
    }

    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/catalog/sellers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerCatalogSellersResponseFromJSON(jsonValue));
  }

  /**
   * Only shops that have listed on Crossly. Exact matches first, then prefix, then by live listing count.
   * Find a seller by shop handle or shop name.
   */
  async listBuyerCatalogSellers(requestParameters: ListBuyerCatalogSellersRequest, initOverrides?: RequestInit): Promise<ListBuyerCatalogSellersResponse> {
    const response = await this.listBuyerCatalogSellersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your scanning trips, newest first.
   */
  async listBuyerScanSessionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerScanSessionsResponse>> {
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
      path: `/v1/buyer/scan/sessions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerScanSessionsResponseFromJSON(jsonValue));
  }

  /**
   * Your scanning trips, newest first.
   */
  async listBuyerScanSessions(initOverrides?: RequestInit): Promise<ListBuyerScanSessionsResponse> {
    const response = await this.listBuyerScanSessionsRaw(initOverrides);
    return await response.value();
  }

}

export enum GetBuyerAnywhereNsEnum {
  Discogs = 'discogs',
  Tcgplayer = 'tcgplayer',
  Gtin = 'gtin',
  StyleCode = 'style_code',
  LegoSet = 'lego_set',
  Asin = 'asin'
}
export enum ListBuyerCatalogBrowseFormatEnum {
  Auction = 'auction',
  BuyItNow = 'buy_it_now',
  Offers = 'offers'
}
export enum ListBuyerCatalogBrowseReturnsEnum {
  True = 'true',
  False = 'false'
}
export enum ListBuyerCatalogBrowseSoldEnum {
  True = 'true',
  False = 'false'
}
export enum ListBuyerCatalogBrowseSortEnum {
  BestMatch = 'best_match',
  Newest = 'newest',
  PriceLow = 'price_low',
  PriceHigh = 'price_high',
  Popular = 'popular',
  EndingSoon = 'ending_soon'
}
export enum ListBuyerCatalogBrowseFreeShippingEnum {
  True = 'true',
  False = 'false'
}
export enum ListBuyerCatalogBrowseLocalPickupEnum {
  True = 'true',
  False = 'false'
}
export enum ListBuyerCatalogBrowseDealsEnum {
  True = 'true',
  False = 'false'
}
export enum ListBuyerCatalogSearchInStockOnlyEnum {
  True = 'true',
  False = 'false'
}
export enum ListBuyerCatalogSearchSortEnum {
  Newest = 'newest',
  PriceLow = 'price_low',
  PriceHigh = 'price_high'
}
