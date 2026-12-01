import * as runtime from '../runtime.ts';
import {
  CreateAdOffsiteCampaignRequest,
  CreateAdOffsiteCampaignRequestFromJSON,
  CreateAdOffsiteCampaignRequestToJSON,
  CreateAdOffsiteCampaignResponse,
  CreateAdOffsiteCampaignResponseFromJSON,
  CreateAdOffsiteCampaignResponseToJSON,
  CreateAdOffsiteResumeResponse,
  CreateAdOffsiteResumeResponseFromJSON,
  CreateAdOffsiteResumeResponseToJSON,
  CreateListingAdBulkAddRequest,
  CreateListingAdBulkAddRequestFromJSON,
  CreateListingAdBulkAddRequestToJSON,
  CreateListingAdBulkAddResponse,
  CreateListingAdBulkAddResponseFromJSON,
  CreateListingAdBulkAddResponseToJSON,
  CreateListingAdCampaignListingRequest,
  CreateListingAdCampaignListingRequestFromJSON,
  CreateListingAdCampaignListingRequestToJSON,
  CreateListingAdCampaignListingResponse,
  CreateListingAdCampaignListingResponseFromJSON,
  CreateListingAdCampaignListingResponseToJSON,
  CreateListingAdCampaignRequest,
  CreateListingAdCampaignRequestFromJSON,
  CreateListingAdCampaignRequestToJSON,
  CreateListingAdCampaignResponse,
  CreateListingAdCampaignResponseFromJSON,
  CreateListingAdCampaignResponseToJSON,
  CreateMarketplaceAdCampaignEnrolRequest,
  CreateMarketplaceAdCampaignEnrolRequestFromJSON,
  CreateMarketplaceAdCampaignEnrolRequestToJSON,
  CreateMarketplaceAdCampaignEnrolResponse,
  CreateMarketplaceAdCampaignEnrolResponseFromJSON,
  CreateMarketplaceAdCampaignEnrolResponseToJSON,
  CreateMarketplaceAdRuleRequest,
  CreateMarketplaceAdRuleRequestFromJSON,
  CreateMarketplaceAdRuleRequestToJSON,
  CreateMarketplaceAdRuleRunRequest,
  CreateMarketplaceAdRuleRunRequestFromJSON,
  CreateMarketplaceAdRuleRunRequestToJSON,
  CreateMarketplaceAdRuleRunResponse,
  CreateMarketplaceAdRuleRunResponseFromJSON,
  CreateMarketplaceAdRuleRunResponseToJSON,
  CreateSponsoredAdBillingTopupLinkRequest,
  CreateSponsoredAdBillingTopupLinkRequestFromJSON,
  CreateSponsoredAdBillingTopupLinkRequestToJSON,
  CreateSponsoredAdBillingTopupLinkResponse,
  CreateSponsoredAdBillingTopupLinkResponseFromJSON,
  CreateSponsoredAdBillingTopupLinkResponseToJSON,
  CreateSponsoredAdBoostRemoveRequest,
  CreateSponsoredAdBoostRemoveRequestFromJSON,
  CreateSponsoredAdBoostRemoveRequestToJSON,
  CreateSponsoredAdBoostRemoveResponse,
  CreateSponsoredAdBoostRemoveResponseFromJSON,
  CreateSponsoredAdBoostRemoveResponseToJSON,
  CreateSponsoredAdCampaignRequest,
  CreateSponsoredAdCampaignRequestFromJSON,
  CreateSponsoredAdCampaignRequestToJSON,
  DeleteStoryResponse,
  DeleteStoryResponseFromJSON,
  DeleteStoryResponseToJSON,
  GetAdOffsiteEligibilityResponse,
  GetAdOffsiteEligibilityResponseFromJSON,
  GetAdOffsiteEligibilityResponseToJSON,
  GetAdOffsiteReportResponse,
  GetAdOffsiteReportResponseFromJSON,
  GetAdOffsiteReportResponseToJSON,
  GetAdOffsiteResponse,
  GetAdOffsiteResponseFromJSON,
  GetAdOffsiteResponseToJSON,
  GetListingAdListingResponse,
  GetListingAdListingResponseFromJSON,
  GetListingAdListingResponseToJSON,
  GetMarketplaceAdCampaignResponse,
  GetMarketplaceAdCampaignResponseFromJSON,
  GetMarketplaceAdCampaignResponseToJSON,
  GetSponsoredAdBillingResponse,
  GetSponsoredAdBillingResponseFromJSON,
  GetSponsoredAdBillingResponseToJSON,
  GetSponsoredAdBillingStatementResponse,
  GetSponsoredAdBillingStatementResponseFromJSON,
  GetSponsoredAdBillingStatementResponseToJSON,
  GetSponsoredAdFundResponse,
  GetSponsoredAdFundResponseFromJSON,
  GetSponsoredAdFundResponseToJSON,
  GetSponsoredAdReportResponse,
  GetSponsoredAdReportResponseFromJSON,
  GetSponsoredAdReportResponseToJSON,
  ListListingAdCampaignsResponse,
  ListListingAdCampaignsResponseFromJSON,
  ListListingAdCampaignsResponseToJSON,
  ListListingAdPlatformsResponse,
  ListListingAdPlatformsResponseFromJSON,
  ListListingAdPlatformsResponseToJSON,
  ListMarketplaceAdCampaignCandidatesResponse,
  ListMarketplaceAdCampaignCandidatesResponseFromJSON,
  ListMarketplaceAdCampaignCandidatesResponseToJSON,
  ListMarketplaceAdCampaignListingsResponse,
  ListMarketplaceAdCampaignListingsResponseFromJSON,
  ListMarketplaceAdCampaignListingsResponseToJSON,
  ListMarketplaceAdRulesResponse,
  ListMarketplaceAdRulesResponseFromJSON,
  ListMarketplaceAdRulesResponseToJSON,
  ListMarketplaceAdsResponse,
  ListMarketplaceAdsResponseFromJSON,
  ListMarketplaceAdsResponseToJSON,
  ListSponsoredAdBillingHistoryResponse,
  ListSponsoredAdBillingHistoryResponseFromJSON,
  ListSponsoredAdBillingHistoryResponseToJSON,
  ListSponsoredAdBillingStatementsResponse,
  ListSponsoredAdBillingStatementsResponseFromJSON,
  ListSponsoredAdBillingStatementsResponseToJSON,
  ListSponsoredAdBoostsResponse,
  ListSponsoredAdBoostsResponseFromJSON,
  ListSponsoredAdBoostsResponseToJSON,
  ListSponsoredAdCampaignsResponse,
  ListSponsoredAdCampaignsResponseFromJSON,
  ListSponsoredAdCampaignsResponseToJSON,
  ListSponsoredAdListingsResponse,
  ListSponsoredAdListingsResponseFromJSON,
  ListSponsoredAdListingsResponseToJSON,
  MarketplaceAdRuleResponse,
  MarketplaceAdRuleResponseFromJSON,
  MarketplaceAdRuleResponseToJSON,
  SponsoredAdCampaignResponse,
  SponsoredAdCampaignResponseFromJSON,
  SponsoredAdCampaignResponseToJSON,
  SponsoredAdResponse,
  SponsoredAdResponseFromJSON,
  SponsoredAdResponseToJSON,
  UpdateAdOffsiteRequest,
  UpdateAdOffsiteRequestFromJSON,
  UpdateAdOffsiteRequestToJSON,
  UpdateAdOffsiteResponse,
  UpdateAdOffsiteResponseFromJSON,
  UpdateAdOffsiteResponseToJSON,
  UpdateListingAdCampaignRequest,
  UpdateListingAdCampaignRequestFromJSON,
  UpdateListingAdCampaignRequestToJSON,
  UpdateListingAdListingRateRequest,
  UpdateListingAdListingRateRequestFromJSON,
  UpdateListingAdListingRateRequestToJSON,
  UpdateListingAdListingRateResponse,
  UpdateListingAdListingRateResponseFromJSON,
  UpdateListingAdListingRateResponseToJSON,
  UpdateMarketplaceAdRuleRequest,
  UpdateMarketplaceAdRuleRequestFromJSON,
  UpdateMarketplaceAdRuleRequestToJSON,
  UpdateSponsoredAdBillingAutoTopupRequest,
  UpdateSponsoredAdBillingAutoTopupRequestFromJSON,
  UpdateSponsoredAdBillingAutoTopupRequestToJSON,
  UpdateSponsoredAdBoostRequest,
  UpdateSponsoredAdBoostRequestFromJSON,
  UpdateSponsoredAdBoostRequestToJSON,
  UpdateSponsoredAdBoostResponse,
  UpdateSponsoredAdBoostResponseFromJSON,
  UpdateSponsoredAdBoostResponseToJSON,
  UpdateSponsoredAdCampaignRequest,
  UpdateSponsoredAdCampaignRequestFromJSON,
  UpdateSponsoredAdCampaignRequestToJSON,
} from '../models/index.ts';

export interface CreateAdOffsiteCampaignOperationRequest {
  createAdOffsiteCampaignRequest: CreateAdOffsiteCampaignRequest;
}

export interface CreateListingAdBulkAddOperationRequest {
  createListingAdBulkAddRequest: CreateListingAdBulkAddRequest;
}

