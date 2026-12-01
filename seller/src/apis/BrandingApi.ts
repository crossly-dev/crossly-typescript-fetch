import * as runtime from '../runtime.ts';
import {
  CreateBrandingDropControlRequest,
  CreateBrandingDropControlRequestFromJSON,
  CreateBrandingDropControlRequestToJSON,
  CreateBrandingDropPublishResponse,
  CreateBrandingDropPublishResponseFromJSON,
  CreateBrandingDropPublishResponseToJSON,
  CreateBrandingDropReleaseRetryResponse,
  CreateBrandingDropReleaseRetryResponseFromJSON,
  CreateBrandingDropReleaseRetryResponseToJSON,
  CreateBrandingDropRequest,
  CreateBrandingDropRequestFromJSON,
  CreateBrandingDropRequestToJSON,
  CreateBrandingDropResponse,
  CreateBrandingDropResponseFromJSON,
  CreateBrandingDropResponseToJSON,
  CreateBrandingDropRestockRunRequest,
  CreateBrandingDropRestockRunRequestFromJSON,
  CreateBrandingDropRestockRunRequestToJSON,
  CreateBrandingDropRestockRunResponse,
  CreateBrandingDropRestockRunResponseFromJSON,
  CreateBrandingDropRestockRunResponseToJSON,
  CreateBrandingEventCancelResponse,
  CreateBrandingEventCancelResponseFromJSON,
  CreateBrandingEventCancelResponseToJSON,
  CreateBrandingEventCheckInRequest,
  CreateBrandingEventCheckInRequestFromJSON,
  CreateBrandingEventCheckInRequestToJSON,
  CreateBrandingEventCheckInResponse,
  CreateBrandingEventCheckInResponseFromJSON,
  CreateBrandingEventCheckInResponseToJSON,
  CreateBrandingEventMessageRequest,
  CreateBrandingEventMessageRequestFromJSON,
  CreateBrandingEventMessageRequestToJSON,
  CreateBrandingEventMessageResponse,
  CreateBrandingEventMessageResponseFromJSON,
  CreateBrandingEventMessageResponseToJSON,
  DeleteBrandingDropResponse,
  DeleteBrandingDropResponseFromJSON,
  DeleteBrandingDropResponseToJSON,
  GetBrandingBrandResponse,
  GetBrandingBrandResponseFromJSON,
  GetBrandingBrandResponseToJSON,
  GetBrandingBrandTermResponse,
  GetBrandingBrandTermResponseFromJSON,
  GetBrandingBrandTermResponseToJSON,
  GetBrandingBusinessVerificationResponse,
  GetBrandingBusinessVerificationResponseFromJSON,
  GetBrandingBusinessVerificationResponseToJSON,
  GetBrandingDropResponse,
  GetBrandingDropResponseFromJSON,
  GetBrandingDropResponseToJSON,
  GetBrandingEventResponse,
  GetBrandingEventResponseFromJSON,
  GetBrandingEventResponseToJSON,
  GetBrandingSettingResponse,
  GetBrandingSettingResponseFromJSON,
  GetBrandingSettingResponseToJSON,
  ListBrandingBrandSellerSearchResponse,
  ListBrandingBrandSellerSearchResponseFromJSON,
  ListBrandingBrandSellerSearchResponseToJSON,
  ListBrandingBrandSellersResponse,
  ListBrandingBrandSellersResponseFromJSON,
  ListBrandingBrandSellersResponseToJSON,
  ListBrandingDropBuyersResponse,
  ListBrandingDropBuyersResponseFromJSON,
  ListBrandingDropBuyersResponseToJSON,
  ListBrandingDropsResponse,
  ListBrandingDropsResponseFromJSON,
  ListBrandingDropsResponseToJSON,
  ListLiveStreamVaultFulfilmentResponse,
  ListLiveStreamVaultFulfilmentResponseFromJSON,
  ListLiveStreamVaultFulfilmentResponseToJSON,
  ReasonRequest,
  ReasonRequestFromJSON,
  ReasonRequestToJSON,
  UpdateBrandingBrandSellerRequest,
  UpdateBrandingBrandSellerRequestFromJSON,
  UpdateBrandingBrandSellerRequestToJSON,
  UpdateBrandingBrandSellerResponse,
  UpdateBrandingBrandSellerResponseFromJSON,
  UpdateBrandingBrandSellerResponseToJSON,
  UpdateBrandingDropRequest,
  UpdateBrandingDropRequestFromJSON,
  UpdateBrandingDropRequestToJSON,
  UpdateBrandingEventSettingRequest,
  UpdateBrandingEventSettingRequestFromJSON,
  UpdateBrandingEventSettingRequestToJSON,
  UpdateBrandingEventSettingResponse,
  UpdateBrandingEventSettingResponseFromJSON,
  UpdateBrandingEventSettingResponseToJSON,
  UpdateBrandingSettingRequest,
  UpdateBrandingSettingRequestFromJSON,
  UpdateBrandingSettingRequestToJSON,
} from '../models/index.ts';

