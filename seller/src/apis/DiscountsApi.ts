import * as runtime from '../runtime.ts';
import {
  CreateAutomaticDiscountPreviewRequest,
  CreateAutomaticDiscountPreviewRequestFromJSON,
  CreateAutomaticDiscountPreviewRequestToJSON,
  CreateAutomaticDiscountPreviewResponse,
  CreateAutomaticDiscountPreviewResponseFromJSON,
  CreateAutomaticDiscountPreviewResponseToJSON,
  CreateAutomaticDiscountRequest,
  CreateAutomaticDiscountRequestFromJSON,
  CreateAutomaticDiscountRequestToJSON,
  CreateAutomaticDiscountResponse,
  CreateAutomaticDiscountResponseFromJSON,
  CreateAutomaticDiscountResponseToJSON,
  CreateDiscountCodeGenerateRequest,
  CreateDiscountCodeGenerateRequestFromJSON,
  CreateDiscountCodeGenerateRequestToJSON,
  CreateDiscountCodeGenerateResponse,
  CreateDiscountCodeGenerateResponseFromJSON,
  CreateDiscountCodeGenerateResponseToJSON,
  CreateDiscountCodePauseAllRequest,
  CreateDiscountCodePauseAllRequestFromJSON,
  CreateDiscountCodePauseAllRequestToJSON,
  CreateDiscountCodePauseAllResponse,
  CreateDiscountCodePauseAllResponseFromJSON,
  CreateDiscountCodePauseAllResponseToJSON,
  CreateDiscountCodeRequest,
  CreateDiscountCodeRequestFromJSON,
  CreateDiscountCodeRequestToJSON,
  CreateDiscountHolderResponse,
  CreateDiscountHolderResponseFromJSON,
  CreateDiscountHolderResponseToJSON,
  CreateDiscountOfferRuleSendNowResponse,
  CreateDiscountOfferRuleSendNowResponseFromJSON,
  CreateDiscountOfferRuleSendNowResponseToJSON,
  CreateDiscountSaleEndResponse,
  CreateDiscountSaleEndResponseFromJSON,
  CreateDiscountSaleEndResponseToJSON,
  CreateDiscountSaleResponse,
  CreateDiscountSaleResponseFromJSON,
  CreateDiscountSaleResponseToJSON,
  CreatePromoRulePreviewRequest,
  CreatePromoRulePreviewRequestFromJSON,
  CreatePromoRulePreviewRequestToJSON,
  CreatePromoRulePreviewResponse,
  CreatePromoRulePreviewResponseFromJSON,
  CreatePromoRulePreviewResponseToJSON,
  CreatePromoRuleRequest,
  CreatePromoRuleRequestFromJSON,
  CreatePromoRuleRequestToJSON,
  CreatePromoRuleStatusRequest,
  CreatePromoRuleStatusRequestFromJSON,
  CreatePromoRuleStatusRequestToJSON,
  DeleteLiveClipResponse,
  DeleteLiveClipResponseFromJSON,
  DeleteLiveClipResponseToJSON,
  DiscountCodeResponse,
  DiscountCodeResponseFromJSON,
  DiscountCodeResponseToJSON,
  DiscountGiftCardResponse,
  DiscountGiftCardResponseFromJSON,
  DiscountGiftCardResponseToJSON,
  GetDiscountCodeResponse,
  GetDiscountCodeResponseFromJSON,
  GetDiscountCodeResponseToJSON,
  GetDiscountCodeShareResponse,
  GetDiscountCodeShareResponseFromJSON,
  GetDiscountCodeShareResponseToJSON,
  GetDiscountGiftCardSettingResponse,
  GetDiscountGiftCardSettingResponseFromJSON,
  GetDiscountGiftCardSettingResponseToJSON,
  GetDiscountHolderResponse,
  GetDiscountHolderResponseFromJSON,
  GetDiscountHolderResponseToJSON,
  GetDiscountOfferRuleResponse,
  GetDiscountOfferRuleResponseFromJSON,
  GetDiscountOfferRuleResponseToJSON,
  ListAutomaticDiscountsResponse,
  ListAutomaticDiscountsResponseFromJSON,
  ListAutomaticDiscountsResponseToJSON,
  ListDiscountCodeRedemptionsResponse,
  ListDiscountCodeRedemptionsResponseFromJSON,
  ListDiscountCodeRedemptionsResponseToJSON,
  ListDiscountCodesResponse,
  ListDiscountCodesResponseFromJSON,
  ListDiscountCodesResponseToJSON,
  ListDiscountGiftCardsResponse,
  ListDiscountGiftCardsResponseFromJSON,
  ListDiscountGiftCardsResponseToJSON,
  ListDiscountHoldersResponse,
  ListDiscountHoldersResponseFromJSON,
  ListDiscountHoldersResponseToJSON,
  ListDiscountSalesResponse,
  ListDiscountSalesResponseFromJSON,
  ListDiscountSalesResponseToJSON,
  ListPromoRulesResponse,
  ListPromoRulesResponseFromJSON,
  ListPromoRulesResponseToJSON,
  ListWorkflowRunsResponse,
  ListWorkflowRunsResponseFromJSON,
  ListWorkflowRunsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  PromoRuleResponse,
  PromoRuleResponseFromJSON,
  PromoRuleResponseToJSON,
  UpdateDiscountCodeRequest,
  UpdateDiscountCodeRequestFromJSON,
  UpdateDiscountCodeRequestToJSON,
} from '../models/index.ts';