export interface CreateListingAdCampaignOperationRequest {
  platform: string;
  createListingAdCampaignRequest: CreateListingAdCampaignRequest;
}

export interface CreateListingAdCampaignListingOperationRequest {
  platform: string;
  campaignId: string;
  createListingAdCampaignListingRequest: CreateListingAdCampaignListingRequest;
}

export interface CreateListingAdCampaignListingRemoveRequest {
  platform: string;
  campaignId: string;
  createSponsoredAdBoostRemoveRequest: CreateSponsoredAdBoostRemoveRequest;
}

export interface CreateMarketplaceAdCampaignEnrolOperationRequest {
  platform: string;
  campaignId: string;
  createMarketplaceAdCampaignEnrolRequest: CreateMarketplaceAdCampaignEnrolRequest;
}

export interface CreateMarketplaceAdRuleOperationRequest {
  createMarketplaceAdRuleRequest: CreateMarketplaceAdRuleRequest;
}

export interface CreateMarketplaceAdRuleRunOperationRequest {
  id: string;
  createMarketplaceAdRuleRunRequest?: CreateMarketplaceAdRuleRunRequest;
}

export interface CreateSponsoredAdBillingTopupLinkOperationRequest {
  createSponsoredAdBillingTopupLinkRequest: CreateSponsoredAdBillingTopupLinkRequest;
}

export interface CreateSponsoredAdBoostRemoveOperationRequest {
  createSponsoredAdBoostRemoveRequest: CreateSponsoredAdBoostRemoveRequest;
}

export interface CreateSponsoredAdCampaignOperationRequest {
  createSponsoredAdCampaignRequest: CreateSponsoredAdCampaignRequest;
}

export interface CreateSponsoredAdCampaignDuplicateRequest {
  id: string;
}

export interface CreateSponsoredAdCampaignStatusRequest {
  id: string;
}

export interface DeleteMarketplaceAdRuleRequest {
  id: string;
}

export interface GetAdOffsiteEligibilityRequest {
  network: GetAdOffsiteEligibilityNetworkEnum;
  category: string;
}

export interface GetListingAdListingRequest {
  listingId: string;
}

export interface GetMarketplaceAdCampaignRequest {
  platform: string;
  campaignId: string;
}

export interface GetMarketplaceAdRuleRequest {
  id: string;
}

export interface GetSponsoredAdBillingRequest {
  refresh?: boolean;
}

export interface GetSponsoredAdBillingStatementRequest {
  month: string;
}

export interface GetSponsoredAdBillingStatementPdfRequest {
  month: string;
}

export interface GetSponsoredAdBillingTopupReceiptRequest {
  id: string;
}

export interface GetSponsoredAdCampaignRequest {
  id: string;
  from?: string;
  to?: string;
}

export interface GetSponsoredAdFundRequest {
  refresh?: boolean;
}

export interface GetSponsoredAdReportRequest {
  from?: string;
  to?: string;
}

export interface ListListingAdCampaignsRequest {
  platform: string;
  refresh?: ListListingAdCampaignsRefreshEnum;
}

export interface ListMarketplaceAdCampaignCandidatesRequest {
  platform: string;
  campaignId: string;
  q?: string;
  page?: number;
  pageSize?: number;
}

export interface ListMarketplaceAdCampaignListingsRequest {
  platform: string;
  campaignId: string;
  q?: string;
  status?: ListMarketplaceAdCampaignListingsStatusEnum;
  page?: number;
  pageSize?: number;
}

export interface ListMarketplaceAdsRequest {
  q?: string;
  platform?: string;
  status?: ListMarketplaceAdsStatusEnum;
  sort?: ListMarketplaceAdsSortEnum;
  days?: number;
  refresh?: ListMarketplaceAdsRefreshEnum;
  page?: number;
  pageSize?: number;
}

export interface ListSponsoredAdBillingHistoryRequest {
  kind?: ListSponsoredAdBillingHistoryKindEnum;
  before?: string;
  limit?: number;
}

export interface ListSponsoredAdCampaignsRequest {
  from?: string;
  to?: string;
}

export interface ListSponsoredAdListingsRequest {
  from?: string;
  to?: string;
}

export interface UpdateAdOffsiteOperationRequest {
  updateAdOffsiteRequest: UpdateAdOffsiteRequest;
}

export interface UpdateListingAdCampaignOperationRequest {
  platform: string;
  campaignId: string;
  updateListingAdCampaignRequest: UpdateListingAdCampaignRequest;
}

export interface UpdateListingAdListingRateOperationRequest {
  platform: string;
  platformListingId: string;
  updateListingAdListingRateRequest: UpdateListingAdListingRateRequest;
}

export interface UpdateMarketplaceAdRuleOperationRequest {
  id: string;
  updateMarketplaceAdRuleRequest: UpdateMarketplaceAdRuleRequest;
}

export interface UpdateSponsoredAdBillingAutoTopupOperationRequest {
  updateSponsoredAdBillingAutoTopupRequest: UpdateSponsoredAdBillingAutoTopupRequest;
}

export interface UpdateSponsoredAdBoostOperationRequest {
  updateSponsoredAdBoostRequest: UpdateSponsoredAdBoostRequest;
}

export interface UpdateSponsoredAdCampaignOperationRequest {
  id: string;
  updateSponsoredAdCampaignRequest: UpdateSponsoredAdCampaignRequest;
}

export class AdsApi extends runtime.BaseAPI {