export interface CreateBrandingDropOperationRequest {
  createBrandingDropRequest: CreateBrandingDropRequest;
}

export interface CreateBrandingDropControlOperationRequest {
  id: string;
  control: string;
  createBrandingDropControlRequest?: CreateBrandingDropControlRequest;
}

export interface CreateBrandingDropPublishRequest {
  id: string;
}

export interface CreateBrandingDropReleaseRetryRequest {
  id: string;
  platform: string;
}

export interface CreateBrandingDropRestockRunOperationRequest {
  id: string;
  createBrandingDropRestockRunRequest?: CreateBrandingDropRestockRunRequest;
}

export interface CreateBrandingEventCancelRequest {
  id: string;
  reasonRequest: ReasonRequest;
}

export interface CreateBrandingEventCheckInOperationRequest {
  id: string;
  createBrandingEventCheckInRequest: CreateBrandingEventCheckInRequest;
}

export interface CreateBrandingEventMessageOperationRequest {
  id: string;
  createBrandingEventMessageRequest: CreateBrandingEventMessageRequest;
}

export interface DeleteBrandingDropRequest {
  id: string;
}

export interface GetBrandingDropRequest {
  id: string;
}

export interface GetBrandingEventRequest {
  scope?: GetBrandingEventScopeEnum;
}

export interface ListBrandingBrandSellerSearchRequest {
  q?: string;
}

export interface ListBrandingDropBuyersRequest {
  id: string;
}

export interface ListBrandingDropVaultFulfilmentRequest {
  id: string;
}

export interface ListBrandingDropsRequest {
  scope?: ListBrandingDropsScopeEnum;
  limit?: number;
  cursor?: string;
}

export interface UpdateBrandingBrandSellerOperationRequest {
  updateBrandingBrandSellerRequest: UpdateBrandingBrandSellerRequest;
}

export interface UpdateBrandingDropOperationRequest {
  id: string;
  updateBrandingDropRequest: UpdateBrandingDropRequest;
}

export interface UpdateBrandingEventSettingOperationRequest {
  id: string;
  updateBrandingEventSettingRequest: UpdateBrandingEventSettingRequest;
}

export interface UpdateBrandingSettingOperationRequest {
  updateBrandingSettingRequest?: UpdateBrandingSettingRequest;
}

export class BrandingApi extends runtime.BaseAPI {