export interface CreateAutomaticDiscountOperationRequest {
  createAutomaticDiscountRequest: CreateAutomaticDiscountRequest;
}

export interface CreateAutomaticDiscountPreviewOperationRequest {
  createAutomaticDiscountPreviewRequest: CreateAutomaticDiscountPreviewRequest;
}

export interface CreateDiscountCodeOperationRequest {
  createDiscountCodeRequest: CreateDiscountCodeRequest;
}

export interface CreateDiscountCodeGenerateOperationRequest {
  id: string;
  createDiscountCodeGenerateRequest: CreateDiscountCodeGenerateRequest;
}

export interface CreateDiscountCodePauseAllOperationRequest {
  createDiscountCodePauseAllRequest: CreateDiscountCodePauseAllRequest;
}

export interface CreateDiscountCodeStatusRequest {
  id: string;
  createPromoRuleStatusRequest: CreatePromoRuleStatusRequest;
}

export interface CreateDiscountGiftCardResendRequest {
  id: string;
}

export interface CreateDiscountGiftCardVoidRequest {
  id: string;
}

export interface CreateDiscountSaleEndRequest {
  id: string;
}

export interface CreatePromoRuleOperationRequest {
  createPromoRuleRequest: CreatePromoRuleRequest;
}

export interface CreatePromoRulePreviewOperationRequest {
  createPromoRulePreviewRequest: CreatePromoRulePreviewRequest;
}

export interface CreatePromoRuleStatusOperationRequest {
  id: string;
  createPromoRuleStatusRequest: CreatePromoRuleStatusRequest;
}

export interface DeleteAutomaticDiscountRequest {
  id: string;
}

export interface DeleteDiscountHolderRequest {
  id: string;
}

export interface DeletePromoRuleRequest {
  id: string;
}

export interface GetDiscountCodeRequest {
  id: string;
}

export interface GetDiscountCodeShareRequest {
  id: string;
}

export interface GetDiscountHolderRequest {
  id: string;
}

export interface GetPromoRuleRequest {
  id: string;
}

export interface ListAutomaticDiscountsRequest {
  q?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}

export interface ListDiscountCodeRedemptionsRequest {
  id: string;
  limit?: number;
  offset?: number;
}

export interface ListDiscountCodesRequest {
  q?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}

export interface ListDiscountHoldersRequest {
  q?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}

export interface ListDiscountSalesRequest {
  status?: ListDiscountSalesStatusEnum;
}

export interface ListPromoRulesRequest {
  archived?: boolean;
}

export interface UpdateAutomaticDiscountRequest {
  id: string;
  createAutomaticDiscountRequest: CreateAutomaticDiscountRequest;
}

export interface UpdateDiscountCodeOperationRequest {
  id: string;
  updateDiscountCodeRequest: UpdateDiscountCodeRequest;
}

export interface UpdateDiscountHolderRequest {
  id: string;
}

export interface UpdatePromoRuleRequest {
  id: string;
  createPromoRuleRequest: CreatePromoRuleRequest;
}

export class DiscountsApi extends runtime.BaseAPI {