  /**
   * Creative is built from the structured fields you pass — title, condition as you recorded it, price, image. We generate no prose and invent no claims about condition or authenticity: an ad saying \"mint\" or \"authenticated\" when your listing says neither is a misrepresentation we authored and YOU would take the dispute for. Refuses with 403 when no ad network is wired, rather than returning a campaign that does not exist — a campaign row marked live with nothing behind it would read as spending your money when it is not.
   * Launch an offsite campaign for an item.
   */
  async createAdOffsiteCampaignRaw(requestParameters: CreateAdOffsiteCampaignOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAdOffsiteCampaignResponse>> {
    if (requestParameters.createAdOffsiteCampaignRequest === null || requestParameters.createAdOffsiteCampaignRequest === undefined) {
      throw new runtime.RequiredError('createAdOffsiteCampaignRequest','Required parameter requestParameters.createAdOffsiteCampaignRequest was null or undefined when calling createAdOffsiteCampaign.');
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
      path: `/v1/ads/offsite/campaigns`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAdOffsiteCampaignRequestToJSON(requestParameters.createAdOffsiteCampaignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAdOffsiteCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Creative is built from the structured fields you pass — title, condition as you recorded it, price, image. We generate no prose and invent no claims about condition or authenticity: an ad saying \"mint\" or \"authenticated\" when your listing says neither is a misrepresentation we authored and YOU would take the dispute for. Refuses with 403 when no ad network is wired, rather than returning a campaign that does not exist — a campaign row marked live with nothing behind it would read as spending your money when it is not.
   * Launch an offsite campaign for an item.
   */
  async createAdOffsiteCampaign(requestParameters: CreateAdOffsiteCampaignOperationRequest, initOverrides?: RequestInit): Promise<CreateAdOffsiteCampaignResponse> {
    const response = await this.createAdOffsiteCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns 409 when you are not actually paused. The pause reason is worth reading first — resuming without changing anything will usually just trip the floor again over the next window.
   * Clear an auto-pause and resume offsite spend.
   */
  async createAdOffsiteResumeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAdOffsiteResumeResponse>> {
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
      path: `/v1/ads/offsite/resume`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAdOffsiteResumeResponseFromJSON(jsonValue));
  }

  /**
   * Returns 409 when you are not actually paused. The pause reason is worth reading first — resuming without changing anything will usually just trip the floor again over the next window.
   * Clear an auto-pause and resume offsite spend.
   */
  async createAdOffsiteResume(initOverrides?: RequestInit): Promise<CreateAdOffsiteResumeResponse> {
    const response = await this.createAdOffsiteResumeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Add listings to a campaign by master listing id: each listing\'s live row on `platform` joins campaignId (a Crossly campaign uuid, or the marketplace\'s campaign id). A listing not live there is its own failed result.
   */
  async createListingAdBulkAddRaw(requestParameters: CreateListingAdBulkAddOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingAdBulkAddResponse>> {
    if (requestParameters.createListingAdBulkAddRequest === null || requestParameters.createListingAdBulkAddRequest === undefined) {
      throw new runtime.RequiredError('createListingAdBulkAddRequest','Required parameter requestParameters.createListingAdBulkAddRequest was null or undefined when calling createListingAdBulkAdd.');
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
      path: `/v1/listing-ads/bulk-add`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingAdBulkAddRequestToJSON(requestParameters.createListingAdBulkAddRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingAdBulkAddResponseFromJSON(jsonValue));
  }

  /**
   * Add listings to a campaign by master listing id: each listing\'s live row on `platform` joins campaignId (a Crossly campaign uuid, or the marketplace\'s campaign id). A listing not live there is its own failed result.
   */
  async createListingAdBulkAdd(requestParameters: CreateListingAdBulkAddOperationRequest, initOverrides?: RequestInit): Promise<CreateListingAdBulkAddResponse> {
    const response = await this.createListingAdBulkAddRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a campaign on the marketplace: program (promoted_listing_rate = eBay General, a % of the sale; cpc_campaign = eBay Priority, a daily budget), name, ratePct or dailyBudgetCents, startsAt/endsAt, and the program fields. Idempotency-Key supported.
   */
  async createListingAdCampaignRaw(requestParameters: CreateListingAdCampaignOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingAdCampaignResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createListingAdCampaign.');
    }

    if (requestParameters.createListingAdCampaignRequest === null || requestParameters.createListingAdCampaignRequest === undefined) {
      throw new runtime.RequiredError('createListingAdCampaignRequest','Required parameter requestParameters.createListingAdCampaignRequest was null or undefined when calling createListingAdCampaign.');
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
      path: `/v1/listing-ads/{platform}/campaigns`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingAdCampaignRequestToJSON(requestParameters.createListingAdCampaignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingAdCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Create a campaign on the marketplace: program (promoted_listing_rate = eBay General, a % of the sale; cpc_campaign = eBay Priority, a daily budget), name, ratePct or dailyBudgetCents, startsAt/endsAt, and the program fields. Idempotency-Key supported.
   */
  async createListingAdCampaign(requestParameters: CreateListingAdCampaignOperationRequest, initOverrides?: RequestInit): Promise<CreateListingAdCampaignResponse> {
    const response = await this.createListingAdCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Promote listings in a marketplace campaign. platformListingIds are Crossly platform-listing ids on that marketplace; ratePct sets the ad rate (eBay General). One result per listing.
   */
  async createListingAdCampaignListingRaw(requestParameters: CreateListingAdCampaignListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingAdCampaignListingResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createListingAdCampaignListing.');
    }

    if (requestParameters.campaignId === null || requestParameters.campaignId === undefined) {
      throw new runtime.RequiredError('campaignId','Required parameter requestParameters.campaignId was null or undefined when calling createListingAdCampaignListing.');
    }

    if (requestParameters.createListingAdCampaignListingRequest === null || requestParameters.createListingAdCampaignListingRequest === undefined) {
      throw new runtime.RequiredError('createListingAdCampaignListingRequest','Required parameter requestParameters.createListingAdCampaignListingRequest was null or undefined when calling createListingAdCampaignListing.');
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
      path: `/v1/listing-ads/{platform}/campaigns/{campaignId}/listings`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"campaignId"}}`, encodeURIComponent(String(requestParameters.campaignId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingAdCampaignListingRequestToJSON(requestParameters.createListingAdCampaignListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingAdCampaignListingResponseFromJSON(jsonValue));
  }

  /**
   * Promote listings in a marketplace campaign. platformListingIds are Crossly platform-listing ids on that marketplace; ratePct sets the ad rate (eBay General). One result per listing.
   */
  async createListingAdCampaignListing(requestParameters: CreateListingAdCampaignListingOperationRequest, initOverrides?: RequestInit): Promise<CreateListingAdCampaignListingResponse> {
    const response = await this.createListingAdCampaignListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop promoting listings in a marketplace campaign. One result per listing.
   */
  async createListingAdCampaignListingRemoveRaw(requestParameters: CreateListingAdCampaignListingRemoveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingAdCampaignListingResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createListingAdCampaignListingRemove.');
    }

    if (requestParameters.campaignId === null || requestParameters.campaignId === undefined) {
      throw new runtime.RequiredError('campaignId','Required parameter requestParameters.campaignId was null or undefined when calling createListingAdCampaignListingRemove.');
    }

    if (requestParameters.createSponsoredAdBoostRemoveRequest === null || requestParameters.createSponsoredAdBoostRemoveRequest === undefined) {
      throw new runtime.RequiredError('createSponsoredAdBoostRemoveRequest','Required parameter requestParameters.createSponsoredAdBoostRemoveRequest was null or undefined when calling createListingAdCampaignListingRemove.');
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
      path: `/v1/listing-ads/{platform}/campaigns/{campaignId}/listings/remove`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"campaignId"}}`, encodeURIComponent(String(requestParameters.campaignId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSponsoredAdBoostRemoveRequestToJSON(requestParameters.createSponsoredAdBoostRemoveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingAdCampaignListingResponseFromJSON(jsonValue));
  }

  /**
   * Stop promoting listings in a marketplace campaign. One result per listing.
   */
  async createListingAdCampaignListingRemove(requestParameters: CreateListingAdCampaignListingRemoveRequest, initOverrides?: RequestInit): Promise<CreateListingAdCampaignListingResponse> {
    const response = await this.createListingAdCampaignListingRemoveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add and remove listings in a marketplace campaign as one reviewed change: add / remove (Crossly platform-listing ids), ratePct, marginGuard (default on: skip a listing whose price minus the ad fee falls below its break-even floor), lowerRateToMargin, dryRun. Returns the plan (create / edit / remove / unchanged / skip) and, unless dryRun, one outcome per change.
   */
  async createMarketplaceAdCampaignEnrolRaw(requestParameters: CreateMarketplaceAdCampaignEnrolOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMarketplaceAdCampaignEnrolResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createMarketplaceAdCampaignEnrol.');
    }

    if (requestParameters.campaignId === null || requestParameters.campaignId === undefined) {
      throw new runtime.RequiredError('campaignId','Required parameter requestParameters.campaignId was null or undefined when calling createMarketplaceAdCampaignEnrol.');
    }

    if (requestParameters.createMarketplaceAdCampaignEnrolRequest === null || requestParameters.createMarketplaceAdCampaignEnrolRequest === undefined) {
      throw new runtime.RequiredError('createMarketplaceAdCampaignEnrolRequest','Required parameter requestParameters.createMarketplaceAdCampaignEnrolRequest was null or undefined when calling createMarketplaceAdCampaignEnrol.');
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
      path: `/v1/marketplace-ads/{platform}/campaigns/{campaignId}/enrol`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"campaignId"}}`, encodeURIComponent(String(requestParameters.campaignId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMarketplaceAdCampaignEnrolRequestToJSON(requestParameters.createMarketplaceAdCampaignEnrolRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMarketplaceAdCampaignEnrolResponseFromJSON(jsonValue));
  }

  /**
   * Add and remove listings in a marketplace campaign as one reviewed change: add / remove (Crossly platform-listing ids), ratePct, marginGuard (default on: skip a listing whose price minus the ad fee falls below its break-even floor), lowerRateToMargin, dryRun. Returns the plan (create / edit / remove / unchanged / skip) and, unless dryRun, one outcome per change.
   */
  async createMarketplaceAdCampaignEnrol(requestParameters: CreateMarketplaceAdCampaignEnrolOperationRequest, initOverrides?: RequestInit): Promise<CreateMarketplaceAdCampaignEnrolResponse> {
    const response = await this.createMarketplaceAdCampaignEnrolRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create an auto-enrol rule: platform, campaignId, filters (minDaysListed, category, priceMinCents, priceMaxCents, labels), ratePct, maxRateByMargin. It runs daily: matching live listings join the campaign behind the margin guard, and ones it enrolled that stop matching leave. Idempotency-Key supported.
   */
  async createMarketplaceAdRuleRaw(requestParameters: CreateMarketplaceAdRuleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketplaceAdRuleResponse>> {
    if (requestParameters.createMarketplaceAdRuleRequest === null || requestParameters.createMarketplaceAdRuleRequest === undefined) {
      throw new runtime.RequiredError('createMarketplaceAdRuleRequest','Required parameter requestParameters.createMarketplaceAdRuleRequest was null or undefined when calling createMarketplaceAdRule.');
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
      path: `/v1/marketplace-ads/rules`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMarketplaceAdRuleRequestToJSON(requestParameters.createMarketplaceAdRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketplaceAdRuleResponseFromJSON(jsonValue));
  }

  /**
   * Create an auto-enrol rule: platform, campaignId, filters (minDaysListed, category, priceMinCents, priceMaxCents, labels), ratePct, maxRateByMargin. It runs daily: matching live listings join the campaign behind the margin guard, and ones it enrolled that stop matching leave. Idempotency-Key supported.
   */
  async createMarketplaceAdRule(requestParameters: CreateMarketplaceAdRuleOperationRequest, initOverrides?: RequestInit): Promise<MarketplaceAdRuleResponse> {
    const response = await this.createMarketplaceAdRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Run an auto-enrol rule now. dryRun=true returns the plan (create / remove / skip with the reason) and changes nothing.
   */
  async createMarketplaceAdRuleRunRaw(requestParameters: CreateMarketplaceAdRuleRunOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMarketplaceAdRuleRunResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createMarketplaceAdRuleRun.');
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
      path: `/v1/marketplace-ads/rules/{id}/run`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMarketplaceAdRuleRunRequestToJSON(requestParameters.createMarketplaceAdRuleRunRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMarketplaceAdRuleRunResponseFromJSON(jsonValue));
  }

  /**
   * Run an auto-enrol rule now. dryRun=true returns the plan (create / remove / skip with the reason) and changes nothing.
   */
  async createMarketplaceAdRuleRun(requestParameters: CreateMarketplaceAdRuleRunOperationRequest, initOverrides?: RequestInit): Promise<CreateMarketplaceAdRuleRunResponse> {
    const response = await this.createMarketplaceAdRuleRunRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A Stripe Checkout link that adds amountCents ($5–$10,000) to the ad balance when the seller pays it. Nothing is charged until they do. Use an Idempotency-Key to get the same link back on a retry.
   */
  async createSponsoredAdBillingTopupLinkRaw(requestParameters: CreateSponsoredAdBillingTopupLinkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSponsoredAdBillingTopupLinkResponse>> {
    if (requestParameters.createSponsoredAdBillingTopupLinkRequest === null || requestParameters.createSponsoredAdBillingTopupLinkRequest === undefined) {
      throw new runtime.RequiredError('createSponsoredAdBillingTopupLinkRequest','Required parameter requestParameters.createSponsoredAdBillingTopupLinkRequest was null or undefined when calling createSponsoredAdBillingTopupLink.');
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
      path: `/v1/sponsored-ads/billing/topup-link`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSponsoredAdBillingTopupLinkRequestToJSON(requestParameters.createSponsoredAdBillingTopupLinkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSponsoredAdBillingTopupLinkResponseFromJSON(jsonValue));
  }

  /**
   * A Stripe Checkout link that adds amountCents ($5–$10,000) to the ad balance when the seller pays it. Nothing is charged until they do. Use an Idempotency-Key to get the same link back on a retry.
   */
  async createSponsoredAdBillingTopupLink(requestParameters: CreateSponsoredAdBillingTopupLinkOperationRequest, initOverrides?: RequestInit): Promise<CreateSponsoredAdBillingTopupLinkResponse> {
    const response = await this.createSponsoredAdBillingTopupLinkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop boosting listings in bulk.
   */
  async createSponsoredAdBoostRemoveRaw(requestParameters: CreateSponsoredAdBoostRemoveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSponsoredAdBoostRemoveResponse>> {
    if (requestParameters.createSponsoredAdBoostRemoveRequest === null || requestParameters.createSponsoredAdBoostRemoveRequest === undefined) {
      throw new runtime.RequiredError('createSponsoredAdBoostRemoveRequest','Required parameter requestParameters.createSponsoredAdBoostRemoveRequest was null or undefined when calling createSponsoredAdBoostRemove.');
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
      path: `/v1/sponsored-ads/boosts/remove`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSponsoredAdBoostRemoveRequestToJSON(requestParameters.createSponsoredAdBoostRemoveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSponsoredAdBoostRemoveResponseFromJSON(jsonValue));
  }

  /**
   * Stop boosting listings in bulk.
   */
  async createSponsoredAdBoostRemove(requestParameters: CreateSponsoredAdBoostRemoveOperationRequest, initOverrides?: RequestInit): Promise<CreateSponsoredAdBoostRemoveResponse> {
    const response = await this.createSponsoredAdBoostRemoveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a Sponsored Listings campaign: name, dailyBudgetCents (≥100), optional totalBudgetCents, defaultBidCents (5–10000; the max bid under bidStrategy \"auto\"), placements (search, browse, product_page, home_rail, storefront, worlds_surface), goal (sales | visits), optional targetCategories / targetRegions (ISO countries) / targetDevices (mobile, desktop, app), optional startsAt/endsAt, listings [{platformListingId, bidCents?, boostBps? (100–2000, pay-on-sale Boost; null clears)}], keywords [{keyword, matchType broad|phrase|exact, negative?, bidCents?}], worldTargets [{kind showroom|convention, id, bidCents?, status?}] (your showroom or a convention you host, promoted in the Crossly World directory; at least one listing or world target), status active|draft. A catalog boost: targetType \"wholesale_catalog\" + targetCatalogId (your catalog), no listings, keywords or world targets; it ranks Sponsored in the wholesale directory. bidStrategy defaults to your account default. Clicks are charged from your ad funds (ad balance and/or CBX, ad credit first); with none it waits as out_of_budget.
   */
  async createSponsoredAdCampaignRaw(requestParameters: CreateSponsoredAdCampaignOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SponsoredAdCampaignResponse>> {
    if (requestParameters.createSponsoredAdCampaignRequest === null || requestParameters.createSponsoredAdCampaignRequest === undefined) {
      throw new runtime.RequiredError('createSponsoredAdCampaignRequest','Required parameter requestParameters.createSponsoredAdCampaignRequest was null or undefined when calling createSponsoredAdCampaign.');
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
      path: `/v1/sponsored-ads/campaigns`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSponsoredAdCampaignRequestToJSON(requestParameters.createSponsoredAdCampaignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SponsoredAdCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Create a Sponsored Listings campaign: name, dailyBudgetCents (≥100), optional totalBudgetCents, defaultBidCents (5–10000; the max bid under bidStrategy \"auto\"), placements (search, browse, product_page, home_rail, storefront, worlds_surface), goal (sales | visits), optional targetCategories / targetRegions (ISO countries) / targetDevices (mobile, desktop, app), optional startsAt/endsAt, listings [{platformListingId, bidCents?, boostBps? (100–2000, pay-on-sale Boost; null clears)}], keywords [{keyword, matchType broad|phrase|exact, negative?, bidCents?}], worldTargets [{kind showroom|convention, id, bidCents?, status?}] (your showroom or a convention you host, promoted in the Crossly World directory; at least one listing or world target), status active|draft. A catalog boost: targetType \"wholesale_catalog\" + targetCatalogId (your catalog), no listings, keywords or world targets; it ranks Sponsored in the wholesale directory. bidStrategy defaults to your account default. Clicks are charged from your ad funds (ad balance and/or CBX, ad credit first); with none it waits as out_of_budget.
   */
  async createSponsoredAdCampaign(requestParameters: CreateSponsoredAdCampaignOperationRequest, initOverrides?: RequestInit): Promise<SponsoredAdCampaignResponse> {
    const response = await this.createSponsoredAdCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Copy a campaign (settings, listings, keywords) as a new draft.
   */
  async createSponsoredAdCampaignDuplicateRaw(requestParameters: CreateSponsoredAdCampaignDuplicateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SponsoredAdCampaignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSponsoredAdCampaignDuplicate.');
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
      path: `/v1/sponsored-ads/campaigns/{id}/duplicate`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SponsoredAdCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Copy a campaign (settings, listings, keywords) as a new draft.
   */
  async createSponsoredAdCampaignDuplicate(requestParameters: CreateSponsoredAdCampaignDuplicateRequest, initOverrides?: RequestInit): Promise<SponsoredAdCampaignResponse> {
    const response = await this.createSponsoredAdCampaignDuplicateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a campaign active (launch/resume), paused, or ended (final). Resuming with no ad funds to pay for clicks leaves it out_of_budget until you top up.
   */
  async createSponsoredAdCampaignStatusRaw(requestParameters: CreateSponsoredAdCampaignStatusRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SponsoredAdCampaignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSponsoredAdCampaignStatus.');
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
      path: `/v1/sponsored-ads/campaigns/{id}/status`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SponsoredAdCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Set a campaign active (launch/resume), paused, or ended (final). Resuming with no ad funds to pay for clicks leaves it out_of_budget until you top up.
   */
  async createSponsoredAdCampaignStatus(requestParameters: CreateSponsoredAdCampaignStatusRequest, initOverrides?: RequestInit): Promise<SponsoredAdCampaignResponse> {
    const response = await this.createSponsoredAdCampaignStatusRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete an auto-enrol rule. Listings it enrolled stay in the campaign.
   */
  async deleteMarketplaceAdRuleRaw(requestParameters: DeleteMarketplaceAdRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteMarketplaceAdRule.');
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
      path: `/v1/marketplace-ads/rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteStoryResponseFromJSON(jsonValue));
  }

  /**
   * Delete an auto-enrol rule. Listings it enrolled stay in the campaign.
   */
  async deleteMarketplaceAdRule(requestParameters: DeleteMarketplaceAdRuleRequest, initOverrides?: RequestInit): Promise<DeleteStoryResponse> {
    const response = await this.deleteMarketplaceAdRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Offsite ads spend your CBX advertising budget on external networks — Google, Meta and similar — at our discretion. Your item gets promoted, and the traffic lands on Crossly. OFF unless you turn it on, and there is no path that enables it on your behalf. Media is passed through AT COST with a separate, disclosed management fee, so you can always see how much of your budget reached the auction. `minReturnBps` is a STOP, not a guarantee: below it, offsite spend auto-pauses and the rest of your budget reverts to on-platform placement. Nobody can honestly promise ad performance; what we can promise is that it stops.
   * Your offsite-ads opt-in and its terms.
   */
  async getAdOffsiteRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAdOffsiteResponse>> {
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
      path: `/v1/ads/offsite`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAdOffsiteResponseFromJSON(jsonValue));
  }

  /**
   * Offsite ads spend your CBX advertising budget on external networks — Google, Meta and similar — at our discretion. Your item gets promoted, and the traffic lands on Crossly. OFF unless you turn it on, and there is no path that enables it on your behalf. Media is passed through AT COST with a separate, disclosed management fee, so you can always see how much of your budget reached the auction. `minReturnBps` is a STOP, not a guarantee: below it, offsite spend auto-pauses and the rest of your budget reverts to on-platform placement. Nobody can honestly promise ad performance; what we can promise is that it stops.
   * Your offsite-ads opt-in and its terms.
   */
  async getAdOffsite(initOverrides?: RequestInit): Promise<GetAdOffsiteResponse> {
    const response = await this.getAdOffsiteRaw(initOverrides);
    return await response.value();
  }

  /**
   * Reasons: `not_opted_in`, `auto_paused`, `network_not_allowed`, `category_not_allowlisted`, `no_adapter`, `no_budget`. The category check is an ALLOWLIST, so an unclassified category is not eligible. That is not bureaucracy: ad networks suspend the ACCOUNT over a prohibited item, and the account is one shared resource across every merchant using this — so one listing could take offsite ads away from all of them. A blocklist would fail open on the first category nobody thought of.
   * Whether an item can run offsite, and why not.
   */
  async getAdOffsiteEligibilityRaw(requestParameters: GetAdOffsiteEligibilityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAdOffsiteEligibilityResponse>> {
    if (requestParameters.network === null || requestParameters.network === undefined) {
      throw new runtime.RequiredError('network','Required parameter requestParameters.network was null or undefined when calling getAdOffsiteEligibility.');
    }

    if (requestParameters.category === null || requestParameters.category === undefined) {
      throw new runtime.RequiredError('category','Required parameter requestParameters.category was null or undefined when calling getAdOffsiteEligibility.');
    }

    const queryParameters: any = {};

    if (requestParameters.network !== undefined) {
      queryParameters['network'] = requestParameters.network;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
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
      path: `/v1/ads/offsite/eligibility`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAdOffsiteEligibilityResponseFromJSON(jsonValue));
  }

  /**
   * Reasons: `not_opted_in`, `auto_paused`, `network_not_allowed`, `category_not_allowlisted`, `no_adapter`, `no_budget`. The category check is an ALLOWLIST, so an unclassified category is not eligible. That is not bureaucracy: ad networks suspend the ACCOUNT over a prohibited item, and the account is one shared resource across every merchant using this — so one listing could take offsite ads away from all of them. A blocklist would fail open on the first category nobody thought of.
   * Whether an item can run offsite, and why not.
   */
  async getAdOffsiteEligibility(requestParameters: GetAdOffsiteEligibilityRequest, initOverrides?: RequestInit): Promise<GetAdOffsiteEligibilityResponse> {
    const response = await this.getAdOffsiteEligibilityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Spend, impressions and clicks are reported whether or not anything converted. A report showing only conversions is a report nobody can audit, and this is a feature where you handed over discretion over your money. `mediaCostCents` versus `managementFeeCents` answers \"how much of my budget reached the auction\" — the two are recorded separately so the answer survives. `spilloverConversions` is sales your ads produced on OTHER sellers\' items. Reported so you can see whether offsite traffic is reaching buyers who want your item — a high spillover rate is the signal to turn it off. `returnBps` is attributed revenue as bps of spend; compare it with your `minReturnBps` floor.
   * What your offsite budget bought — including the misses.
   */
  async getAdOffsiteReportRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAdOffsiteReportResponse>> {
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
      path: `/v1/ads/offsite/report`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAdOffsiteReportResponseFromJSON(jsonValue));
  }

  /**
   * Spend, impressions and clicks are reported whether or not anything converted. A report showing only conversions is a report nobody can audit, and this is a feature where you handed over discretion over your money. `mediaCostCents` versus `managementFeeCents` answers \"how much of my budget reached the auction\" — the two are recorded separately so the answer survives. `spilloverConversions` is sales your ads produced on OTHER sellers\' items. Reported so you can see whether offsite traffic is reaching buyers who want your item — a high spillover rate is the signal to turn it off. `returnBps` is attributed revenue as bps of spend; compare it with your `minReturnBps` floor.
   * What your offsite budget bought — including the misses.
   */
  async getAdOffsiteReport(initOverrides?: RequestInit): Promise<GetAdOffsiteReportResponse> {
    const response = await this.getAdOffsiteReportRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every promotion of one listing: its Crossly campaigns and Boost, and each marketplace ad with status, campaign, rate and last sync.
   */
  async getListingAdListingRaw(requestParameters: GetListingAdListingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingAdListingResponse>> {
    if (requestParameters.listingId === null || requestParameters.listingId === undefined) {
      throw new runtime.RequiredError('listingId','Required parameter requestParameters.listingId was null or undefined when calling getListingAdListing.');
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
      path: `/v1/listing-ads/listings/{listingId}`.replace(`{${"listingId"}}`, encodeURIComponent(String(requestParameters.listingId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingAdListingResponseFromJSON(jsonValue));
  }

  /**
   * Every promotion of one listing: its Crossly campaigns and Boost, and each marketplace ad with status, campaign, rate and last sync.
   */
  async getListingAdListing(requestParameters: GetListingAdListingRequest, initOverrides?: RequestInit): Promise<GetListingAdListingResponse> {
    const response = await this.getListingAdListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One marketplace campaign with its listings enrolled, sales while promoted and estimated ad fees (30 days).
   */
  async getMarketplaceAdCampaignRaw(requestParameters: GetMarketplaceAdCampaignRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMarketplaceAdCampaignResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getMarketplaceAdCampaign.');
    }

    if (requestParameters.campaignId === null || requestParameters.campaignId === undefined) {
      throw new runtime.RequiredError('campaignId','Required parameter requestParameters.campaignId was null or undefined when calling getMarketplaceAdCampaign.');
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
      path: `/v1/marketplace-ads/{platform}/campaigns/{campaignId}`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"campaignId"}}`, encodeURIComponent(String(requestParameters.campaignId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMarketplaceAdCampaignResponseFromJSON(jsonValue));
  }

  /**
   * One marketplace campaign with its listings enrolled, sales while promoted and estimated ad fees (30 days).
   */
  async getMarketplaceAdCampaign(requestParameters: GetMarketplaceAdCampaignRequest, initOverrides?: RequestInit): Promise<GetMarketplaceAdCampaignResponse> {
    const response = await this.getMarketplaceAdCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One auto-enrol rule.
   */
  async getMarketplaceAdRuleRaw(requestParameters: GetMarketplaceAdRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketplaceAdRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getMarketplaceAdRule.');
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
      path: `/v1/marketplace-ads/rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketplaceAdRuleResponseFromJSON(jsonValue));
  }

  /**
   * One auto-enrol rule.
   */
  async getMarketplaceAdRule(requestParameters: GetMarketplaceAdRuleRequest, initOverrides?: RequestInit): Promise<MarketplaceAdRuleResponse> {
    const response = await this.getMarketplaceAdRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What pays for your ads: headroom across the billing rails (ad balance and/or CBX), unbilled click spend, settlement charges, daily spend, Boost fees and CBX ad-credit grants; funds is the full funds summary (same as /v1/sponsored-ads/funds). refresh=true re-reads the balance.
   */
  async getSponsoredAdBillingRaw(requestParameters: GetSponsoredAdBillingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSponsoredAdBillingResponse>> {
    const queryParameters: any = {};

    if (requestParameters.refresh !== undefined) {
      queryParameters['refresh'] = requestParameters.refresh;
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
      path: `/v1/sponsored-ads/billing`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSponsoredAdBillingResponseFromJSON(jsonValue));
  }

  /**
   * What pays for your ads: headroom across the billing rails (ad balance and/or CBX), unbilled click spend, settlement charges, daily spend, Boost fees and CBX ad-credit grants; funds is the full funds summary (same as /v1/sponsored-ads/funds). refresh=true re-reads the balance.
   */
  async getSponsoredAdBilling(requestParameters: GetSponsoredAdBillingRequest = {}, initOverrides?: RequestInit): Promise<GetSponsoredAdBillingResponse> {
    const response = await this.getSponsoredAdBillingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One month\'s ads statement: opening and closing ad balance, top-ups, click spend by campaign, how clicks were paid, credits, refunds and Boost fees.
   */
  async getSponsoredAdBillingStatementRaw(requestParameters: GetSponsoredAdBillingStatementRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSponsoredAdBillingStatementResponse>> {
    if (requestParameters.month === null || requestParameters.month === undefined) {
      throw new runtime.RequiredError('month','Required parameter requestParameters.month was null or undefined when calling getSponsoredAdBillingStatement.');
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
      path: `/v1/sponsored-ads/billing/statements/{month}`.replace(`{${"month"}}`, encodeURIComponent(String(requestParameters.month))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSponsoredAdBillingStatementResponseFromJSON(jsonValue));
  }

  /**
   * One month\'s ads statement: opening and closing ad balance, top-ups, click spend by campaign, how clicks were paid, credits, refunds and Boost fees.
   */
  async getSponsoredAdBillingStatement(requestParameters: GetSponsoredAdBillingStatementRequest, initOverrides?: RequestInit): Promise<GetSponsoredAdBillingStatementResponse> {
    const response = await this.getSponsoredAdBillingStatementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One month\'s ads statement as a PDF.
   */
  async getSponsoredAdBillingStatementPdfRaw(requestParameters: GetSponsoredAdBillingStatementPdfRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<Blob>> {
    if (requestParameters.month === null || requestParameters.month === undefined) {
      throw new runtime.RequiredError('month','Required parameter requestParameters.month was null or undefined when calling getSponsoredAdBillingStatementPdf.');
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
      path: `/v1/sponsored-ads/billing/statements/{month}/pdf`.replace(`{${"month"}}`, encodeURIComponent(String(requestParameters.month))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.BlobApiResponse(response);
  }

  /**
   * One month\'s ads statement as a PDF.
   */
  async getSponsoredAdBillingStatementPdf(requestParameters: GetSponsoredAdBillingStatementPdfRequest, initOverrides?: RequestInit): Promise<Blob> {
    const response = await this.getSponsoredAdBillingStatementPdfRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One ad balance top-up\'s receipt as a PDF (each top-up in the billing history carries its id and receipt number).
   */
  async getSponsoredAdBillingTopupReceiptRaw(requestParameters: GetSponsoredAdBillingTopupReceiptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<Blob>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getSponsoredAdBillingTopupReceipt.');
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
      path: `/v1/sponsored-ads/billing/topups/{id}/receipt`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.BlobApiResponse(response);
  }

  /**
   * One ad balance top-up\'s receipt as a PDF (each top-up in the billing history carries its id and receipt number).
   */
  async getSponsoredAdBillingTopupReceipt(requestParameters: GetSponsoredAdBillingTopupReceiptRequest, initOverrides?: RequestInit): Promise<Blob> {
    const response = await this.getSponsoredAdBillingTopupReceiptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One campaign: settings, its listings (bid, suggested bid, live, per-listing stats) and keywords. A catalog boost (targetType wholesale_catalog) has `catalogs`: per boosted catalog impressions, clicks, spend, attributed trade orders and revenue, CTR and ROAS.
   */
  async getSponsoredAdCampaignRaw(requestParameters: GetSponsoredAdCampaignRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SponsoredAdCampaignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getSponsoredAdCampaign.');
    }

    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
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
      path: `/v1/sponsored-ads/campaigns/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SponsoredAdCampaignResponseFromJSON(jsonValue));
  }

  /**
   * One campaign: settings, its listings (bid, suggested bid, live, per-listing stats) and keywords. A catalog boost (targetType wholesale_catalog) has `catalogs`: per boosted catalog impressions, clicks, spend, attributed trade orders and revenue, CTR and ROAS.
   */
  async getSponsoredAdCampaign(requestParameters: GetSponsoredAdCampaignRequest, initOverrides?: RequestInit): Promise<SponsoredAdCampaignResponse> {
    const response = await this.getSponsoredAdCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What can pay for clicks now: the billing rails in effect (ad balance and/or CBX), the ad balance and ad credit, CBX headroom, unbilled clicks, available cents, auto top-up, the saved payment method and the refundable balance. refresh=true re-reads CBX.
   */
  async getSponsoredAdFundRaw(requestParameters: GetSponsoredAdFundRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSponsoredAdFundResponse>> {
    const queryParameters: any = {};

    if (requestParameters.refresh !== undefined) {
      queryParameters['refresh'] = requestParameters.refresh;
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
      path: `/v1/sponsored-ads/funds`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSponsoredAdFundResponseFromJSON(jsonValue));
  }

  /**
   * What can pay for clicks now: the billing rails in effect (ad balance and/or CBX), the ad balance and ad credit, CBX headroom, unbilled clicks, available cents, auto top-up, the saved payment method and the refundable balance. refresh=true re-reads CBX.
   */
  async getSponsoredAdFund(requestParameters: GetSponsoredAdFundRequest = {}, initOverrides?: RequestInit): Promise<GetSponsoredAdFundResponse> {
    const response = await this.getSponsoredAdFundRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sponsored report for a range: totals (spend, impressions, clicks, CTR, average CPC, attributed orders and revenue, ROAS), a zero-filled daily series, per-campaign rows (targetType listings | wholesale_catalog) and `catalogs`, one row per boosted catalog. Listing orders are Crossly purchases of the advertised listing within 7 days of a click by the same buyer; catalog orders are trade orders with that seller within 7 days of a catalog click by the same buyer. Catalog impressions count once per viewer per day.
   */
  async getSponsoredAdReportRaw(requestParameters: GetSponsoredAdReportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSponsoredAdReportResponse>> {
    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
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
      path: `/v1/sponsored-ads/report`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSponsoredAdReportResponseFromJSON(jsonValue));
  }

  /**
   * Sponsored report for a range: totals (spend, impressions, clicks, CTR, average CPC, attributed orders and revenue, ROAS), a zero-filled daily series, per-campaign rows (targetType listings | wholesale_catalog) and `catalogs`, one row per boosted catalog. Listing orders are Crossly purchases of the advertised listing within 7 days of a click by the same buyer; catalog orders are trade orders with that seller within 7 days of a catalog click by the same buyer. Catalog impressions count once per viewer per day.
   */
  async getSponsoredAdReport(requestParameters: GetSponsoredAdReportRequest = {}, initOverrides?: RequestInit): Promise<GetSponsoredAdReportResponse> {
    const response = await this.getSponsoredAdReportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ads quick settings: adsPaused, accountDailyCapCents and spentTodayCents, defaultBidStrategy, autoTopup.
   */
  async getSponsoredAdSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<SponsoredAdResponse>> {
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
      path: `/v1/sponsored-ads/settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SponsoredAdResponseFromJSON(jsonValue));
  }

  /**
   * Ads quick settings: adsPaused, accountDailyCapCents and spentTodayCents, defaultBidStrategy, autoTopup.
   */
  async getSponsoredAdSetting(initOverrides?: RequestInit): Promise<SponsoredAdResponse> {
    const response = await this.getSponsoredAdSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your ad campaigns on one marketplace (cached up to 15 minutes; refresh=true asks the marketplace now).
   */
  async listListingAdCampaignsRaw(requestParameters: ListListingAdCampaignsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingAdCampaignsResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling listListingAdCampaigns.');
    }

    const queryParameters: any = {};

    if (requestParameters.refresh !== undefined) {
      queryParameters['refresh'] = requestParameters.refresh;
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
      path: `/v1/listing-ads/{platform}/campaigns`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingAdCampaignsResponseFromJSON(jsonValue));
  }

  /**
   * Your ad campaigns on one marketplace (cached up to 15 minutes; refresh=true asks the marketplace now).
   */
  async listListingAdCampaigns(requestParameters: ListListingAdCampaignsRequest, initOverrides?: RequestInit): Promise<ListListingAdCampaignsResponse> {
    const response = await this.listListingAdCampaignsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The ads registry: each marketplace that sells promotion, its programs (kind, scope, campaign and listing fields), which verbs are wired / need a capture / are unsupported, and whether you are connected there.
   */
  async listListingAdPlatformsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingAdPlatformsResponse>> {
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
      path: `/v1/listing-ads/platforms`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingAdPlatformsResponseFromJSON(jsonValue));
  }

  /**
   * The ads registry: each marketplace that sells promotion, its programs (kind, scope, campaign and listing fields), which verbs are wired / need a capture / are unsupported, and whether you are connected there.
   */
  async listListingAdPlatforms(initOverrides?: RequestInit): Promise<ListListingAdPlatformsResponse> {
    const response = await this.listListingAdPlatformsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your live listings on that marketplace that are not in this campaign (otherCampaignId when they sit in another).
   */
  async listMarketplaceAdCampaignCandidatesRaw(requestParameters: ListMarketplaceAdCampaignCandidatesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketplaceAdCampaignCandidatesResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling listMarketplaceAdCampaignCandidates.');
    }

    if (requestParameters.campaignId === null || requestParameters.campaignId === undefined) {
      throw new runtime.RequiredError('campaignId','Required parameter requestParameters.campaignId was null or undefined when calling listMarketplaceAdCampaignCandidates.');
    }

    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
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
      path: `/v1/marketplace-ads/{platform}/campaigns/{campaignId}/candidates`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"campaignId"}}`, encodeURIComponent(String(requestParameters.campaignId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketplaceAdCampaignCandidatesResponseFromJSON(jsonValue));
  }

  /**
   * Your live listings on that marketplace that are not in this campaign (otherCampaignId when they sit in another).
   */
  async listMarketplaceAdCampaignCandidates(requestParameters: ListMarketplaceAdCampaignCandidatesRequest, initOverrides?: RequestInit): Promise<ListMarketplaceAdCampaignCandidatesResponse> {
    const response = await this.listMarketplaceAdCampaignCandidatesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A marketplace campaign\'s enrolled listings: price, ad status, rate, the rule that enrolled it. Filters q, status; paged.
   */
  async listMarketplaceAdCampaignListingsRaw(requestParameters: ListMarketplaceAdCampaignListingsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketplaceAdCampaignListingsResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling listMarketplaceAdCampaignListings.');
    }

    if (requestParameters.campaignId === null || requestParameters.campaignId === undefined) {
      throw new runtime.RequiredError('campaignId','Required parameter requestParameters.campaignId was null or undefined when calling listMarketplaceAdCampaignListings.');
    }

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
      path: `/v1/marketplace-ads/{platform}/campaigns/{campaignId}/listings`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"campaignId"}}`, encodeURIComponent(String(requestParameters.campaignId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketplaceAdCampaignListingsResponseFromJSON(jsonValue));
  }

  /**
   * A marketplace campaign\'s enrolled listings: price, ad status, rate, the rule that enrolled it. Filters q, status; paged.
   */
  async listMarketplaceAdCampaignListings(requestParameters: ListMarketplaceAdCampaignListingsRequest, initOverrides?: RequestInit): Promise<ListMarketplaceAdCampaignListingsResponse> {
    const response = await this.listMarketplaceAdCampaignListingsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store\'s auto-enrol rules for marketplace campaigns, with each one\'s last run.
   */
  async listMarketplaceAdRulesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketplaceAdRulesResponse>> {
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
      path: `/v1/marketplace-ads/rules`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketplaceAdRulesResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s auto-enrol rules for marketplace campaigns, with each one\'s last run.
   */
  async listMarketplaceAdRules(initOverrides?: RequestInit): Promise<ListMarketplaceAdRulesResponse> {
    const response = await this.listMarketplaceAdRulesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every marketplace ad campaign in one list: platform, name, program, status, ad rate or budget, listings enrolled, sales while promoted and estimated ad fees over `days`. A marketplace Crossly cannot manage yet is one row with its state (not_connected, needs_capture, not_supported, error). Filters q, platform, status; sort platform | name | sales | listings; paged.
   */
  async listMarketplaceAdsRaw(requestParameters: ListMarketplaceAdsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketplaceAdsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    if (requestParameters.days !== undefined) {
      queryParameters['days'] = requestParameters.days;
    }

    if (requestParameters.refresh !== undefined) {
      queryParameters['refresh'] = requestParameters.refresh;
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
      path: `/v1/marketplace-ads`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketplaceAdsResponseFromJSON(jsonValue));
  }

  /**
   * Every marketplace ad campaign in one list: platform, name, program, status, ad rate or budget, listings enrolled, sales while promoted and estimated ad fees over `days`. A marketplace Crossly cannot manage yet is one row with its state (not_connected, needs_capture, not_supported, error). Filters q, platform, status; sort platform | name | sales | listings; paged.
   */
  async listMarketplaceAds(requestParameters: ListMarketplaceAdsRequest = {}, initOverrides?: RequestInit): Promise<ListMarketplaceAdsResponse> {
    const response = await this.listMarketplaceAdsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Billing history newest first: top-ups (status, receipt number), click charges (how each was paid: ad balance, credit, CBX, written off), credits, refunds and Boost fees. kind filters; before (ISO time) pages; limit ≤ 100.
   */
  async listSponsoredAdBillingHistoryRaw(requestParameters: ListSponsoredAdBillingHistoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSponsoredAdBillingHistoryResponse>> {
    const queryParameters: any = {};

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
    }

    if (requestParameters.before !== undefined) {
      queryParameters['before'] = requestParameters.before;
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
      path: `/v1/sponsored-ads/billing/history`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSponsoredAdBillingHistoryResponseFromJSON(jsonValue));
  }

  /**
   * Billing history newest first: top-ups (status, receipt number), click charges (how each was paid: ad balance, credit, CBX, written off), credits, refunds and Boost fees. kind filters; before (ISO time) pages; limit ≤ 100.
   */
  async listSponsoredAdBillingHistory(requestParameters: ListSponsoredAdBillingHistoryRequest = {}, initOverrides?: RequestInit): Promise<ListSponsoredAdBillingHistoryResponse> {
    const response = await this.listSponsoredAdBillingHistoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Months (YYYY-MM) with any ad billing activity, newest first.
   */
  async listSponsoredAdBillingStatementsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSponsoredAdBillingStatementsResponse>> {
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
      path: `/v1/sponsored-ads/billing/statements`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSponsoredAdBillingStatementsResponseFromJSON(jsonValue));
  }

  /**
   * Months (YYYY-MM) with any ad billing activity, newest first.
   */
  async listSponsoredAdBillingStatements(initOverrides?: RequestInit): Promise<ListSponsoredAdBillingStatementsResponse> {
    const response = await this.listSponsoredAdBillingStatementsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Boosted (pay-on-sale) listings: the rate, sales and fees taken so far. A boost lifts organic ranking by up to 10% and costs its rate only when the listing sells on Crossly.
   */
  async listSponsoredAdBoostsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSponsoredAdBoostsResponse>> {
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
      path: `/v1/sponsored-ads/boosts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSponsoredAdBoostsResponseFromJSON(jsonValue));
  }

  /**
   * Boosted (pay-on-sale) listings: the rate, sales and fees taken so far. A boost lifts organic ranking by up to 10% and costs its rate only when the listing sells on Crossly.
   */
  async listSponsoredAdBoosts(initOverrides?: RequestInit): Promise<ListSponsoredAdBoostsResponse> {
    const response = await this.listSponsoredAdBoostsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your Sponsored Listings campaigns with status, pacing (spent today, daily cap reached), budgets, bids, placements and stats for the range (from/to, YYYY-MM-DD; default last 30 days).
   */
  async listSponsoredAdCampaignsRaw(requestParameters: ListSponsoredAdCampaignsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSponsoredAdCampaignsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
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
      path: `/v1/sponsored-ads/campaigns`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSponsoredAdCampaignsResponseFromJSON(jsonValue));
  }

  /**
   * Your Sponsored Listings campaigns with status, pacing (spent today, daily cap reached), budgets, bids, placements and stats for the range (from/to, YYYY-MM-DD; default last 30 days).
   */
  async listSponsoredAdCampaigns(requestParameters: ListSponsoredAdCampaignsRequest = {}, initOverrides?: RequestInit): Promise<ListSponsoredAdCampaignsResponse> {
    const response = await this.listSponsoredAdCampaignsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Per-listing ad performance across campaigns for a range, plus suggestions: live listings with views but few sales that are not sponsored yet, with a suggested bid.
   */
  async listSponsoredAdListingsRaw(requestParameters: ListSponsoredAdListingsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSponsoredAdListingsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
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
      path: `/v1/sponsored-ads/listings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSponsoredAdListingsResponseFromJSON(jsonValue));
  }

  /**
   * Per-listing ad performance across campaigns for a range, plus suggestions: live listings with views but few sales that are not sponsored yet, with a suggested bid.
   */
  async listSponsoredAdListings(requestParameters: ListSponsoredAdListingsRequest = {}, initOverrides?: RequestInit): Promise<ListSponsoredAdListingsResponse> {
    const response = await this.listSponsoredAdListingsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The toggle. Nothing else in the system sets `enabled` — no onboarding default, no bulk enable, no admin override. `maxOffsiteShareBps` caps how much of your budget may leave the platform, so opting in does not mean discovering the whole thing went to Google. `minReturnBps` sets the floor below which offsite spend auto-pauses: 20000 means we must return $2 of attributed revenue per $1 spent over the window. Toggling either way clears any existing auto-pause, so turning it back on later does not inherit a pause from months ago. When one of your ads brings a buyer who purchases somebody ELSE\'s item, that is reported to you as spillover so you can judge whether offsite traffic is reaching buyers who want YOUR item, and switch it off if not. It is not credited back — you bought clicks, which is how every ad market works.
   * Turn offsite ads on or off. Yours alone to set.
   */
  async updateAdOffsiteRaw(requestParameters: UpdateAdOffsiteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateAdOffsiteResponse>> {
    if (requestParameters.updateAdOffsiteRequest === null || requestParameters.updateAdOffsiteRequest === undefined) {
      throw new runtime.RequiredError('updateAdOffsiteRequest','Required parameter requestParameters.updateAdOffsiteRequest was null or undefined when calling updateAdOffsite.');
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
      path: `/v1/ads/offsite`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateAdOffsiteRequestToJSON(requestParameters.updateAdOffsiteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateAdOffsiteResponseFromJSON(jsonValue));
  }

  /**
   * The toggle. Nothing else in the system sets `enabled` — no onboarding default, no bulk enable, no admin override. `maxOffsiteShareBps` caps how much of your budget may leave the platform, so opting in does not mean discovering the whole thing went to Google. `minReturnBps` sets the floor below which offsite spend auto-pauses: 20000 means we must return $2 of attributed revenue per $1 spent over the window. Toggling either way clears any existing auto-pause, so turning it back on later does not inherit a pause from months ago. When one of your ads brings a buyer who purchases somebody ELSE\'s item, that is reported to you as spillover so you can judge whether offsite traffic is reaching buyers who want YOUR item, and switch it off if not. It is not credited back — you bought clicks, which is how every ad market works.
   * Turn offsite ads on or off. Yours alone to set.
   */
  async updateAdOffsite(requestParameters: UpdateAdOffsiteOperationRequest, initOverrides?: RequestInit): Promise<UpdateAdOffsiteResponse> {
    const response = await this.updateAdOffsiteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a marketplace campaign: name, dailyBudgetCents, endsAt (null clears), status paused | running | ended.
   */
  async updateListingAdCampaignRaw(requestParameters: UpdateListingAdCampaignOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingAdCampaignResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling updateListingAdCampaign.');
    }

    if (requestParameters.campaignId === null || requestParameters.campaignId === undefined) {
      throw new runtime.RequiredError('campaignId','Required parameter requestParameters.campaignId was null or undefined when calling updateListingAdCampaign.');
    }

    if (requestParameters.updateListingAdCampaignRequest === null || requestParameters.updateListingAdCampaignRequest === undefined) {
      throw new runtime.RequiredError('updateListingAdCampaignRequest','Required parameter requestParameters.updateListingAdCampaignRequest was null or undefined when calling updateListingAdCampaign.');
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
      path: `/v1/listing-ads/{platform}/campaigns/{campaignId}`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"campaignId"}}`, encodeURIComponent(String(requestParameters.campaignId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateListingAdCampaignRequestToJSON(requestParameters.updateListingAdCampaignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingAdCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Change a marketplace campaign: name, dailyBudgetCents, endsAt (null clears), status paused | running | ended.
   */
  async updateListingAdCampaign(requestParameters: UpdateListingAdCampaignOperationRequest, initOverrides?: RequestInit): Promise<CreateListingAdCampaignResponse> {
    const response = await this.updateListingAdCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change one promoted listing\'s ad rate (percent of the sale) in the campaign it is in.
   */
  async updateListingAdListingRateRaw(requestParameters: UpdateListingAdListingRateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateListingAdListingRateResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling updateListingAdListingRate.');
    }

    if (requestParameters.platformListingId === null || requestParameters.platformListingId === undefined) {
      throw new runtime.RequiredError('platformListingId','Required parameter requestParameters.platformListingId was null or undefined when calling updateListingAdListingRate.');
    }

    if (requestParameters.updateListingAdListingRateRequest === null || requestParameters.updateListingAdListingRateRequest === undefined) {
      throw new runtime.RequiredError('updateListingAdListingRateRequest','Required parameter requestParameters.updateListingAdListingRateRequest was null or undefined when calling updateListingAdListingRate.');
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
      path: `/v1/listing-ads/{platform}/listings/{platformListingId}/rate`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"platformListingId"}}`, encodeURIComponent(String(requestParameters.platformListingId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateListingAdListingRateRequestToJSON(requestParameters.updateListingAdListingRateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateListingAdListingRateResponseFromJSON(jsonValue));
  }

  /**
   * Change one promoted listing\'s ad rate (percent of the sale) in the campaign it is in.
   */
  async updateListingAdListingRate(requestParameters: UpdateListingAdListingRateOperationRequest, initOverrides?: RequestInit): Promise<UpdateListingAdListingRateResponse> {
    const response = await this.updateListingAdListingRateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change an auto-enrol rule: name, campaignId, filters, ratePct, maxRateByMargin, enabled.
   */
  async updateMarketplaceAdRuleRaw(requestParameters: UpdateMarketplaceAdRuleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketplaceAdRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateMarketplaceAdRule.');
    }

    if (requestParameters.updateMarketplaceAdRuleRequest === null || requestParameters.updateMarketplaceAdRuleRequest === undefined) {
      throw new runtime.RequiredError('updateMarketplaceAdRuleRequest','Required parameter requestParameters.updateMarketplaceAdRuleRequest was null or undefined when calling updateMarketplaceAdRule.');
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
      path: `/v1/marketplace-ads/rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateMarketplaceAdRuleRequestToJSON(requestParameters.updateMarketplaceAdRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketplaceAdRuleResponseFromJSON(jsonValue));
  }

  /**
   * Change an auto-enrol rule: name, campaignId, filters, ratePct, maxRateByMargin, enabled.
   */
  async updateMarketplaceAdRule(requestParameters: UpdateMarketplaceAdRuleOperationRequest, initOverrides?: RequestInit): Promise<MarketplaceAdRuleResponse> {
    const response = await this.updateMarketplaceAdRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Auto top-up: enabled, thresholdCents (top up when the ad balance drops below it), amountCents (how much). Needs a saved payment method (the first top-up saves it).
   */
  async updateSponsoredAdBillingAutoTopupRaw(requestParameters: UpdateSponsoredAdBillingAutoTopupOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SponsoredAdResponse>> {
    if (requestParameters.updateSponsoredAdBillingAutoTopupRequest === null || requestParameters.updateSponsoredAdBillingAutoTopupRequest === undefined) {
      throw new runtime.RequiredError('updateSponsoredAdBillingAutoTopupRequest','Required parameter requestParameters.updateSponsoredAdBillingAutoTopupRequest was null or undefined when calling updateSponsoredAdBillingAutoTopup.');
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
      path: `/v1/sponsored-ads/billing/auto-topup`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSponsoredAdBillingAutoTopupRequestToJSON(requestParameters.updateSponsoredAdBillingAutoTopupRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SponsoredAdResponseFromJSON(jsonValue));
  }

  /**
   * Auto top-up: enabled, thresholdCents (top up when the ad balance drops below it), amountCents (how much). Needs a saved payment method (the first top-up saves it).
   */
  async updateSponsoredAdBillingAutoTopup(requestParameters: UpdateSponsoredAdBillingAutoTopupOperationRequest, initOverrides?: RequestInit): Promise<SponsoredAdResponse> {
    const response = await this.updateSponsoredAdBillingAutoTopupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Boost listings in bulk (platformListingIds, upliftBps 100–2000 = 1–20%), or change their rate. Your own live Crossly listings only.
   */
  async updateSponsoredAdBoostRaw(requestParameters: UpdateSponsoredAdBoostOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateSponsoredAdBoostResponse>> {
    if (requestParameters.updateSponsoredAdBoostRequest === null || requestParameters.updateSponsoredAdBoostRequest === undefined) {
      throw new runtime.RequiredError('updateSponsoredAdBoostRequest','Required parameter requestParameters.updateSponsoredAdBoostRequest was null or undefined when calling updateSponsoredAdBoost.');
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
      path: `/v1/sponsored-ads/boosts`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSponsoredAdBoostRequestToJSON(requestParameters.updateSponsoredAdBoostRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateSponsoredAdBoostResponseFromJSON(jsonValue));
  }

  /**
   * Boost listings in bulk (platformListingIds, upliftBps 100–2000 = 1–20%), or change their rate. Your own live Crossly listings only.
   */
  async updateSponsoredAdBoost(requestParameters: UpdateSponsoredAdBoostOperationRequest, initOverrides?: RequestInit): Promise<UpdateSponsoredAdBoostResponse> {
    const response = await this.updateSponsoredAdBoostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a campaign. Any of the create fields; listings and keywords, when given, replace the current set. Raising the total budget resumes a campaign stopped by it.
   */
  async updateSponsoredAdCampaignRaw(requestParameters: UpdateSponsoredAdCampaignOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SponsoredAdCampaignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateSponsoredAdCampaign.');
    }

    if (requestParameters.updateSponsoredAdCampaignRequest === null || requestParameters.updateSponsoredAdCampaignRequest === undefined) {
      throw new runtime.RequiredError('updateSponsoredAdCampaignRequest','Required parameter requestParameters.updateSponsoredAdCampaignRequest was null or undefined when calling updateSponsoredAdCampaign.');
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
      path: `/v1/sponsored-ads/campaigns/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSponsoredAdCampaignRequestToJSON(requestParameters.updateSponsoredAdCampaignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SponsoredAdCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Edit a campaign. Any of the create fields; listings and keywords, when given, replace the current set. Raising the total budget resumes a campaign stopped by it.
   */
  async updateSponsoredAdCampaign(requestParameters: UpdateSponsoredAdCampaignOperationRequest, initOverrides?: RequestInit): Promise<SponsoredAdCampaignResponse> {
    const response = await this.updateSponsoredAdCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change ads quick settings: adsPaused (pause / resume every ad), accountDailyCapCents (null = no cap), defaultBidStrategy (auto | manual) for new campaigns, autoTopup {enabled, thresholdCents?, amountCents?}, railPreference (cash_first | cbx_first, both rails live only).
   */
  async updateSponsoredAdSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<SponsoredAdResponse>> {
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
      path: `/v1/sponsored-ads/settings`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SponsoredAdResponseFromJSON(jsonValue));
  }

  /**
   * Change ads quick settings: adsPaused (pause / resume every ad), accountDailyCapCents (null = no cap), defaultBidStrategy (auto | manual) for new campaigns, autoTopup {enabled, thresholdCents?, amountCents?}, railPreference (cash_first | cbx_first, both rails live only).
   */
  async updateSponsoredAdSetting(initOverrides?: RequestInit): Promise<SponsoredAdResponse> {
    const response = await this.updateSponsoredAdSettingRaw(initOverrides);
    return await response.value();
  }

}

export enum GetAdOffsiteEligibilityNetworkEnum {
  Google = 'google',
  Tiktok = 'tiktok',
  Reddit = 'reddit',
  Meta = 'meta',
  Pinterest = 'pinterest'
}
export enum ListListingAdCampaignsRefreshEnum {
  _0 = '0',
  _1 = '1',
  True = 'true',
  False = 'false'
}
export enum ListMarketplaceAdCampaignListingsStatusEnum {
  Live = 'live',
  Paused = 'paused',
  Pending = 'pending',
  Failed = 'failed',
  Rejected = 'rejected'
}
export enum ListMarketplaceAdsStatusEnum {
  Paused = 'paused',
  Running = 'running',
  Other = 'other',
  Ended = 'ended'
}
export enum ListMarketplaceAdsSortEnum {
  Name = 'name',
  Sales = 'sales',
  Listings = 'listings',
  Platform = 'platform'
}
export enum ListMarketplaceAdsRefreshEnum {
  _0 = '0',
  _1 = '1',
  True = 'true',
  False = 'false'
}
export enum ListSponsoredAdBillingHistoryKindEnum {
  Refund = 'refund',
  Topup = 'topup',
  Credit = 'credit',
  Charge = 'charge',
  BoostFee = 'boost_fee'
}