  /**
   * Create a drop as a draft. `config` is the full drop config (what, where: shop|world|live|storefront|featured, format, access, limits, pricing, schedule, promotion, fulfilment, release {platforms, crosslyLeadMinutes, endRule delist|keep|reprice, repriceCents}: drop everywhere). Returns rule problems to fix before publishing. The drop carries releasePlatforms; one drop read also carries releases (per-marketplace state).
   */
  async createBrandingDropRaw(requestParameters: CreateBrandingDropOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBrandingDropResponse>> {
    if (requestParameters.createBrandingDropRequest === null || requestParameters.createBrandingDropRequest === undefined) {
      throw new runtime.RequiredError('createBrandingDropRequest','Required parameter requestParameters.createBrandingDropRequest was null or undefined when calling createBrandingDrop.');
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
      path: `/v1/branding/drops`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBrandingDropRequestToJSON(requestParameters.createBrandingDropRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBrandingDropResponseFromJSON(jsonValue));
  }

  /**
   * Create a drop as a draft. `config` is the full drop config (what, where: shop|world|live|storefront|featured, format, access, limits, pricing, schedule, promotion, fulfilment, release {platforms, crosslyLeadMinutes, endRule delist|keep|reprice, repriceCents}: drop everywhere). Returns rule problems to fix before publishing. The drop carries releasePlatforms; one drop read also carries releases (per-marketplace state).
   */
  async createBrandingDrop(requestParameters: CreateBrandingDropOperationRequest, initOverrides?: RequestInit): Promise<CreateBrandingDropResponse> {
    const response = await this.createBrandingDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Live controls: pause, resume, extend (body endsAt), release-wave, end, draw (raffle).
   */
  async createBrandingDropControlRaw(requestParameters: CreateBrandingDropControlOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandingDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBrandingDropControl.');
    }

    if (requestParameters.control === null || requestParameters.control === undefined) {
      throw new runtime.RequiredError('control','Required parameter requestParameters.control was null or undefined when calling createBrandingDropControl.');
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
      path: `/v1/branding/drops/{id}/controls/{control}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"control"}}`, encodeURIComponent(String(requestParameters.control))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBrandingDropControlRequestToJSON(requestParameters.createBrandingDropControlRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandingDropResponseFromJSON(jsonValue));
  }

  /**
   * Live controls: pause, resume, extend (body endsAt), release-wave, end, draw (raffle).
   */
  async createBrandingDropControl(requestParameters: CreateBrandingDropControlOperationRequest, initOverrides?: RequestInit): Promise<GetBrandingDropResponse> {
    const response = await this.createBrandingDropControlRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish: scheduled, or pending_review for a brand partner without self-publish. Brand partners need a verified business on Stripe (403 business_verification_required).
   */
  async createBrandingDropPublishRaw(requestParameters: CreateBrandingDropPublishRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBrandingDropPublishResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBrandingDropPublish.');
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
      path: `/v1/branding/drops/{id}/publish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBrandingDropPublishResponseFromJSON(jsonValue));
  }

  /**
   * Publish: scheduled, or pending_review for a brand partner without self-publish. Brand partners need a verified business on Stripe (403 business_verification_required).
   */
  async createBrandingDropPublish(requestParameters: CreateBrandingDropPublishRequest, initOverrides?: RequestInit): Promise<CreateBrandingDropPublishResponse> {
    const response = await this.createBrandingDropPublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Drop everywhere: resend one marketplace\'s failed publishes of a released drop (config.release.platforms). Only listings not already selling there are sent. The drop\'s `releases` rows show each marketplace\'s state. 409 before the marketplaces\' turn or after the drop is over.
   */
  async createBrandingDropReleaseRetryRaw(requestParameters: CreateBrandingDropReleaseRetryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBrandingDropReleaseRetryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBrandingDropReleaseRetry.');
    }

    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createBrandingDropReleaseRetry.');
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
      path: `/v1/branding/drops/{id}/releases/{platform}/retry`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBrandingDropReleaseRetryResponseFromJSON(jsonValue));
  }

  /**
   * Drop everywhere: resend one marketplace\'s failed publishes of a released drop (config.release.platforms). Only listings not already selling there are sent. The drop\'s `releases` rows show each marketplace\'s state. 409 before the marketplaces\' turn or after the drop is over.
   */
  async createBrandingDropReleaseRetry(requestParameters: CreateBrandingDropReleaseRetryRequest, initOverrides?: RequestInit): Promise<CreateBrandingDropReleaseRetryResponse> {
    const response = await this.createBrandingDropReleaseRetryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Restock run for a sold-out or ended drop: a link-only group buy on one of its restocked listings ({ platformListingId?, tiers, goalQty?, minQtyToProceed?, perBuyerMax?, days?, paymentMode?, priorityHours?, title?, description?, shareCopy? }). Waitlisted, raffle-losing and notify entrants of the drop are told and join first for priorityHours. One run per drop (409 after).
   */
  async createBrandingDropRestockRunRaw(requestParameters: CreateBrandingDropRestockRunOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBrandingDropRestockRunResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBrandingDropRestockRun.');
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
      path: `/v1/branding/drops/{id}/restock-run`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBrandingDropRestockRunRequestToJSON(requestParameters.createBrandingDropRestockRunRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBrandingDropRestockRunResponseFromJSON(jsonValue));
  }

  /**
   * Restock run for a sold-out or ended drop: a link-only group buy on one of its restocked listings ({ platformListingId?, tiers, goalQty?, minQtyToProceed?, perBuyerMax?, days?, paymentMode?, priorityHours?, title?, description?, shareCopy? }). Waitlisted, raffle-losing and notify entrants of the drop are told and join first for priorityHours. One run per drop (409 after).
   */
  async createBrandingDropRestockRun(requestParameters: CreateBrandingDropRestockRunOperationRequest, initOverrides?: RequestInit): Promise<CreateBrandingDropRestockRunResponse> {
    const response = await this.createBrandingDropRestockRunRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a published event with the reason attendees see.
   */
  async createBrandingEventCancelRaw(requestParameters: CreateBrandingEventCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBrandingEventCancelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBrandingEventCancel.');
    }

    if (requestParameters.reasonRequest === null || requestParameters.reasonRequest === undefined) {
      throw new runtime.RequiredError('reasonRequest','Required parameter requestParameters.reasonRequest was null or undefined when calling createBrandingEventCancel.');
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
      path: `/v1/branding/events/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: ReasonRequestToJSON(requestParameters.reasonRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBrandingEventCancelResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a published event with the reason attendees see.
   */
  async createBrandingEventCancel(requestParameters: CreateBrandingEventCancelRequest, initOverrides?: RequestInit): Promise<CreateBrandingEventCancelResponse> {
    const response = await this.createBrandingEventCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check a ticket in at the door by its QR token.
   */
  async createBrandingEventCheckInRaw(requestParameters: CreateBrandingEventCheckInOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBrandingEventCheckInResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBrandingEventCheckIn.');
    }

    if (requestParameters.createBrandingEventCheckInRequest === null || requestParameters.createBrandingEventCheckInRequest === undefined) {
      throw new runtime.RequiredError('createBrandingEventCheckInRequest','Required parameter requestParameters.createBrandingEventCheckInRequest was null or undefined when calling createBrandingEventCheckIn.');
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
      path: `/v1/branding/events/{id}/check-in`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBrandingEventCheckInRequestToJSON(requestParameters.createBrandingEventCheckInRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBrandingEventCheckInResponseFromJSON(jsonValue));
  }

  /**
   * Check a ticket in at the door by its QR token.
   */
  async createBrandingEventCheckIn(requestParameters: CreateBrandingEventCheckInOperationRequest, initOverrides?: RequestInit): Promise<CreateBrandingEventCheckInResponse> {
    const response = await this.createBrandingEventCheckInRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Message the event\'s attendees: all, going, or ticketed.
   */
  async createBrandingEventMessageRaw(requestParameters: CreateBrandingEventMessageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBrandingEventMessageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBrandingEventMessage.');
    }

    if (requestParameters.createBrandingEventMessageRequest === null || requestParameters.createBrandingEventMessageRequest === undefined) {
      throw new runtime.RequiredError('createBrandingEventMessageRequest','Required parameter requestParameters.createBrandingEventMessageRequest was null or undefined when calling createBrandingEventMessage.');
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
      path: `/v1/branding/events/{id}/messages`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBrandingEventMessageRequestToJSON(requestParameters.createBrandingEventMessageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBrandingEventMessageResponseFromJSON(jsonValue));
  }

  /**
   * Message the event\'s attendees: all, going, or ticketed.
   */
  async createBrandingEventMessage(requestParameters: CreateBrandingEventMessageOperationRequest, initOverrides?: RequestInit): Promise<CreateBrandingEventMessageResponse> {
    const response = await this.createBrandingEventMessageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a draft, or cancel a scheduled drop. A live drop is ended with the end control.
   */
  async deleteBrandingDropRaw(requestParameters: DeleteBrandingDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteBrandingDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBrandingDrop.');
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
      path: `/v1/branding/drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteBrandingDropResponseFromJSON(jsonValue));
  }

  /**
   * Delete a draft, or cancel a scheduled drop. A live drop is ended with the end control.
   */
  async deleteBrandingDrop(requestParameters: DeleteBrandingDropRequest, initOverrides?: RequestInit): Promise<DeleteBrandingDropResponse> {
    const response = await this.deleteBrandingDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your brand profile (approved brand partners).
   */
  async getBrandingBrandRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandingBrandResponse>> {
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
      path: `/v1/branding/brand`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandingBrandResponseFromJSON(jsonValue));
  }

  /**
   * Your brand profile (approved brand partners).
   */
  async getBrandingBrand(initOverrides?: RequestInit): Promise<GetBrandingBrandResponse> {
    const response = await this.getBrandingBrandRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your partner terms (fee, drops per month, units per drop, self-publish, pre-bids, promotion tier), this month\'s drop usage and the terms history.
   */
  async getBrandingBrandTermRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandingBrandTermResponse>> {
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
      path: `/v1/branding/brand/terms`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandingBrandTermResponseFromJSON(jsonValue));
  }

  /**
   * Your partner terms (fee, drops per month, units per drop, self-publish, pre-bids, promotion tier), this month\'s drop usage and the terms history.
   */
  async getBrandingBrandTerm(initOverrides?: RequestInit): Promise<GetBrandingBrandTermResponse> {
    const response = await this.getBrandingBrandTermRaw(initOverrides);
    return await response.value();
  }

  /**
   * Whether your Stripe account is a verified business (company, EIN/tax id verified, payouts on), with reasons and the page to fix it.
   */
  async getBrandingBusinessVerificationRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandingBusinessVerificationResponse>> {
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
      path: `/v1/branding/business-verification`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandingBusinessVerificationResponseFromJSON(jsonValue));
  }

  /**
   * Whether your Stripe account is a verified business (company, EIN/tax id verified, payouts on), with reasons and the page to fix it.
   */
  async getBrandingBusinessVerification(initOverrides?: RequestInit): Promise<GetBrandingBusinessVerificationResponse> {
    const response = await this.getBrandingBusinessVerificationRaw(initOverrides);
    return await response.value();
  }

  /**
   * One of your drops.
   */
  async getBrandingDropRaw(requestParameters: GetBrandingDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandingDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBrandingDrop.');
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
      path: `/v1/branding/drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandingDropResponseFromJSON(jsonValue));
  }

  /**
   * One of your drops.
   */
  async getBrandingDrop(requestParameters: GetBrandingDropRequest, initOverrides?: RequestInit): Promise<GetBrandingDropResponse> {
    const response = await this.getBrandingDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your events: upcoming grouped by date (today, this_week, later), or past.
   */
  async getBrandingEventRaw(requestParameters: GetBrandingEventRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandingEventResponse>> {
    const queryParameters: any = {};

    if (requestParameters.scope !== undefined) {
      queryParameters['scope'] = requestParameters.scope;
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
      path: `/v1/branding/events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandingEventResponseFromJSON(jsonValue));
  }

  /**
   * Your events: upcoming grouped by date (today, this_week, later), or past.
   */
  async getBrandingEvent(requestParameters: GetBrandingEventRequest = {}, initOverrides?: RequestInit): Promise<GetBrandingEventResponse> {
    const response = await this.getBrandingEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store’s Branding defaults new drops start from: timezone, notifyFollowers, botQueue, botCaptcha, cartHoldMinutes, leftovers.
   */
  async getBrandingSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandingSettingResponse>> {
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
      path: `/v1/branding/settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandingSettingResponseFromJSON(jsonValue));
  }

  /**
   * The store’s Branding defaults new drops start from: timezone, notifyFollowers, botQueue, botCaptcha, cartHoldMinutes, leftovers.
   */
  async getBrandingSetting(initOverrides?: RequestInit): Promise<GetBrandingSettingResponse> {
    const response = await this.getBrandingSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Find a store to authorise by its name or slug (?q=, at least 2 characters).
   */
  async listBrandingBrandSellerSearchRaw(requestParameters: ListBrandingBrandSellerSearchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBrandingBrandSellerSearchResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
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
      path: `/v1/branding/brand/sellers/search`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBrandingBrandSellerSearchResponseFromJSON(jsonValue));
  }

  /**
   * Find a store to authorise by its name or slug (?q=, at least 2 characters).
   */
  async listBrandingBrandSellerSearch(requestParameters: ListBrandingBrandSellerSearchRequest = {}, initOverrides?: RequestInit): Promise<ListBrandingBrandSellerSearchResponse> {
    const response = await this.listBrandingBrandSellerSearchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your authorised sellers (approved brand partners), each with its store name and status.
   */
  async listBrandingBrandSellersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBrandingBrandSellersResponse>> {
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
      path: `/v1/branding/brand/sellers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBrandingBrandSellersResponseFromJSON(jsonValue));
  }

  /**
   * Your authorised sellers (approved brand partners), each with its store name and status.
   */
  async listBrandingBrandSellers(initOverrides?: RequestInit): Promise<ListBrandingBrandSellersResponse> {
    const response = await this.listBrandingBrandSellersRaw(initOverrides);
    return await response.value();
  }

  /**
   * A drop\'s buyers: public username, units claimed, order id and when, oldest first.
   */
  async listBrandingDropBuyersRaw(requestParameters: ListBrandingDropBuyersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBrandingDropBuyersResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listBrandingDropBuyers.');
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
      path: `/v1/branding/drops/{id}/buyers`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBrandingDropBuyersResponseFromJSON(jsonValue));
  }

  /**
   * A drop\'s buyers: public username, units claimed, order id and when, oldest first.
   */
  async listBrandingDropBuyers(requestParameters: ListBrandingDropBuyersRequest, initOverrides?: RequestInit): Promise<ListBrandingDropBuyersResponse> {
    const response = await this.listBrandingDropBuyersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A vault-held drop\'s sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it (vault_ships), waits for its ship fee (awaiting_payment) or shipped it, with the tracking.
   */
  async listBrandingDropVaultFulfilmentRaw(requestParameters: ListBrandingDropVaultFulfilmentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLiveStreamVaultFulfilmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listBrandingDropVaultFulfilment.');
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
      path: `/v1/branding/drops/{id}/vault-fulfilment`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLiveStreamVaultFulfilmentResponseFromJSON(jsonValue));
  }

  /**
   * A vault-held drop\'s sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it (vault_ships), waits for its ship fee (awaiting_payment) or shipped it, with the tracking.
   */
  async listBrandingDropVaultFulfilment(requestParameters: ListBrandingDropVaultFulfilmentRequest, initOverrides?: RequestInit): Promise<ListLiveStreamVaultFulfilmentResponse> {
    const response = await this.listBrandingDropVaultFulfilmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your drops, newest first, with config, waves, counts (entries, holding, sold, buyers) and phase. ?scope=upcoming|live|past|drafts|all.
   */
  async listBrandingDropsRaw(requestParameters: ListBrandingDropsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBrandingDropsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.scope !== undefined) {
      queryParameters['scope'] = requestParameters.scope;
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
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/branding/drops`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBrandingDropsResponseFromJSON(jsonValue));
  }

  /**
   * Your drops, newest first, with config, waves, counts (entries, holding, sold, buyers) and phase. ?scope=upcoming|live|past|drafts|all.
   */
  async listBrandingDrops(requestParameters: ListBrandingDropsRequest = {}, initOverrides?: RequestInit): Promise<ListBrandingDropsResponse> {
    const response = await this.listBrandingDropsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit your brand profile: logoUrl, bannerUrl, story, links.
   */
  async updateBrandingBrandRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandingBrandResponse>> {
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
      path: `/v1/branding/brand`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandingBrandResponseFromJSON(jsonValue));
  }

  /**
   * Edit your brand profile: logoUrl, bannerUrl, story, links.
   */
  async updateBrandingBrand(initOverrides?: RequestInit): Promise<GetBrandingBrandResponse> {
    const response = await this.updateBrandingBrandRaw(initOverrides);
    return await response.value();
  }

  /**
   * Authorise a seller to sell your brand, or revoke them: { sellerUserId, status: active|revoked, note? }.
   */
  async updateBrandingBrandSellerRaw(requestParameters: UpdateBrandingBrandSellerOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateBrandingBrandSellerResponse>> {
    if (requestParameters.updateBrandingBrandSellerRequest === null || requestParameters.updateBrandingBrandSellerRequest === undefined) {
      throw new runtime.RequiredError('updateBrandingBrandSellerRequest','Required parameter requestParameters.updateBrandingBrandSellerRequest was null or undefined when calling updateBrandingBrandSeller.');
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
      path: `/v1/branding/brand/sellers`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBrandingBrandSellerRequestToJSON(requestParameters.updateBrandingBrandSellerRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateBrandingBrandSellerResponseFromJSON(jsonValue));
  }

  /**
   * Authorise a seller to sell your brand, or revoke them: { sellerUserId, status: active|revoked, note? }.
   */
  async updateBrandingBrandSeller(requestParameters: UpdateBrandingBrandSellerOperationRequest, initOverrides?: RequestInit): Promise<UpdateBrandingBrandSellerResponse> {
    const response = await this.updateBrandingBrandSellerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a drop that is not live yet. A published drop refuses rule problems (400 drop_config_problems).
   */
  async updateBrandingDropRaw(requestParameters: UpdateBrandingDropOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBrandingDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBrandingDrop.');
    }

    if (requestParameters.updateBrandingDropRequest === null || requestParameters.updateBrandingDropRequest === undefined) {
      throw new runtime.RequiredError('updateBrandingDropRequest','Required parameter requestParameters.updateBrandingDropRequest was null or undefined when calling updateBrandingDrop.');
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
      path: `/v1/branding/drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBrandingDropRequestToJSON(requestParameters.updateBrandingDropRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBrandingDropResponseFromJSON(jsonValue));
  }

  /**
   * Edit a drop that is not live yet. A published drop refuses rule problems (400 drop_config_problems).
   */
  async updateBrandingDrop(requestParameters: UpdateBrandingDropOperationRequest, initOverrides?: RequestInit): Promise<CreateBrandingDropResponse> {
    const response = await this.updateBrandingDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save an event\'s full settings (where, access, reminders, check-in, recording, linked drops) and ticket tiers.
   */
  async updateBrandingEventSettingRaw(requestParameters: UpdateBrandingEventSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateBrandingEventSettingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBrandingEventSetting.');
    }

    if (requestParameters.updateBrandingEventSettingRequest === null || requestParameters.updateBrandingEventSettingRequest === undefined) {
      throw new runtime.RequiredError('updateBrandingEventSettingRequest','Required parameter requestParameters.updateBrandingEventSettingRequest was null or undefined when calling updateBrandingEventSetting.');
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
      path: `/v1/branding/events/{id}/settings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBrandingEventSettingRequestToJSON(requestParameters.updateBrandingEventSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateBrandingEventSettingResponseFromJSON(jsonValue));
  }

  /**
   * Save an event\'s full settings (where, access, reminders, check-in, recording, linked drops) and ticket tiers.
   */
  async updateBrandingEventSetting(requestParameters: UpdateBrandingEventSettingOperationRequest, initOverrides?: RequestInit): Promise<UpdateBrandingEventSettingResponse> {
    const response = await this.updateBrandingEventSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change the store’s Branding defaults (any subset of the fields).
   */
  async updateBrandingSettingRaw(requestParameters: UpdateBrandingSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandingSettingResponse>> {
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
      path: `/v1/branding/settings`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBrandingSettingRequestToJSON(requestParameters.updateBrandingSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandingSettingResponseFromJSON(jsonValue));
  }

  /**
   * Change the store’s Branding defaults (any subset of the fields).
   */
  async updateBrandingSetting(requestParameters: UpdateBrandingSettingOperationRequest = {}, initOverrides?: RequestInit): Promise<GetBrandingSettingResponse> {
    const response = await this.updateBrandingSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetBrandingEventScopeEnum {
  Upcoming = 'upcoming',
  Past = 'past'
}
export enum ListBrandingDropsScopeEnum {
  All = 'all',
  Live = 'live',
  Upcoming = 'upcoming',
  Past = 'past',
  Drafts = 'drafts'
}