  /**
   * Create an automatic discount.
   */
  async createAutomaticDiscountRaw(requestParameters: CreateAutomaticDiscountOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAutomaticDiscountResponse>> {
    if (requestParameters.createAutomaticDiscountRequest === null || requestParameters.createAutomaticDiscountRequest === undefined) {
      throw new runtime.RequiredError('createAutomaticDiscountRequest','Required parameter requestParameters.createAutomaticDiscountRequest was null or undefined when calling createAutomaticDiscount.');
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
      path: `/v1/automatic-discounts`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAutomaticDiscountRequestToJSON(requestParameters.createAutomaticDiscountRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAutomaticDiscountResponseFromJSON(jsonValue));
  }

  /**
   * Create an automatic discount.
   */
  async createAutomaticDiscount(requestParameters: CreateAutomaticDiscountOperationRequest, initOverrides?: RequestInit): Promise<CreateAutomaticDiscountResponse> {
    const response = await this.createAutomaticDiscountRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Preview a hypothetical cart of your listings against your automatic discounts (or an unsaved draft): what each line gets.
   */
  async createAutomaticDiscountPreviewRaw(requestParameters: CreateAutomaticDiscountPreviewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAutomaticDiscountPreviewResponse>> {
    if (requestParameters.createAutomaticDiscountPreviewRequest === null || requestParameters.createAutomaticDiscountPreviewRequest === undefined) {
      throw new runtime.RequiredError('createAutomaticDiscountPreviewRequest','Required parameter requestParameters.createAutomaticDiscountPreviewRequest was null or undefined when calling createAutomaticDiscountPreview.');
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
      path: `/v1/automatic-discounts/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAutomaticDiscountPreviewRequestToJSON(requestParameters.createAutomaticDiscountPreviewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAutomaticDiscountPreviewResponseFromJSON(jsonValue));
  }

  /**
   * Preview a hypothetical cart of your listings against your automatic discounts (or an unsaved draft): what each line gets.
   */
  async createAutomaticDiscountPreview(requestParameters: CreateAutomaticDiscountPreviewOperationRequest, initOverrides?: RequestInit): Promise<CreateAutomaticDiscountPreviewResponse> {
    const response = await this.createAutomaticDiscountPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a discount code: percent, fixed, free shipping, buy X get Y, spend tiers or a set price, with requirements, item scope, limits (total, per buyer, per day, budget, regions), schedule and stacking.
   */
  async createDiscountCodeRaw(requestParameters: CreateDiscountCodeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DiscountCodeResponse>> {
    if (requestParameters.createDiscountCodeRequest === null || requestParameters.createDiscountCodeRequest === undefined) {
      throw new runtime.RequiredError('createDiscountCodeRequest','Required parameter requestParameters.createDiscountCodeRequest was null or undefined when calling createDiscountCode.');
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
      path: `/v1/discount-codes`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDiscountCodeRequestToJSON(requestParameters.createDiscountCodeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DiscountCodeResponseFromJSON(jsonValue));
  }

  /**
   * Create a discount code: percent, fixed, free shipping, buy X get Y, spend tiers or a set price, with requirements, item scope, limits (total, per buyer, per day, budget, regions), schedule and stacking.
   */
  async createDiscountCode(requestParameters: CreateDiscountCodeOperationRequest, initOverrides?: RequestInit): Promise<DiscountCodeResponse> {
    const response = await this.createDiscountCodeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Generate up to 5,000 unique single-use codes with this code’s rules (their uses count toward its limits).
   */
  async createDiscountCodeGenerateRaw(requestParameters: CreateDiscountCodeGenerateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDiscountCodeGenerateResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDiscountCodeGenerate.');
    }

    if (requestParameters.createDiscountCodeGenerateRequest === null || requestParameters.createDiscountCodeGenerateRequest === undefined) {
      throw new runtime.RequiredError('createDiscountCodeGenerateRequest','Required parameter requestParameters.createDiscountCodeGenerateRequest was null or undefined when calling createDiscountCodeGenerate.');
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
      path: `/v1/discount-codes/{id}/generate`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDiscountCodeGenerateRequestToJSON(requestParameters.createDiscountCodeGenerateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDiscountCodeGenerateResponseFromJSON(jsonValue));
  }

  /**
   * Generate up to 5,000 unique single-use codes with this code’s rules (their uses count toward its limits).
   */
  async createDiscountCodeGenerate(requestParameters: CreateDiscountCodeGenerateOperationRequest, initOverrides?: RequestInit): Promise<CreateDiscountCodeGenerateResponse> {
    const response = await this.createDiscountCodeGenerateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pause every active discount code of the store at once (paused: true), or resume every paused one (paused: false). Archived codes are left alone; returns how many changed.
   */
  async createDiscountCodePauseAllRaw(requestParameters: CreateDiscountCodePauseAllOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDiscountCodePauseAllResponse>> {
    if (requestParameters.createDiscountCodePauseAllRequest === null || requestParameters.createDiscountCodePauseAllRequest === undefined) {
      throw new runtime.RequiredError('createDiscountCodePauseAllRequest','Required parameter requestParameters.createDiscountCodePauseAllRequest was null or undefined when calling createDiscountCodePauseAll.');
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
      path: `/v1/discount-codes/pause-all`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDiscountCodePauseAllRequestToJSON(requestParameters.createDiscountCodePauseAllRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDiscountCodePauseAllResponseFromJSON(jsonValue));
  }

  /**
   * Pause every active discount code of the store at once (paused: true), or resume every paused one (paused: false). Archived codes are left alone; returns how many changed.
   */
  async createDiscountCodePauseAll(requestParameters: CreateDiscountCodePauseAllOperationRequest, initOverrides?: RequestInit): Promise<CreateDiscountCodePauseAllResponse> {
    const response = await this.createDiscountCodePauseAllRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pause, resume (active) or archive a discount code.
   */
  async createDiscountCodeStatusRaw(requestParameters: CreateDiscountCodeStatusRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DiscountCodeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDiscountCodeStatus.');
    }

    if (requestParameters.createPromoRuleStatusRequest === null || requestParameters.createPromoRuleStatusRequest === undefined) {
      throw new runtime.RequiredError('createPromoRuleStatusRequest','Required parameter requestParameters.createPromoRuleStatusRequest was null or undefined when calling createDiscountCodeStatus.');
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
      path: `/v1/discount-codes/{id}/status`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePromoRuleStatusRequestToJSON(requestParameters.createPromoRuleStatusRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DiscountCodeResponseFromJSON(jsonValue));
  }

  /**
   * Pause, resume (active) or archive a discount code.
   */
  async createDiscountCodeStatus(requestParameters: CreateDiscountCodeStatusRequest, initOverrides?: RequestInit): Promise<DiscountCodeResponse> {
    const response = await this.createDiscountCodeStatusRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Issue a store gift card (no payment): `{ amountCents, recipientEmail, recipientName?, message?, deliverAt? }`. The code is emailed to the recipient and redeems to credit at the store.
   */
  async createDiscountGiftCardRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<DiscountGiftCardResponse>> {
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
      path: `/v1/discounts/gift-cards`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DiscountGiftCardResponseFromJSON(jsonValue));
  }

  /**
   * Issue a store gift card (no payment): `{ amountCents, recipientEmail, recipientName?, message?, deliverAt? }`. The code is emailed to the recipient and redeems to credit at the store.
   */
  async createDiscountGiftCard(initOverrides?: RequestInit): Promise<DiscountGiftCardResponse> {
    const response = await this.createDiscountGiftCardRaw(initOverrides);
    return await response.value();
  }

  /**
   * Re-send a delivered, unredeemed store gift card to its recipient with a NEW code; the old code stops working.
   */
  async createDiscountGiftCardResendRaw(requestParameters: CreateDiscountGiftCardResendRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DiscountGiftCardResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDiscountGiftCardResend.');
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
      path: `/v1/discounts/gift-cards/{id}/resend`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DiscountGiftCardResponseFromJSON(jsonValue));
  }

  /**
   * Re-send a delivered, unredeemed store gift card to its recipient with a NEW code; the old code stops working.
   */
  async createDiscountGiftCardResend(requestParameters: CreateDiscountGiftCardResendRequest, initOverrides?: RequestInit): Promise<DiscountGiftCardResponse> {
    const response = await this.createDiscountGiftCardResendRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Void an unredeemed store gift card: its code stops working. A redeemed card cannot be voided.
   */
  async createDiscountGiftCardVoidRaw(requestParameters: CreateDiscountGiftCardVoidRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DiscountGiftCardResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDiscountGiftCardVoid.');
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
      path: `/v1/discounts/gift-cards/{id}/void`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DiscountGiftCardResponseFromJSON(jsonValue));
  }

  /**
   * Void an unredeemed store gift card: its code stops working. A redeemed card cannot be voided.
   */
  async createDiscountGiftCardVoid(requestParameters: CreateDiscountGiftCardVoidRequest, initOverrides?: RequestInit): Promise<DiscountGiftCardResponse> {
    const response = await this.createDiscountGiftCardVoidRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a Collection holders deal in the store (X-Storefront-Id; default store when omitted).
   */
  async createDiscountHolderRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDiscountHolderResponse>> {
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
      path: `/v1/discounts/holders`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDiscountHolderResponseFromJSON(jsonValue));
  }

  /**
   * Create a Collection holders deal in the store (X-Storefront-Id; default store when omitted).
   */
  async createDiscountHolder(initOverrides?: RequestInit): Promise<CreateDiscountHolderResponse> {
    const response = await this.createDiscountHolderRaw(initOverrides);
    return await response.value();
  }

  /**
   * Body `{ percentOff (1-50), expiresInHours? (1-168, default 48), message?, listingIds? }`. A listing whose offer would be under the seller\'s offer floor is skipped (`skipped`).
   * Crossly shop: send a percent-off offer to the watchers of every watched live listing (or `listingIds`).
   */
  async createDiscountOfferRuleSendNowRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDiscountOfferRuleSendNowResponse>> {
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
      path: `/v1/discounts/offer-rules/send-now`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDiscountOfferRuleSendNowResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ percentOff (1-50), expiresInHours? (1-168, default 48), message?, listingIds? }`. A listing whose offer would be under the seller\'s offer floor is skipped (`skipped`).
   * Crossly shop: send a percent-off offer to the watchers of every watched live listing (or `listingIds`).
   */
  async createDiscountOfferRuleSendNow(initOverrides?: RequestInit): Promise<CreateDiscountOfferRuleSendNowResponse> {
    const response = await this.createDiscountOfferRuleSendNowRaw(initOverrides);
    return await response.value();
  }

  /**
   * Body `{ name, discountType: \"percent\" | \"fixed_price\", percentOff? (1-75), fixedPriceCents?, startsAt?, endsAt, platforms?, filter?: { tagsAny?, labelsAny?, category?, minAgeDays?, maxAgeDays? }, floorCents? }`. Runs the store\'s sale workflow once (`runId`); the sale appears in GET /v1/discounts/sales a moment later and its prices go back when it ends. Only marketplaces whose prices can be put back take part.
   * Start a timed sale: percent off or one sale price, a window, marketplaces, a listing filter and a floor.
   */
  async createDiscountSaleRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDiscountSaleResponse>> {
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
      path: `/v1/discounts/sales`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDiscountSaleResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ name, discountType: \"percent\" | \"fixed_price\", percentOff? (1-75), fixedPriceCents?, startsAt?, endsAt, platforms?, filter?: { tagsAny?, labelsAny?, category?, minAgeDays?, maxAgeDays? }, floorCents? }`. Runs the store\'s sale workflow once (`runId`); the sale appears in GET /v1/discounts/sales a moment later and its prices go back when it ends. Only marketplaces whose prices can be put back take part.
   * Start a timed sale: percent off or one sale price, a window, marketplaces, a listing filter and a floor.
   */
  async createDiscountSale(initOverrides?: RequestInit): Promise<CreateDiscountSaleResponse> {
    const response = await this.createDiscountSaleRaw(initOverrides);
    return await response.value();
  }

  /**
   * End a sale now: a scheduled one is cancelled, a live one has every price put back on the spot.
   */
  async createDiscountSaleEndRaw(requestParameters: CreateDiscountSaleEndRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDiscountSaleEndResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDiscountSaleEnd.');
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
      path: `/v1/discounts/sales/{id}/end`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDiscountSaleEndResponseFromJSON(jsonValue));
  }

  /**
   * End a sale now: a scheduled one is cancelled, a live one has every price put back on the spot.
   */
  async createDiscountSaleEnd(requestParameters: CreateDiscountSaleEndRequest, initOverrides?: RequestInit): Promise<CreateDiscountSaleEndResponse> {
    const response = await this.createDiscountSaleEndRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a store promo rule.
   */
  async createPromoRuleRaw(requestParameters: CreatePromoRuleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PromoRuleResponse>> {
    if (requestParameters.createPromoRuleRequest === null || requestParameters.createPromoRuleRequest === undefined) {
      throw new runtime.RequiredError('createPromoRuleRequest','Required parameter requestParameters.createPromoRuleRequest was null or undefined when calling createPromoRule.');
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
      path: `/v1/promo-rules`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePromoRuleRequestToJSON(requestParameters.createPromoRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PromoRuleResponseFromJSON(jsonValue));
  }

  /**
   * Create a store promo rule.
   */
  async createPromoRule(requestParameters: CreatePromoRuleOperationRequest, initOverrides?: RequestInit): Promise<PromoRuleResponse> {
    const response = await this.createPromoRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Preview a hypothetical cart of your listings against your promo rules (or one unsaved draft): what each line gets, free shipping, and why each rule did or did not apply.
   */
  async createPromoRulePreviewRaw(requestParameters: CreatePromoRulePreviewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePromoRulePreviewResponse>> {
    if (requestParameters.createPromoRulePreviewRequest === null || requestParameters.createPromoRulePreviewRequest === undefined) {
      throw new runtime.RequiredError('createPromoRulePreviewRequest','Required parameter requestParameters.createPromoRulePreviewRequest was null or undefined when calling createPromoRulePreview.');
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
      path: `/v1/promo-rules/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePromoRulePreviewRequestToJSON(requestParameters.createPromoRulePreviewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePromoRulePreviewResponseFromJSON(jsonValue));
  }

  /**
   * Preview a hypothetical cart of your listings against your promo rules (or one unsaved draft): what each line gets, free shipping, and why each rule did or did not apply.
   */
  async createPromoRulePreview(requestParameters: CreatePromoRulePreviewOperationRequest, initOverrides?: RequestInit): Promise<CreatePromoRulePreviewResponse> {
    const response = await this.createPromoRulePreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pause, resume or archive a store promo rule.
   */
  async createPromoRuleStatusRaw(requestParameters: CreatePromoRuleStatusOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PromoRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createPromoRuleStatus.');
    }

    if (requestParameters.createPromoRuleStatusRequest === null || requestParameters.createPromoRuleStatusRequest === undefined) {
      throw new runtime.RequiredError('createPromoRuleStatusRequest','Required parameter requestParameters.createPromoRuleStatusRequest was null or undefined when calling createPromoRuleStatus.');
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
      path: `/v1/promo-rules/{id}/status`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePromoRuleStatusRequestToJSON(requestParameters.createPromoRuleStatusRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PromoRuleResponseFromJSON(jsonValue));
  }

  /**
   * Pause, resume or archive a store promo rule.
   */
  async createPromoRuleStatus(requestParameters: CreatePromoRuleStatusOperationRequest, initOverrides?: RequestInit): Promise<PromoRuleResponse> {
    const response = await this.createPromoRuleStatusRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete an automatic discount.
   */
  async deleteAutomaticDiscountRaw(requestParameters: DeleteAutomaticDiscountRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteAutomaticDiscount.');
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
      path: `/v1/automatic-discounts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Delete an automatic discount.
   */
  async deleteAutomaticDiscount(requestParameters: DeleteAutomaticDiscountRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteAutomaticDiscountRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a Collection holders deal. Returns `{ ok }`.
   */
  async deleteDiscountHolderRaw(requestParameters: DeleteDiscountHolderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteDiscountHolder.');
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
      path: `/v1/discounts/holders/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a Collection holders deal. Returns `{ ok }`.
   */
  async deleteDiscountHolder(requestParameters: DeleteDiscountHolderRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteDiscountHolderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a store promo rule; carts stop getting it at once.
   */
  async deletePromoRuleRaw(requestParameters: DeletePromoRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deletePromoRule.');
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
      path: `/v1/promo-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Delete a store promo rule; carts stop getting it at once.
   */
  async deletePromoRule(requestParameters: DeletePromoRuleRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deletePromoRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One discount code with its rules and usage.
   */
  async getDiscountCodeRaw(requestParameters: GetDiscountCodeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDiscountCodeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getDiscountCode.');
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
      path: `/v1/discount-codes/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDiscountCodeResponseFromJSON(jsonValue));
  }

  /**
   * One discount code with its rules and usage.
   */
  async getDiscountCode(requestParameters: GetDiscountCodeRequest, initOverrides?: RequestInit): Promise<GetDiscountCodeResponse> {
    const response = await this.getDiscountCodeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The share link that pre-applies the code at checkout (the store page with ?code=) and a QR code of it as a PNG data URL.
   */
  async getDiscountCodeShareRaw(requestParameters: GetDiscountCodeShareRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDiscountCodeShareResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getDiscountCodeShare.');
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
      path: `/v1/discount-codes/{id}/share`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDiscountCodeShareResponseFromJSON(jsonValue));
  }

  /**
   * The share link that pre-applies the code at checkout (the store page with ?code=) and a QR code of it as a PNG data URL.
   */
  async getDiscountCodeShare(requestParameters: GetDiscountCodeShareRequest, initOverrides?: RequestInit): Promise<GetDiscountCodeShareResponse> {
    const response = await this.getDiscountCodeShareRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store’s gift card settings: whether it sells them, preset amounts, custom min/max and expiry (null = never).
   */
  async getDiscountGiftCardSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDiscountGiftCardSettingResponse>> {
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
      path: `/v1/discounts/gift-cards/settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDiscountGiftCardSettingResponseFromJSON(jsonValue));
  }

  /**
   * The store’s gift card settings: whether it sells them, preset amounts, custom min/max and expiry (null = never).
   */
  async getDiscountGiftCardSetting(initOverrides?: RequestInit): Promise<GetDiscountGiftCardSettingResponse> {
    const response = await this.getDiscountGiftCardSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * One Collection holders deal with its usage (uses, cents given).
   */
  async getDiscountHolderRaw(requestParameters: GetDiscountHolderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDiscountHolderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getDiscountHolder.');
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
      path: `/v1/discounts/holders/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDiscountHolderResponseFromJSON(jsonValue));
  }

  /**
   * One Collection holders deal with its usage (uses, cents given).
   */
  async getDiscountHolder(requestParameters: GetDiscountHolderRequest, initOverrides?: RequestInit): Promise<GetDiscountHolderResponse> {
    const response = await this.getDiscountHolderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your \"send offers to interested buyers\" rules: price bands, exclusions, per-marketplace switches and minimums, follow-ups.
   */
  async getDiscountOfferRuleRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDiscountOfferRuleResponse>> {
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
      path: `/v1/discounts/offer-rules`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDiscountOfferRuleResponseFromJSON(jsonValue));
  }

  /**
   * Your \"send offers to interested buyers\" rules: price bands, exclusions, per-marketplace switches and minimums, follow-ups.
   */
  async getDiscountOfferRule(initOverrides?: RequestInit): Promise<GetDiscountOfferRuleResponse> {
    const response = await this.getDiscountOfferRuleRaw(initOverrides);
    return await response.value();
  }

  /**
   * One store promo rule.
   */
  async getPromoRuleRaw(requestParameters: GetPromoRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PromoRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getPromoRule.');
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
      path: `/v1/promo-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PromoRuleResponseFromJSON(jsonValue));
  }

  /**
   * One store promo rule.
   */
  async getPromoRule(requestParameters: GetPromoRuleRequest, initOverrides?: RequestInit): Promise<PromoRuleResponse> {
    const response = await this.getPromoRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your automatic discounts (buy more, save more): quantity and mixed-item tiers, scope, channels and schedule.
   */
  async listAutomaticDiscountsRaw(requestParameters: ListAutomaticDiscountsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAutomaticDiscountsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.pageSize !== undefined) {
      queryParameters['pageSize'] = requestParameters.pageSize;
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
      path: `/v1/automatic-discounts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAutomaticDiscountsResponseFromJSON(jsonValue));
  }

  /**
   * Your automatic discounts (buy more, save more): quantity and mixed-item tiers, scope, channels and schedule.
   */
  async listAutomaticDiscounts(requestParameters: ListAutomaticDiscountsRequest = {}, initOverrides?: RequestInit): Promise<ListAutomaticDiscountsResponse> {
    const response = await this.listAutomaticDiscountsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A code’s usage history: orders, masked buyers, region, channel and the amount given, newest first.
   */
  async listDiscountCodeRedemptionsRaw(requestParameters: ListDiscountCodeRedemptionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDiscountCodeRedemptionsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listDiscountCodeRedemptions.');
    }

    const queryParameters: any = {};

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
      path: `/v1/discount-codes/{id}/redemptions`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDiscountCodeRedemptionsResponseFromJSON(jsonValue));
  }

  /**
   * A code’s usage history: orders, masked buyers, region, channel and the amount given, newest first.
   */
  async listDiscountCodeRedemptions(requestParameters: ListDiscountCodeRedemptionsRequest, initOverrides?: RequestInit): Promise<ListDiscountCodeRedemptionsResponse> {
    const response = await this.listDiscountCodeRedemptionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your discount codes: kind, status (active, scheduled, paused, expired, exhausted, archived), every rule, and usage.
   */
  async listDiscountCodesRaw(requestParameters: ListDiscountCodesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDiscountCodesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.pageSize !== undefined) {
      queryParameters['pageSize'] = requestParameters.pageSize;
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
      path: `/v1/discount-codes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDiscountCodesResponseFromJSON(jsonValue));
  }

  /**
   * Your discount codes: kind, status (active, scheduled, paused, expired, exhausted, archived), every rule, and usage.
   */
  async listDiscountCodes(requestParameters: ListDiscountCodesRequest = {}, initOverrides?: RequestInit): Promise<ListDiscountCodesResponse> {
    const response = await this.listDiscountCodesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store’s own gift cards (sold on its site, issued, or live-show prizes), newest first, with `meta.summary`: sold, issued, redeemed and the balance outstanding. Codes are never returned.
   */
  async listDiscountGiftCardsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDiscountGiftCardsResponse>> {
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
      path: `/v1/discounts/gift-cards`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDiscountGiftCardsResponseFromJSON(jsonValue));
  }

  /**
   * The store’s own gift cards (sold on its site, issued, or live-show prizes), newest first, with `meta.summary`: sold, issued, redeemed and the balance outstanding. Codes are never returned.
   */
  async listDiscountGiftCards(initOverrides?: RequestInit): Promise<ListDiscountGiftCardsResponse> {
    const response = await this.listDiscountGiftCardsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store’s Collection holders deals: a percent off for buyers holding any token of a collection (by chain + contract), with scope, channels, schedule, stacking and limits.
   */
  async listDiscountHoldersRaw(requestParameters: ListDiscountHoldersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDiscountHoldersResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.pageSize !== undefined) {
      queryParameters['pageSize'] = requestParameters.pageSize;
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
      path: `/v1/discounts/holders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDiscountHoldersResponseFromJSON(jsonValue));
  }

  /**
   * The store’s Collection holders deals: a percent off for buyers holding any token of a collection (by chain + contract), with scope, channels, schedule, stacking and limits.
   */
  async listDiscountHolders(requestParameters: ListDiscountHoldersRequest = {}, initOverrides?: RequestInit): Promise<ListDiscountHoldersResponse> {
    const response = await this.listDiscountHoldersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Run history of the offer-rule workflows (`page`, `pageSize`).
   */
  async listDiscountOfferRuleActivityRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorkflowRunsResponse>> {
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
      path: `/v1/discounts/offer-rules/activity`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorkflowRunsResponseFromJSON(jsonValue));
  }

  /**
   * Run history of the offer-rule workflows (`page`, `pageSize`).
   */
  async listDiscountOfferRuleActivity(initOverrides?: RequestInit): Promise<ListWorkflowRunsResponse> {
    const response = await this.listDiscountOfferRuleActivityRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your timed sales, newest first: live, scheduled or ended (`status` filters), with the workflow that runs each.
   */
  async listDiscountSalesRaw(requestParameters: ListDiscountSalesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDiscountSalesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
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
      path: `/v1/discounts/sales`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDiscountSalesResponseFromJSON(jsonValue));
  }

  /**
   * Your timed sales, newest first: live, scheduled or ended (`status` filters), with the workflow that runs each.
   */
  async listDiscountSales(requestParameters: ListDiscountSalesRequest = {}, initOverrides?: RequestInit): Promise<ListDiscountSalesResponse> {
    const response = await this.listDiscountSalesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your store promo rules: tiered bundles, buy one get one, free gifts, spend thresholds and free shipping over a threshold, with conditions, reward, schedule, priority and stacking.
   */
  async listPromoRulesRaw(requestParameters: ListPromoRulesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPromoRulesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.archived !== undefined) {
      queryParameters['archived'] = requestParameters.archived;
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
      path: `/v1/promo-rules`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPromoRulesResponseFromJSON(jsonValue));
  }

  /**
   * Your store promo rules: tiered bundles, buy one get one, free gifts, spend thresholds and free shipping over a threshold, with conditions, reward, schedule, priority and stacking.
   */
  async listPromoRules(requestParameters: ListPromoRulesRequest = {}, initOverrides?: RequestInit): Promise<ListPromoRulesResponse> {
    const response = await this.listPromoRulesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace an automatic discount.
   */
  async updateAutomaticDiscountRaw(requestParameters: UpdateAutomaticDiscountRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAutomaticDiscountResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateAutomaticDiscount.');
    }

    if (requestParameters.createAutomaticDiscountRequest === null || requestParameters.createAutomaticDiscountRequest === undefined) {
      throw new runtime.RequiredError('createAutomaticDiscountRequest','Required parameter requestParameters.createAutomaticDiscountRequest was null or undefined when calling updateAutomaticDiscount.');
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
      path: `/v1/automatic-discounts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAutomaticDiscountRequestToJSON(requestParameters.createAutomaticDiscountRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAutomaticDiscountResponseFromJSON(jsonValue));
  }

  /**
   * Replace an automatic discount.
   */
  async updateAutomaticDiscount(requestParameters: UpdateAutomaticDiscountRequest, initOverrides?: RequestInit): Promise<CreateAutomaticDiscountResponse> {
    const response = await this.updateAutomaticDiscountRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update a discount code. The code itself can be renamed only until it is first used.
   */
  async updateDiscountCodeRaw(requestParameters: UpdateDiscountCodeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DiscountCodeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateDiscountCode.');
    }

    if (requestParameters.updateDiscountCodeRequest === null || requestParameters.updateDiscountCodeRequest === undefined) {
      throw new runtime.RequiredError('updateDiscountCodeRequest','Required parameter requestParameters.updateDiscountCodeRequest was null or undefined when calling updateDiscountCode.');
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
      path: `/v1/discount-codes/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateDiscountCodeRequestToJSON(requestParameters.updateDiscountCodeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DiscountCodeResponseFromJSON(jsonValue));
  }

  /**
   * Update a discount code. The code itself can be renamed only until it is first used.
   */
  async updateDiscountCode(requestParameters: UpdateDiscountCodeOperationRequest, initOverrides?: RequestInit): Promise<DiscountCodeResponse> {
    const response = await this.updateDiscountCodeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Patch the store’s gift card settings: `{ enabled?, presetsCents?, allowCustom?, minCents?, maxCents?, expiryMonths? (60|84|120|null), headline? }`.
   */
  async updateDiscountGiftCardSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDiscountGiftCardSettingResponse>> {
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
      path: `/v1/discounts/gift-cards/settings`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDiscountGiftCardSettingResponseFromJSON(jsonValue));
  }

  /**
   * Patch the store’s gift card settings: `{ enabled?, presetsCents?, allowCustom?, minCents?, maxCents?, expiryMonths? (60|84|120|null), headline? }`.
   */
  async updateDiscountGiftCardSetting(initOverrides?: RequestInit): Promise<GetDiscountGiftCardSettingResponse> {
    const response = await this.updateDiscountGiftCardSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Replace a Collection holders deal.
   */
  async updateDiscountHolderRaw(requestParameters: UpdateDiscountHolderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDiscountHolderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateDiscountHolder.');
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
      path: `/v1/discounts/holders/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDiscountHolderResponseFromJSON(jsonValue));
  }

  /**
   * Replace a Collection holders deal.
   */
  async updateDiscountHolder(requestParameters: UpdateDiscountHolderRequest, initOverrides?: RequestInit): Promise<CreateDiscountHolderResponse> {
    const response = await this.updateDiscountHolderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ bands: [{ minCents, maxCents|null, percentOff }], exclusions?: { nwt?, categories?, listedUnderHours?, labels?, skus? }, platforms: [{ platform, enabled, minPercent? }], followUps?: [{ afterDays, extraPercent }] (up to 2, within 7 days), minInterested? }`. Each marketplace\'s own minimum applies (Poshmark and Mercari 10%, eBay 5% to 50%, Crossly 1% to 50%); no offer goes under the seller\'s offer floor (net payout floor and break-even). Saved as one workflow per marketplace, active when enabled; their runs are in Automation run history.
   * Save the offer rules.
   */
  async updateDiscountOfferRuleRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDiscountOfferRuleResponse>> {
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
      path: `/v1/discounts/offer-rules`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDiscountOfferRuleResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ bands: [{ minCents, maxCents|null, percentOff }], exclusions?: { nwt?, categories?, listedUnderHours?, labels?, skus? }, platforms: [{ platform, enabled, minPercent? }], followUps?: [{ afterDays, extraPercent }] (up to 2, within 7 days), minInterested? }`. Each marketplace\'s own minimum applies (Poshmark and Mercari 10%, eBay 5% to 50%, Crossly 1% to 50%); no offer goes under the seller\'s offer floor (net payout floor and break-even). Saved as one workflow per marketplace, active when enabled; their runs are in Automation run history.
   * Save the offer rules.
   */
  async updateDiscountOfferRule(initOverrides?: RequestInit): Promise<GetDiscountOfferRuleResponse> {
    const response = await this.updateDiscountOfferRuleRaw(initOverrides);
    return await response.value();
  }

  /**
   * Replace a store promo rule.
   */
  async updatePromoRuleRaw(requestParameters: UpdatePromoRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<PromoRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updatePromoRule.');
    }

    if (requestParameters.createPromoRuleRequest === null || requestParameters.createPromoRuleRequest === undefined) {
      throw new runtime.RequiredError('createPromoRuleRequest','Required parameter requestParameters.createPromoRuleRequest was null or undefined when calling updatePromoRule.');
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
      path: `/v1/promo-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePromoRuleRequestToJSON(requestParameters.createPromoRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => PromoRuleResponseFromJSON(jsonValue));
  }

  /**
   * Replace a store promo rule.
   */
  async updatePromoRule(requestParameters: UpdatePromoRuleRequest, initOverrides?: RequestInit): Promise<PromoRuleResponse> {
    const response = await this.updatePromoRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListDiscountSalesStatusEnum {
  Live = 'live',
  Scheduled = 'scheduled',
  Ended = 'ended'
}
