import * as runtime from '../runtime.ts';
import {
  BodyRequest,
  BodyRequestFromJSON,
  BodyRequestToJSON,
  CreateSaleBulkDeleteRequest,
  CreateSaleBulkDeleteRequestFromJSON,
  CreateSaleBulkDeleteRequestToJSON,
  CreateStorefrontConsignmentConsignorAgreementRequest,
  CreateStorefrontConsignmentConsignorAgreementRequestFromJSON,
  CreateStorefrontConsignmentConsignorAgreementRequestToJSON,
  CreateStorefrontConsignmentConsignorAgreementResponse,
  CreateStorefrontConsignmentConsignorAgreementResponseFromJSON,
  CreateStorefrontConsignmentConsignorAgreementResponseToJSON,
  CreateStorefrontConsignmentConsignorPayoutRequest,
  CreateStorefrontConsignmentConsignorPayoutRequestFromJSON,
  CreateStorefrontConsignmentConsignorPayoutRequestToJSON,
  CreateStorefrontConsignmentConsignorPayoutResponse,
  CreateStorefrontConsignmentConsignorPayoutResponseFromJSON,
  CreateStorefrontConsignmentConsignorPayoutResponseToJSON,
  CreateStorefrontConsignmentConsignorRequest,
  CreateStorefrontConsignmentConsignorRequestFromJSON,
  CreateStorefrontConsignmentConsignorRequestToJSON,
  CreateStorefrontConsignmentConsignorResponse,
  CreateStorefrontConsignmentConsignorResponseFromJSON,
  CreateStorefrontConsignmentConsignorResponseToJSON,
  CreateStorefrontConsignmentIntakeAcceptRequest,
  CreateStorefrontConsignmentIntakeAcceptRequestFromJSON,
  CreateStorefrontConsignmentIntakeAcceptRequestToJSON,
  CreateStorefrontConsignmentIntakeAcceptResponse,
  CreateStorefrontConsignmentIntakeAcceptResponseFromJSON,
  CreateStorefrontConsignmentIntakeAcceptResponseToJSON,
  CreateStorefrontConsignmentIntakeDeclineRequest,
  CreateStorefrontConsignmentIntakeDeclineRequestFromJSON,
  CreateStorefrontConsignmentIntakeDeclineRequestToJSON,
  CreateStorefrontConsignmentIntakeDeclineResponse,
  CreateStorefrontConsignmentIntakeDeclineResponseFromJSON,
  CreateStorefrontConsignmentIntakeDeclineResponseToJSON,
  CreateStorefrontConsignmentItemResolveRequest,
  CreateStorefrontConsignmentItemResolveRequestFromJSON,
  CreateStorefrontConsignmentItemResolveRequestToJSON,
  CreateStorefrontConsignmentItemResolveResponse,
  CreateStorefrontConsignmentItemResolveResponseFromJSON,
  CreateStorefrontConsignmentItemResolveResponseToJSON,
  CreateStorefrontHighlightItemRequest,
  CreateStorefrontHighlightItemRequestFromJSON,
  CreateStorefrontHighlightItemRequestToJSON,
  CreateStorefrontHighlightRequest,
  CreateStorefrontHighlightRequestFromJSON,
  CreateStorefrontHighlightRequestToJSON,
  CreateStorefrontHighlightResponse,
  CreateStorefrontHighlightResponseFromJSON,
  CreateStorefrontHighlightResponseToJSON,
  CreateStorefrontProfileSuggestShelveResponse,
  CreateStorefrontProfileSuggestShelveResponseFromJSON,
  CreateStorefrontProfileSuggestShelveResponseToJSON,
  CreateStorefrontReviewImportRequest,
  CreateStorefrontReviewImportRequestFromJSON,
  CreateStorefrontReviewImportRequestToJSON,
  CreateStorefrontReviewImportResponse,
  CreateStorefrontReviewImportResponseFromJSON,
  CreateStorefrontReviewImportResponseToJSON,
  CreateStorefrontReviewSuggestReplyRequest,
  CreateStorefrontReviewSuggestReplyRequestFromJSON,
  CreateStorefrontReviewSuggestReplyRequestToJSON,
  CreateStorefrontReviewSuggestReplyResponse,
  CreateStorefrontReviewSuggestReplyResponseFromJSON,
  CreateStorefrontReviewSuggestReplyResponseToJSON,
  CreateStorefrontSectionRequest,
  CreateStorefrontSectionRequestFromJSON,
  CreateStorefrontSectionRequestToJSON,
  CreateStorefrontSitePostRequest,
  CreateStorefrontSitePostRequestFromJSON,
  CreateStorefrontSitePostRequestToJSON,
  CreateStorefrontSitePreviewResponse,
  CreateStorefrontSitePreviewResponseFromJSON,
  CreateStorefrontSitePreviewResponseToJSON,
  CreateStorefrontSiteResolveResponse,
  CreateStorefrontSiteResolveResponseFromJSON,
  CreateStorefrontSiteResolveResponseToJSON,
  CreateStorefrontSiteSuggestResponse,
  CreateStorefrontSiteSuggestResponseFromJSON,
  CreateStorefrontSiteSuggestResponseToJSON,
  CreateStorefrontTradeSitePublishRequest,
  CreateStorefrontTradeSitePublishRequestFromJSON,
  CreateStorefrontTradeSitePublishRequestToJSON,
  CreateStorefrontTradeSiteResolveRequest,
  CreateStorefrontTradeSiteResolveRequestFromJSON,
  CreateStorefrontTradeSiteResolveRequestToJSON,
  CreateStorefrontTradeSiteStarterRequest,
  CreateStorefrontTradeSiteStarterRequestFromJSON,
  CreateStorefrontTradeSiteStarterRequestToJSON,
  DeleteLiveClipResponse,
  DeleteLiveClipResponseFromJSON,
  DeleteLiveClipResponseToJSON,
  DeleteStoryResponse,
  DeleteStoryResponseFromJSON,
  DeleteStoryResponseToJSON,
  EnabledRequest,
  EnabledRequestFromJSON,
  EnabledRequestToJSON,
  GetStorefrontConsignmentConsignorResponse,
  GetStorefrontConsignmentConsignorResponseFromJSON,
  GetStorefrontConsignmentConsignorResponseToJSON,
  GetStorefrontConsignmentConsignorStatementResponse,
  GetStorefrontConsignmentConsignorStatementResponseFromJSON,
  GetStorefrontConsignmentConsignorStatementResponseToJSON,
  GetStorefrontConsignmentNeedsYouResponse,
  GetStorefrontConsignmentNeedsYouResponseFromJSON,
  GetStorefrontConsignmentNeedsYouResponseToJSON,
  GetStorefrontConsignmentSettingResponse,
  GetStorefrontConsignmentSettingResponseFromJSON,
  GetStorefrontConsignmentSettingResponseToJSON,
  GetStorefrontMerchResponse,
  GetStorefrontMerchResponseFromJSON,
  GetStorefrontMerchResponseToJSON,
  GetStorefrontProfileResponse,
  GetStorefrontProfileResponseFromJSON,
  GetStorefrontProfileResponseToJSON,
  GetStorefrontResponse,
  GetStorefrontResponseFromJSON,
  GetStorefrontResponseToJSON,
  GetStorefrontReviewSummaryResponse,
  GetStorefrontReviewSummaryResponseFromJSON,
  GetStorefrontReviewSummaryResponseToJSON,
  GetStorefrontShippingResponse,
  GetStorefrontShippingResponseFromJSON,
  GetStorefrontShippingResponseToJSON,
  ListStorefrontConsignmentConsignorsResponse,
  ListStorefrontConsignmentConsignorsResponseFromJSON,
  ListStorefrontConsignmentConsignorsResponseToJSON,
  ListStorefrontConsignmentIntakesResponse,
  ListStorefrontConsignmentIntakesResponseFromJSON,
  ListStorefrontConsignmentIntakesResponseToJSON,
  ListStorefrontHighlightsResponse,
  ListStorefrontHighlightsResponseFromJSON,
  ListStorefrontHighlightsResponseToJSON,
  ListStorefrontReviewsResponse,
  ListStorefrontReviewsResponseFromJSON,
  ListStorefrontReviewsResponseToJSON,
  ListStorefrontSitePostsResponse,
  ListStorefrontSitePostsResponseFromJSON,
  ListStorefrontSitePostsResponseToJSON,
  ListStorefrontSiteVersionsResponse,
  ListStorefrontSiteVersionsResponseFromJSON,
  ListStorefrontSiteVersionsResponseToJSON,
  ListStorefrontStoryArchiveResponse,
  ListStorefrontStoryArchiveResponseFromJSON,
  ListStorefrontStoryArchiveResponseToJSON,
  ListVaultMarketSupplyDeclaredValuesItem,
  ListVaultMarketSupplyDeclaredValuesItemFromJSON,
  ListVaultMarketSupplyDeclaredValuesItemToJSON,
  StorefrontHighlightResponse,
  StorefrontHighlightResponseFromJSON,
  StorefrontHighlightResponseToJSON,
  StorefrontResponse2,
  StorefrontResponse2FromJSON,
  StorefrontResponse2ToJSON,
  StorefrontResponse3,
  StorefrontResponse3FromJSON,
  StorefrontResponse3ToJSON,
  StorefrontResponse4,
  StorefrontResponse4FromJSON,
  StorefrontResponse4ToJSON,
  StorefrontSectionResponse,
  StorefrontSectionResponseFromJSON,
  StorefrontSectionResponseToJSON,
  StorefrontSitePostResponse,
  StorefrontSitePostResponseFromJSON,
  StorefrontSitePostResponseToJSON,
  UpdateStorefrontConsignmentConsignorRequest,
  UpdateStorefrontConsignmentConsignorRequestFromJSON,
  UpdateStorefrontConsignmentConsignorRequestToJSON,
  UpdateStorefrontConsignmentSettingRequest,
  UpdateStorefrontConsignmentSettingRequestFromJSON,
  UpdateStorefrontConsignmentSettingRequestToJSON,
  UpdateStorefrontHighlightRequest,
  UpdateStorefrontHighlightRequestFromJSON,
  UpdateStorefrontHighlightRequestToJSON,
  UpdateStorefrontProfileResponse,
  UpdateStorefrontProfileResponseFromJSON,
  UpdateStorefrontProfileResponseToJSON,
  UpdateStorefrontRequest,
  UpdateStorefrontRequestFromJSON,
  UpdateStorefrontRequestToJSON,
  UpdateStorefrontReviewRequest,
  UpdateStorefrontReviewRequestFromJSON,
  UpdateStorefrontReviewRequestToJSON,
  UpdateStorefrontReviewResponse,
  UpdateStorefrontReviewResponseFromJSON,
  UpdateStorefrontReviewResponseToJSON,
  UpdateStorefrontSectionRequest,
  UpdateStorefrontSectionRequestFromJSON,
  UpdateStorefrontSectionRequestToJSON,
  UpdateStorefrontShippingRequest,
  UpdateStorefrontShippingRequestFromJSON,
  UpdateStorefrontShippingRequestToJSON,
  UpdateStorefrontTradeSiteDraftRequest,
  UpdateStorefrontTradeSiteDraftRequestFromJSON,
  UpdateStorefrontTradeSiteDraftRequestToJSON,
  UpdateStorefrontTradeSiteGatingRequest,
  UpdateStorefrontTradeSiteGatingRequestFromJSON,
  UpdateStorefrontTradeSiteGatingRequestToJSON,
} from '../models/index.ts';

export interface CreateStorefrontConsignmentConsignorOperationRequest {
  createStorefrontConsignmentConsignorRequest?: CreateStorefrontConsignmentConsignorRequest;
}

export interface CreateStorefrontConsignmentConsignorAgreementOperationRequest {
  id: string;
  createStorefrontConsignmentConsignorAgreementRequest?: CreateStorefrontConsignmentConsignorAgreementRequest;
}

export interface CreateStorefrontConsignmentConsignorItemRequest {
  id: string;
  listVaultMarketSupplyDeclaredValuesItem?: ListVaultMarketSupplyDeclaredValuesItem;
}

export interface CreateStorefrontConsignmentConsignorPayoutOperationRequest {
  id: string;
  createStorefrontConsignmentConsignorPayoutRequest?: CreateStorefrontConsignmentConsignorPayoutRequest;
}

export interface CreateStorefrontConsignmentIntakeAcceptOperationRequest {
  id: string;
  createStorefrontConsignmentIntakeAcceptRequest?: CreateStorefrontConsignmentIntakeAcceptRequest;
}

export interface CreateStorefrontConsignmentIntakeDeclineOperationRequest {
  id: string;
  createStorefrontConsignmentIntakeDeclineRequest?: CreateStorefrontConsignmentIntakeDeclineRequest;
}

export interface CreateStorefrontConsignmentItemResolveOperationRequest {
  id: string;
  createStorefrontConsignmentItemResolveRequest?: CreateStorefrontConsignmentItemResolveRequest;
}

export interface CreateStorefrontHighlightOperationRequest {
  createStorefrontHighlightRequest?: CreateStorefrontHighlightRequest;
}

export interface CreateStorefrontHighlightItemOperationRequest {
  id: string;
  createStorefrontHighlightItemRequest?: CreateStorefrontHighlightItemRequest;
}

export interface CreateStorefrontReviewImportOperationRequest {
  createStorefrontReviewImportRequest?: CreateStorefrontReviewImportRequest;
}

export interface CreateStorefrontReviewReplyRequest {
  id: string;
  bodyRequest?: BodyRequest;
}

export interface CreateStorefrontReviewSuggestReplyOperationRequest {
  id: string;
  createStorefrontReviewSuggestReplyRequest?: CreateStorefrontReviewSuggestReplyRequest;
}

export interface CreateStorefrontSectionOperationRequest {
  createStorefrontSectionRequest?: CreateStorefrontSectionRequest;
}

export interface CreateStorefrontSitePostOperationRequest {
  createStorefrontSitePostRequest?: CreateStorefrontSitePostRequest;
}

export interface CreateStorefrontSitePostPublishRequest {
  id: string;
}

export interface CreateStorefrontSitePostUnpublishRequest {
  id: string;
}

export interface CreateStorefrontSiteVersionRestoreRequest {
  id: string;
}

export interface CreateStorefrontTradeSitePublishOperationRequest {
  createStorefrontTradeSitePublishRequest?: CreateStorefrontTradeSitePublishRequest;
}

export interface CreateStorefrontTradeSiteResolveOperationRequest {
  createStorefrontTradeSiteResolveRequest?: CreateStorefrontTradeSiteResolveRequest;
}

export interface CreateStorefrontTradeSiteStarterOperationRequest {
  createStorefrontTradeSiteStarterRequest?: CreateStorefrontTradeSiteStarterRequest;
}

export interface DeleteStorefrontHighlightRequest {
  id: string;
}

export interface DeleteStorefrontHighlightItemRequest {
  id: string;
  itemId: string;
}

export interface DeleteStorefrontSectionRequest {
  id: string;
}

export interface DeleteStorefrontSitePostRequest {
  id: string;
}

export interface GetStorefrontConsignmentConsignorRequest {
  id: string;
}

export interface GetStorefrontConsignmentConsignorStatementRequest {
  id: string;
  month: string;
}

export interface GetStorefrontConsignmentNeedsYouRequest {
  limit?: number;
}

export interface GetStorefrontSitePostRequest {
  id: string;
}

export interface ListStorefrontConsignmentConsignorsRequest {
  q?: string;
  status?: ListStorefrontConsignmentConsignorsStatusEnum;
  owed?: ListStorefrontConsignmentConsignorsOwedEnum;
  page?: number;
  pageSize?: number;
}

export interface ListStorefrontConsignmentIntakesRequest {
  status?: ListStorefrontConsignmentIntakesStatusEnum;
  page?: number;
  pageSize?: number;
}

export interface ListStorefrontReviewsRequest {
  q?: string;
  source?: ListStorefrontReviewsSourceEnum;
  rating?: ListStorefrontReviewsRatingEnum;
  reply?: ListStorefrontReviewsReplyEnum;
  visibility?: ListStorefrontReviewsVisibilityEnum;
  sort?: ListStorefrontReviewsSortEnum;
  page?: number;
  pageSize?: number;
}

export interface ListStorefrontStoryArchiveRequest {
  before?: string;
  limit?: number;
}

export interface UpdateStorefrontOperationRequest {
  updateStorefrontRequest?: UpdateStorefrontRequest;
}

export interface UpdateStorefrontConsignmentConsignorOperationRequest {
  id: string;
  updateStorefrontConsignmentConsignorRequest?: UpdateStorefrontConsignmentConsignorRequest;
}

export interface UpdateStorefrontConsignmentSettingOperationRequest {
  updateStorefrontConsignmentSettingRequest?: UpdateStorefrontConsignmentSettingRequest;
}

export interface UpdateStorefrontHighlightOperationRequest {
  id: string;
  updateStorefrontHighlightRequest?: UpdateStorefrontHighlightRequest;
}

export interface UpdateStorefrontHighlightItemOrderRequest {
  id: string;
  createSaleBulkDeleteRequest?: CreateSaleBulkDeleteRequest;
}

export interface UpdateStorefrontHighlightOrderRequest {
  createSaleBulkDeleteRequest?: CreateSaleBulkDeleteRequest;
}

export interface UpdateStorefrontReviewOperationRequest {
  id: string;
  updateStorefrontReviewRequest?: UpdateStorefrontReviewRequest;
}

export interface UpdateStorefrontSectionOperationRequest {
  id: string;
  updateStorefrontSectionRequest?: UpdateStorefrontSectionRequest;
}

export interface UpdateStorefrontSectionReorderRequest {
  createSaleBulkDeleteRequest: CreateSaleBulkDeleteRequest;
}

export interface UpdateStorefrontShippingOperationRequest {
  updateStorefrontShippingRequest: UpdateStorefrontShippingRequest;
}

export interface UpdateStorefrontSitePostRequest {
  id: string;
  createStorefrontSitePostRequest?: CreateStorefrontSitePostRequest;
}

export interface UpdateStorefrontTradeSiteDraftOperationRequest {
  updateStorefrontTradeSiteDraftRequest?: UpdateStorefrontTradeSiteDraftRequest;
}

export interface UpdateStorefrontTradeSiteEnabledRequest {
  enabledRequest?: EnabledRequest;
}

export interface UpdateStorefrontTradeSiteGatingOperationRequest {
  updateStorefrontTradeSiteGatingRequest?: UpdateStorefrontTradeSiteGatingRequest;
}

export class StorefrontApi extends runtime.BaseAPI {

  /**
   * Add a consignor and their first agreement (the store’s default terms unless `agreement` is sent). A Stripe Connect payout method needs their `stripeAccountId`.
   */
  async createStorefrontConsignmentConsignorRaw(requestParameters: CreateStorefrontConsignmentConsignorOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontConsignmentConsignorResponse>> {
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
      path: `/v1/storefront/consignment/consignors`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontConsignmentConsignorRequestToJSON(requestParameters.createStorefrontConsignmentConsignorRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontConsignmentConsignorResponseFromJSON(jsonValue));
  }

  /**
   * Add a consignor and their first agreement (the store’s default terms unless `agreement` is sent). A Stripe Connect payout method needs their `stripeAccountId`.
   */
  async createStorefrontConsignmentConsignor(requestParameters: CreateStorefrontConsignmentConsignorOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateStorefrontConsignmentConsignorResponse> {
    const response = await this.createStorefrontConsignmentConsignorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A new agreement for a consignor (new terms, or their signature: `signed` + `signatureName`). Items taken in from now on use it; items already in keep the split they came in on.
   */
  async createStorefrontConsignmentConsignorAgreementRaw(requestParameters: CreateStorefrontConsignmentConsignorAgreementOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontConsignmentConsignorAgreementResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontConsignmentConsignorAgreement.');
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
      path: `/v1/storefront/consignment/consignors/{id}/agreements`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontConsignmentConsignorAgreementRequestToJSON(requestParameters.createStorefrontConsignmentConsignorAgreementRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontConsignmentConsignorAgreementResponseFromJSON(jsonValue));
  }

  /**
   * A new agreement for a consignor (new terms, or their signature: `signed` + `signatureName`). Items taken in from now on use it; items already in keep the split they came in on.
   */
  async createStorefrontConsignmentConsignorAgreement(requestParameters: CreateStorefrontConsignmentConsignorAgreementOperationRequest, initOverrides?: RequestInit): Promise<CreateStorefrontConsignmentConsignorAgreementResponse> {
    const response = await this.createStorefrontConsignmentConsignorAgreementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make one of your inventory items this consignor’s, on their current agreement (its sales then book their share as cost of goods).
   */
  async createStorefrontConsignmentConsignorItemRaw(requestParameters: CreateStorefrontConsignmentConsignorItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontConsignmentConsignorItem.');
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
      path: `/v1/storefront/consignment/consignors/{id}/items`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: ListVaultMarketSupplyDeclaredValuesItemToJSON(requestParameters.listVaultMarketSupplyDeclaredValuesItem),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Make one of your inventory items this consignor’s, on their current agreement (its sales then book their share as cost of goods).
   */
  async createStorefrontConsignmentConsignorItem(requestParameters: CreateStorefrontConsignmentConsignorItemRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.createStorefrontConsignmentConsignorItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mark money paid to a consignor (`amountCents`, at most what is owed). `method` manual (default) or stripe_connect_transfer with the `stripeTransferId` you made.
   */
  async createStorefrontConsignmentConsignorPayoutRaw(requestParameters: CreateStorefrontConsignmentConsignorPayoutOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontConsignmentConsignorPayoutResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontConsignmentConsignorPayout.');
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
      path: `/v1/storefront/consignment/consignors/{id}/payouts`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontConsignmentConsignorPayoutRequestToJSON(requestParameters.createStorefrontConsignmentConsignorPayoutRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontConsignmentConsignorPayoutResponseFromJSON(jsonValue));
  }

  /**
   * Mark money paid to a consignor (`amountCents`, at most what is owed). `method` manual (default) or stripe_connect_transfer with the `stripeTransferId` you made.
   */
  async createStorefrontConsignmentConsignorPayout(requestParameters: CreateStorefrontConsignmentConsignorPayoutOperationRequest, initOverrides?: RequestInit): Promise<CreateStorefrontConsignmentConsignorPayoutResponse> {
    const response = await this.createStorefrontConsignmentConsignorPayoutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accept a lot into inventory: one item per `items` entry (else `itemCount` items from the description), for `consignorId` or a new consignor from the sender. Items with photos get a Magic List AI draft (`magicDraft`, default true); nothing is published.
   */
  async createStorefrontConsignmentIntakeAcceptRaw(requestParameters: CreateStorefrontConsignmentIntakeAcceptOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontConsignmentIntakeAcceptResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontConsignmentIntakeAccept.');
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
      path: `/v1/storefront/consignment/intakes/{id}/accept`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontConsignmentIntakeAcceptRequestToJSON(requestParameters.createStorefrontConsignmentIntakeAcceptRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontConsignmentIntakeAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Accept a lot into inventory: one item per `items` entry (else `itemCount` items from the description), for `consignorId` or a new consignor from the sender. Items with photos get a Magic List AI draft (`magicDraft`, default true); nothing is published.
   */
  async createStorefrontConsignmentIntakeAccept(requestParameters: CreateStorefrontConsignmentIntakeAcceptOperationRequest, initOverrides?: RequestInit): Promise<CreateStorefrontConsignmentIntakeAcceptResponse> {
    const response = await this.createStorefrontConsignmentIntakeAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decline a lot, with an optional `reason`.
   */
  async createStorefrontConsignmentIntakeDeclineRaw(requestParameters: CreateStorefrontConsignmentIntakeDeclineOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontConsignmentIntakeDeclineResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontConsignmentIntakeDecline.');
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
      path: `/v1/storefront/consignment/intakes/{id}/decline`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontConsignmentIntakeDeclineRequestToJSON(requestParameters.createStorefrontConsignmentIntakeDeclineRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontConsignmentIntakeDeclineResponseFromJSON(jsonValue));
  }

  /**
   * Decline a lot, with an optional `reason`.
   */
  async createStorefrontConsignmentIntakeDecline(requestParameters: CreateStorefrontConsignmentIntakeDeclineOperationRequest, initOverrides?: RequestInit): Promise<CreateStorefrontConsignmentIntakeDeclineResponse> {
    const response = await this.createStorefrontConsignmentIntakeDeclineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Settle a consigned item (by inventory item id): returned or donated (archives it), bought_out (you buy it at the floor price: their share is owed), reduced or extended (due again in 30 days).
   */
  async createStorefrontConsignmentItemResolveRaw(requestParameters: CreateStorefrontConsignmentItemResolveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontConsignmentItemResolveResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontConsignmentItemResolve.');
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
      path: `/v1/storefront/consignment/items/{id}/resolve`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontConsignmentItemResolveRequestToJSON(requestParameters.createStorefrontConsignmentItemResolveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontConsignmentItemResolveResponseFromJSON(jsonValue));
  }

  /**
   * Settle a consigned item (by inventory item id): returned or donated (archives it), bought_out (you buy it at the floor price: their share is owed), reduced or extended (due again in 30 days).
   */
  async createStorefrontConsignmentItemResolve(requestParameters: CreateStorefrontConsignmentItemResolveOperationRequest, initOverrides?: RequestInit): Promise<CreateStorefrontConsignmentItemResolveResponse> {
    const response = await this.createStorefrontConsignmentItemResolveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a highlight: title (up to 24 characters), optional coverUrl, and optional storyIds (your live or archived stories) to save into it. Up to 50 per store.
   */
  async createStorefrontHighlightRaw(requestParameters: CreateStorefrontHighlightOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontHighlightResponse>> {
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
      path: `/v1/storefront/highlights`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontHighlightRequestToJSON(requestParameters.createStorefrontHighlightRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontHighlightResponseFromJSON(jsonValue));
  }

  /**
   * Create a highlight: title (up to 24 characters), optional coverUrl, and optional storyIds (your live or archived stories) to save into it. Up to 50 per store.
   */
  async createStorefrontHighlight(requestParameters: CreateStorefrontHighlightOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateStorefrontHighlightResponse> {
    const response = await this.createStorefrontHighlightRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save stories into a highlight (appended in the order given). Each is copied, so it stays after the story expires. A story already in the highlight is skipped.
   */
  async createStorefrontHighlightItemRaw(requestParameters: CreateStorefrontHighlightItemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontHighlightResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontHighlightItem.');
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
      path: `/v1/storefront/highlights/{id}/items`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontHighlightItemRequestToJSON(requestParameters.createStorefrontHighlightItemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontHighlightResponseFromJSON(jsonValue));
  }

  /**
   * Save stories into a highlight (appended in the order given). Each is copied, so it stays after the story expires. A story already in the highlight is skipped.
   */
  async createStorefrontHighlightItem(requestParameters: CreateStorefrontHighlightItemOperationRequest, initOverrides?: RequestInit): Promise<StorefrontHighlightResponse> {
    const response = await this.createStorefrontHighlightItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Profile shelves proposed from your top tags and categories (not saved).
   */
  async createStorefrontProfileSuggestShelveRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontProfileSuggestShelveResponse>> {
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
      path: `/v1/storefront/profile/suggest-shelves`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontProfileSuggestShelveResponseFromJSON(jsonValue));
  }

  /**
   * Profile shelves proposed from your top tags and categories (not saved).
   */
  async createStorefrontProfileSuggestShelve(initOverrides?: RequestInit): Promise<CreateStorefrontProfileSuggestShelveResponse> {
    const response = await this.createStorefrontProfileSuggestShelveRaw(initOverrides);
    return await response.value();
  }

  /**
   * Copy new feedback from eBay and Etsy now (or just `platform`). Each result says how many were added and updated, or why it did not run (not connected, already running).
   */
  async createStorefrontReviewImportRaw(requestParameters: CreateStorefrontReviewImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontReviewImportResponse>> {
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
      path: `/v1/storefront/reviews/import`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontReviewImportRequestToJSON(requestParameters.createStorefrontReviewImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontReviewImportResponseFromJSON(jsonValue));
  }

  /**
   * Copy new feedback from eBay and Etsy now (or just `platform`). Each result says how many were added and updated, or why it did not run (not connected, already running).
   */
  async createStorefrontReviewImport(requestParameters: CreateStorefrontReviewImportOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateStorefrontReviewImportResponse> {
    const response = await this.createStorefrontReviewImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reply to a review in public (2-1000 characters). A Crossly buyer is told about your first reply; posting again edits it. A reply to imported feedback shows on Crossly only.
   */
  async createStorefrontReviewReplyRaw(requestParameters: CreateStorefrontReviewReplyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateStorefrontReviewResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontReviewReply.');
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
      path: `/v1/storefront/reviews/{id}/reply`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: BodyRequestToJSON(requestParameters.bodyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateStorefrontReviewResponseFromJSON(jsonValue));
  }

  /**
   * Reply to a review in public (2-1000 characters). A Crossly buyer is told about your first reply; posting again edits it. A reply to imported feedback shows on Crossly only.
   */
  async createStorefrontReviewReply(requestParameters: CreateStorefrontReviewReplyRequest, initOverrides?: RequestInit): Promise<UpdateStorefrontReviewResponse> {
    const response = await this.createStorefrontReviewReplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Up to three AI drafts of a reply to a review, on your store’s AI routing (scope review-reply). Nothing is posted.
   */
  async createStorefrontReviewSuggestReplyRaw(requestParameters: CreateStorefrontReviewSuggestReplyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontReviewSuggestReplyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontReviewSuggestReply.');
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
      path: `/v1/storefront/reviews/{id}/suggest-reply`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontReviewSuggestReplyRequestToJSON(requestParameters.createStorefrontReviewSuggestReplyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontReviewSuggestReplyResponseFromJSON(jsonValue));
  }

  /**
   * Up to three AI drafts of a reply to a review, on your store’s AI routing (scope review-reply). Nothing is posted.
   */
  async createStorefrontReviewSuggestReply(requestParameters: CreateStorefrontReviewSuggestReplyOperationRequest, initOverrides?: RequestInit): Promise<CreateStorefrontReviewSuggestReplyResponse> {
    const response = await this.createStorefrontReviewSuggestReplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a section at the bottom: kind hero | listings | collections | about | policies | social | announcement | faq (default listings), with its config.
   */
  async createStorefrontSectionRaw(requestParameters: CreateStorefrontSectionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontSectionResponse>> {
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
      path: `/v1/storefront/sections`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontSectionRequestToJSON(requestParameters.createStorefrontSectionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontSectionResponseFromJSON(jsonValue));
  }

  /**
   * Add a section at the bottom: kind hero | listings | collections | about | policies | social | announcement | faq (default listings), with its config.
   */
  async createStorefrontSection(requestParameters: CreateStorefrontSectionOperationRequest = {}, initOverrides?: RequestInit): Promise<StorefrontSectionResponse> {
    const response = await this.createStorefrontSectionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a Journal post as a draft: {slug?, content?: {title, excerpt, coverImageUrl, tags, seo, sections}}. The slug comes from the title when omitted.
   */
  async createStorefrontSitePostRaw(requestParameters: CreateStorefrontSitePostOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontSitePostResponse>> {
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
      path: `/v1/storefront/site/posts`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontSitePostRequestToJSON(requestParameters.createStorefrontSitePostRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontSitePostResponseFromJSON(jsonValue));
  }

  /**
   * Create a Journal post as a draft: {slug?, content?: {title, excerpt, coverImageUrl, tags, seo, sections}}. The slug comes from the title when omitted.
   */
  async createStorefrontSitePost(requestParameters: CreateStorefrontSitePostOperationRequest = {}, initOverrides?: RequestInit): Promise<StorefrontSitePostResponse> {
    const response = await this.createStorefrontSitePostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish a Journal post: its draft goes live at /journal/:slug, in the RSS feed and the sitemap.
   */
  async createStorefrontSitePostPublishRaw(requestParameters: CreateStorefrontSitePostPublishRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontSitePostResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontSitePostPublish.');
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
      path: `/v1/storefront/site/posts/{id}/publish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontSitePostResponseFromJSON(jsonValue));
  }

  /**
   * Publish a Journal post: its draft goes live at /journal/:slug, in the RSS feed and the sitemap.
   */
  async createStorefrontSitePostPublish(requestParameters: CreateStorefrontSitePostPublishRequest, initOverrides?: RequestInit): Promise<StorefrontSitePostResponse> {
    const response = await this.createStorefrontSitePostPublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a Journal post down (its draft is kept).
   */
  async createStorefrontSitePostUnpublishRaw(requestParameters: CreateStorefrontSitePostUnpublishRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontSitePostResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontSitePostUnpublish.');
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
      path: `/v1/storefront/site/posts/{id}/unpublish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontSitePostResponseFromJSON(jsonValue));
  }

  /**
   * Take a Journal post down (its draft is kept).
   */
  async createStorefrontSitePostUnpublish(requestParameters: CreateStorefrontSitePostUnpublishRequest, initOverrides?: RequestInit): Promise<StorefrontSitePostResponse> {
    const response = await this.createStorefrontSitePostUnpublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Resolve an unsaved design page like the live site would: every section with its listings and extras (preview: true).
   */
  async createStorefrontSitePreviewRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontSitePreviewResponse>> {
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
      path: `/v1/storefront/site/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontSitePreviewResponseFromJSON(jsonValue));
  }

  /**
   * Resolve an unsaved design page like the live site would: every section with its listings and extras (preview: true).
   */
  async createStorefrontSitePreview(initOverrides?: RequestInit): Promise<CreateStorefrontSitePreviewResponse> {
    const response = await this.createStorefrontSitePreviewRaw(initOverrides);
    return await response.value();
  }

  /**
   * Publish the draft: it becomes the live site and a publish version is kept (the last 30 versions are kept).
   */
  async createStorefrontSitePublishRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse2>> {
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
      path: `/v1/storefront/site/publish`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse2FromJSON(jsonValue));
  }

  /**
   * Publish the draft: it becomes the live site and a publish version is kept (the last 30 versions are kept).
   */
  async createStorefrontSitePublish(initOverrides?: RequestInit): Promise<StorefrontResponse2> {
    const response = await this.createStorefrontSitePublishRaw(initOverrides);
    return await response.value();
  }

  /**
   * The live listings a ListingSource (manual, tags, category, smart rule or all) selects from your store, and how many match.
   */
  async createStorefrontSiteResolveRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontSiteResolveResponse>> {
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
      path: `/v1/storefront/site/resolve`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontSiteResolveResponseFromJSON(jsonValue));
  }

  /**
   * The live listings a ListingSource (manual, tags, category, smart rule or all) selects from your store, and how many match.
   */
  async createStorefrontSiteResolve(initOverrides?: RequestInit): Promise<CreateStorefrontSiteResolveResponse> {
    const response = await this.createStorefrontSiteResolveRaw(initOverrides);
    return await response.value();
  }

  /**
   * Replace the draft with a starter site (vintage, sneakers, streetwear, collectibles, boutique, home, minimal, drop, general). The current draft is kept as a version first.
   */
  async createStorefrontSiteStarterRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse2>> {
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
      path: `/v1/storefront/site/starter`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse2FromJSON(jsonValue));
  }

  /**
   * Replace the draft with a starter site (vintage, sneakers, streetwear, collectibles, boutique, home, minimal, drop, general). The current draft is kept as a version first.
   */
  async createStorefrontSiteStarter(initOverrides?: RequestInit): Promise<StorefrontResponse2> {
    const response = await this.createStorefrontSiteStarterRaw(initOverrides);
    return await response.value();
  }

  /**
   * Auto-build: website sections proposed from your top tags and categories (not saved).
   */
  async createStorefrontSiteSuggestRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontSiteSuggestResponse>> {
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
      path: `/v1/storefront/site/suggest`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontSiteSuggestResponseFromJSON(jsonValue));
  }

  /**
   * Auto-build: website sections proposed from your top tags and categories (not saved).
   */
  async createStorefrontSiteSuggest(initOverrides?: RequestInit): Promise<CreateStorefrontSiteSuggestResponse> {
    const response = await this.createStorefrontSiteSuggestRaw(initOverrides);
    return await response.value();
  }

  /**
   * Copy a saved version into the draft (the current draft is kept as a version first). Publish to make it live.
   */
  async createStorefrontSiteVersionRestoreRaw(requestParameters: CreateStorefrontSiteVersionRestoreRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse3>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontSiteVersionRestore.');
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
      path: `/v1/storefront/site/versions/{id}/restore`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse3FromJSON(jsonValue));
  }

  /**
   * Copy a saved version into the draft (the current draft is kept as a version first). Publish to make it live.
   */
  async createStorefrontSiteVersionRestore(requestParameters: CreateStorefrontSiteVersionRestoreRequest, initOverrides?: RequestInit): Promise<StorefrontResponse3> {
    const response = await this.createStorefrontSiteVersionRestoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish the trade site draft (a version is kept).
   */
  async createStorefrontTradeSitePublishRaw(requestParameters: CreateStorefrontTradeSitePublishOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse2>> {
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
      path: `/v1/storefront/trade-site/publish`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontTradeSitePublishRequestToJSON(requestParameters.createStorefrontTradeSitePublishRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse2FromJSON(jsonValue));
  }

  /**
   * Publish the trade site draft (a version is kept).
   */
  async createStorefrontTradeSitePublish(requestParameters: CreateStorefrontTradeSitePublishOperationRequest = {}, initOverrides?: RequestInit): Promise<StorefrontResponse2> {
    const response = await this.createStorefrontTradeSitePublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The listings a ListingSource selects on your trade site: only items in your active wholesale catalogs (narrowed further by source.catalogIds), and how many match.
   */
  async createStorefrontTradeSiteResolveRaw(requestParameters: CreateStorefrontTradeSiteResolveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontSiteResolveResponse>> {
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
      path: `/v1/storefront/trade-site/resolve`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontTradeSiteResolveRequestToJSON(requestParameters.createStorefrontTradeSiteResolveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontSiteResolveResponseFromJSON(jsonValue));
  }

  /**
   * The listings a ListingSource selects on your trade site: only items in your active wholesale catalogs (narrowed further by source.catalogIds), and how many match.
   */
  async createStorefrontTradeSiteResolve(requestParameters: CreateStorefrontTradeSiteResolveOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateStorefrontSiteResolveResponse> {
    const response = await this.createStorefrontTradeSiteResolveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace the trade site draft with a trade starter (trade_classic, trade_line_sheet, trade_brand_house, trade_apply_first). The current draft is kept as a version first.
   */
  async createStorefrontTradeSiteStarterRaw(requestParameters: CreateStorefrontTradeSiteStarterOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse2>> {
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
      path: `/v1/storefront/trade-site/starter`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontTradeSiteStarterRequestToJSON(requestParameters.createStorefrontTradeSiteStarterRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse2FromJSON(jsonValue));
  }

  /**
   * Replace the trade site draft with a trade starter (trade_classic, trade_line_sheet, trade_brand_house, trade_apply_first). The current draft is kept as a version first.
   */
  async createStorefrontTradeSiteStarter(requestParameters: CreateStorefrontTradeSiteStarterOperationRequest = {}, initOverrides?: RequestInit): Promise<StorefrontResponse2> {
    const response = await this.createStorefrontTradeSiteStarterRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Trade Auto-build: trade site sections proposed from your wholesale catalogs (a spotlight, a rail per catalog, terms, apply banner). Not saved.
   */
  async createStorefrontTradeSiteSuggestRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontSiteSuggestResponse>> {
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
      path: `/v1/storefront/trade-site/suggest`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontSiteSuggestResponseFromJSON(jsonValue));
  }

  /**
   * Trade Auto-build: trade site sections proposed from your wholesale catalogs (a spotlight, a rail per catalog, terms, apply banner). Not saved.
   */
  async createStorefrontTradeSiteSuggest(initOverrides?: RequestInit): Promise<CreateStorefrontSiteSuggestResponse> {
    const response = await this.createStorefrontTradeSiteSuggestRaw(initOverrides);
    return await response.value();
  }

  /**
   * Delete a highlight and its saved stories. The original stories are unaffected.
   */
  async deleteStorefrontHighlightRaw(requestParameters: DeleteStorefrontHighlightRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteStorefrontHighlight.');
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
      path: `/v1/storefront/highlights/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteStoryResponseFromJSON(jsonValue));
  }

  /**
   * Delete a highlight and its saved stories. The original stories are unaffected.
   */
  async deleteStorefrontHighlight(requestParameters: DeleteStorefrontHighlightRequest, initOverrides?: RequestInit): Promise<DeleteStoryResponse> {
    const response = await this.deleteStorefrontHighlightRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove one saved story from a highlight.
   */
  async deleteStorefrontHighlightItemRaw(requestParameters: DeleteStorefrontHighlightItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontHighlightResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteStorefrontHighlightItem.');
    }

    if (requestParameters.itemId === null || requestParameters.itemId === undefined) {
      throw new runtime.RequiredError('itemId','Required parameter requestParameters.itemId was null or undefined when calling deleteStorefrontHighlightItem.');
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
      path: `/v1/storefront/highlights/{id}/items/{itemId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"itemId"}}`, encodeURIComponent(String(requestParameters.itemId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontHighlightResponseFromJSON(jsonValue));
  }

  /**
   * Remove one saved story from a highlight.
   */
  async deleteStorefrontHighlightItem(requestParameters: DeleteStorefrontHighlightItemRequest, initOverrides?: RequestInit): Promise<StorefrontHighlightResponse> {
    const response = await this.deleteStorefrontHighlightItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a section. Listings on a removed shelf stay live.
   */
  async deleteStorefrontSectionRaw(requestParameters: DeleteStorefrontSectionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteStorefrontSection.');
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
      path: `/v1/storefront/sections/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Remove a section. Listings on a removed shelf stay live.
   */
  async deleteStorefrontSection(requestParameters: DeleteStorefrontSectionRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteStorefrontSectionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a Journal post.
   */
  async deleteStorefrontSitePostRaw(requestParameters: DeleteStorefrontSitePostRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteStorefrontSitePost.');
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
      path: `/v1/storefront/site/posts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Delete a Journal post.
   */
  async deleteStorefrontSitePost(requestParameters: DeleteStorefrontSitePostRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteStorefrontSitePostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your storefront design: banner, logo, tagline, bio, theme, SEO title and description, social links, and whether it is published.
   */
  async getStorefrontRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontResponse>> {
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
      path: `/v1/storefront`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Your storefront design: banner, logo, tagline, bio, theme, SEO title and description, social links, and whether it is published.
   */
  async getStorefront(initOverrides?: RequestInit): Promise<GetStorefrontResponse> {
    const response = await this.getStorefrontRaw(initOverrides);
    return await response.value();
  }

  /**
   * One consignor: their agreements (newest = current), items (active, sold, ended, with share and due date) and payouts.
   */
  async getStorefrontConsignmentConsignorRaw(requestParameters: GetStorefrontConsignmentConsignorRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontConsignmentConsignorResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStorefrontConsignmentConsignor.');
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
      path: `/v1/storefront/consignment/consignors/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontConsignmentConsignorResponseFromJSON(jsonValue));
  }

  /**
   * One consignor: their agreements (newest = current), items (active, sold, ended, with share and due date) and payouts.
   */
  async getStorefrontConsignmentConsignor(requestParameters: GetStorefrontConsignmentConsignorRequest, initOverrides?: RequestInit): Promise<GetStorefrontConsignmentConsignorResponse> {
    const response = await this.getStorefrontConsignmentConsignorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A consignor’s statement for `month` (YYYY-MM): opening owed, the month’s sales (gross and their share), buyouts and payouts, closing owed.
   */
  async getStorefrontConsignmentConsignorStatementRaw(requestParameters: GetStorefrontConsignmentConsignorStatementRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontConsignmentConsignorStatementResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStorefrontConsignmentConsignorStatement.');
    }

    if (requestParameters.month === null || requestParameters.month === undefined) {
      throw new runtime.RequiredError('month','Required parameter requestParameters.month was null or undefined when calling getStorefrontConsignmentConsignorStatement.');
    }

    const queryParameters: any = {};

    if (requestParameters.month !== undefined) {
      queryParameters['month'] = requestParameters.month;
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
      path: `/v1/storefront/consignment/consignors/{id}/statement`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontConsignmentConsignorStatementResponseFromJSON(jsonValue));
  }

  /**
   * A consignor’s statement for `month` (YYYY-MM): opening owed, the month’s sales (gross and their share), buyouts and payouts, closing owed.
   */
  async getStorefrontConsignmentConsignorStatement(requestParameters: GetStorefrontConsignmentConsignorStatementRequest, initOverrides?: RequestInit): Promise<GetStorefrontConsignmentConsignorStatementResponse> {
    const response = await this.getStorefrontConsignmentConsignorStatementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What waits on you: intakes to review and consigned items unsold past their agreement’s duration (each with the action the agreement names).
   */
  async getStorefrontConsignmentNeedsYouRaw(requestParameters: GetStorefrontConsignmentNeedsYouRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontConsignmentNeedsYouResponse>> {
    const queryParameters: any = {};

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
      path: `/v1/storefront/consignment/needs-you`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontConsignmentNeedsYouResponseFromJSON(jsonValue));
  }

  /**
   * What waits on you: intakes to review and consigned items unsold past their agreement’s duration (each with the action the agreement names).
   */
  async getStorefrontConsignmentNeedsYou(requestParameters: GetStorefrontConsignmentNeedsYouRequest = {}, initOverrides?: RequestInit): Promise<GetStorefrontConsignmentNeedsYouResponse> {
    const response = await this.getStorefrontConsignmentNeedsYouRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your store’s consignment settings: whether the public Consign with us page takes lots, whether the shop profile shows its block, the intro, and the default terms (consignor split in basis points, floor price, days kept, what happens when unsold).
   */
  async getStorefrontConsignmentSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontConsignmentSettingResponse>> {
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
      path: `/v1/storefront/consignment/settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontConsignmentSettingResponseFromJSON(jsonValue));
  }

  /**
   * Your store’s consignment settings: whether the public Consign with us page takes lots, whether the shop profile shows its block, the intro, and the default terms (consignor split in basis points, floor price, days kept, what happens when unsold).
   */
  async getStorefrontConsignmentSetting(initOverrides?: RequestInit): Promise<GetStorefrontConsignmentSettingResponse> {
    const response = await this.getStorefrontConsignmentSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your store\'s live listings by tag, category, condition and brand, with the price range: what product sources can select.
   */
  async getStorefrontMerchRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontMerchResponse>> {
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
      path: `/v1/storefront/merch`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontMerchResponseFromJSON(jsonValue));
  }

  /**
   * Your store\'s live listings by tag, category, condition and brand, with the price range: what product sources can select.
   */
  async getStorefrontMerch(initOverrides?: RequestInit): Promise<GetStorefrontMerchResponse> {
    const response = await this.getStorefrontMerchRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your shop profile (the Crossly Shop page): banner, logo, tagline, bio, accent, announcement, shelves, blocks and All items options.
   */
  async getStorefrontProfileRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontProfileResponse>> {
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
      path: `/v1/storefront/profile`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontProfileResponseFromJSON(jsonValue));
  }

  /**
   * Your shop profile (the Crossly Shop page): banner, logo, tagline, bio, accent, announcement, shelves, blocks and All items options.
   */
  async getStorefrontProfile(initOverrides?: RequestInit): Promise<GetStorefrontProfileResponse> {
    const response = await this.getStorefrontProfileRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store’s rating across every source (average, count, per source) and, for eBay and Etsy, whether the store can import their feedback, how many reviews were copied and when.
   */
  async getStorefrontReviewSummaryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontReviewSummaryResponse>> {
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
      path: `/v1/storefront/reviews/summary`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontReviewSummaryResponseFromJSON(jsonValue));
  }

  /**
   * The store’s rating across every source (average, count, per source) and, for eBay and Etsy, whether the store can import their feedback, how many reviews were copied and when.
   */
  async getStorefrontReviewSummary(initOverrides?: RequestInit): Promise<GetStorefrontReviewSummaryResponse> {
    const response = await this.getStorefrontReviewSummaryRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly shipping policy (domestic and international services, which countries you ship to) and the default ship-from address of the store named by X-Storefront-Id (else your default store).
   */
  async getStorefrontShippingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontShippingResponse>> {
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
      path: `/v1/storefront/shipping`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontShippingResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly shipping policy (domestic and international services, which countries you ship to) and the default ship-from address of the store named by X-Storefront-Id (else your default store).
   */
  async getStorefrontShipping(initOverrides?: RequestInit): Promise<GetStorefrontShippingResponse> {
    const response = await this.getStorefrontShippingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your store website: the draft design, what is live, when each changed, whether the site is switched on, and its custom domain.
   */
  async getStorefrontSiteRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse3>> {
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
      path: `/v1/storefront/site`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse3FromJSON(jsonValue));
  }

  /**
   * Your store website: the draft design, what is live, when each changed, whether the site is switched on, and its custom domain.
   */
  async getStorefrontSite(initOverrides?: RequestInit): Promise<StorefrontResponse3> {
    const response = await this.getStorefrontSiteRaw(initOverrides);
    return await response.value();
  }

  /**
   * One Journal post: its draft, what is live, status and dates.
   */
  async getStorefrontSitePostRaw(requestParameters: GetStorefrontSitePostRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontSitePostResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStorefrontSitePost.');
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
      path: `/v1/storefront/site/posts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontSitePostResponseFromJSON(jsonValue));
  }

  /**
   * One Journal post: its draft, what is live, status and dates.
   */
  async getStorefrontSitePost(requestParameters: GetStorefrontSitePostRequest, initOverrides?: RequestInit): Promise<StorefrontSitePostResponse> {
    const response = await this.getStorefrontSitePostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your store\'s trade (wholesale) site at /site/:slug/trade: the draft, what is live, whether it is on and its gating (public | prices_private | approved_only).
   */
  async getStorefrontTradeSiteRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse3>> {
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
      path: `/v1/storefront/trade-site`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse3FromJSON(jsonValue));
  }

  /**
   * Your store\'s trade (wholesale) site at /site/:slug/trade: the draft, what is live, whether it is on and its gating (public | prices_private | approved_only).
   */
  async getStorefrontTradeSite(initOverrides?: RequestInit): Promise<StorefrontResponse3> {
    const response = await this.getStorefrontTradeSiteRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your consignors with items, sold and owed (cents). Filters: `q` (name, email, phone), `status` (active | archived | all), `owed` (owed | all), `page`, `pageSize` (≤ 100).
   */
  async listStorefrontConsignmentConsignorsRaw(requestParameters: ListStorefrontConsignmentConsignorsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStorefrontConsignmentConsignorsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.owed !== undefined) {
      queryParameters['owed'] = requestParameters.owed;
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
      path: `/v1/storefront/consignment/consignors`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStorefrontConsignmentConsignorsResponseFromJSON(jsonValue));
  }

  /**
   * Your consignors with items, sold and owed (cents). Filters: `q` (name, email, phone), `status` (active | archived | all), `owed` (owed | all), `page`, `pageSize` (≤ 100).
   */
  async listStorefrontConsignmentConsignors(requestParameters: ListStorefrontConsignmentConsignorsRequest = {}, initOverrides?: RequestInit): Promise<ListStorefrontConsignmentConsignorsResponse> {
    const response = await this.listStorefrontConsignmentConsignorsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Lots sent through your public Consign with us page. `status` pending (default) | accepted | declined | all, `page`, `pageSize`.
   */
  async listStorefrontConsignmentIntakesRaw(requestParameters: ListStorefrontConsignmentIntakesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStorefrontConsignmentIntakesResponse>> {
    const queryParameters: any = {};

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
      path: `/v1/storefront/consignment/intakes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStorefrontConsignmentIntakesResponseFromJSON(jsonValue));
  }

  /**
   * Lots sent through your public Consign with us page. `status` pending (default) | accepted | declined | all, `page`, `pageSize`.
   */
  async listStorefrontConsignmentIntakes(requestParameters: ListStorefrontConsignmentIntakesRequest = {}, initOverrides?: RequestInit): Promise<ListStorefrontConsignmentIntakesResponse> {
    const response = await this.listStorefrontConsignmentIntakesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your store’s story highlights in display order, each with its saved stories (media, overlays, product tie-in, when posted). Empty highlights included.
   */
  async listStorefrontHighlightsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStorefrontHighlightsResponse>> {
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
      path: `/v1/storefront/highlights`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStorefrontHighlightsResponseFromJSON(jsonValue));
  }

  /**
   * Your store’s story highlights in display order, each with its saved stories (media, overlays, product tie-in, when posted). Empty highlights included.
   */
  async listStorefrontHighlights(initOverrides?: RequestInit): Promise<ListStorefrontHighlightsResponse> {
    const response = await this.listStorefrontHighlightsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your store’s reviews, Crossly and imported (eBay, Etsy), newest first. Filters: `q` (text or item), `source` (crossly | ebay | etsy | all), `rating` (1-5 | all), `reply` (needs | replied | all), `visibility` (shown | hidden | featured | all), `sort` (newest | oldest | lowest | highest), `page`, `pageSize` (≤ 100).
   */
  async listStorefrontReviewsRaw(requestParameters: ListStorefrontReviewsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStorefrontReviewsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.source !== undefined) {
      queryParameters['source'] = requestParameters.source;
    }

    if (requestParameters.rating !== undefined) {
      queryParameters['rating'] = requestParameters.rating;
    }

    if (requestParameters.reply !== undefined) {
      queryParameters['reply'] = requestParameters.reply;
    }

    if (requestParameters.visibility !== undefined) {
      queryParameters['visibility'] = requestParameters.visibility;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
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
      path: `/v1/storefront/reviews`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStorefrontReviewsResponseFromJSON(jsonValue));
  }

  /**
   * Your store’s reviews, Crossly and imported (eBay, Etsy), newest first. Filters: `q` (text or item), `source` (crossly | ebay | etsy | all), `rating` (1-5 | all), `reply` (needs | replied | all), `visibility` (shown | hidden | featured | all), `sort` (newest | oldest | lowest | highest), `page`, `pageSize` (≤ 100).
   */
  async listStorefrontReviews(requestParameters: ListStorefrontReviewsRequest = {}, initOverrides?: RequestInit): Promise<ListStorefrontReviewsResponse> {
    const response = await this.listStorefrontReviewsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your storefront sections in display order: kind, title, visible, config, and listing ids for listings shelves.
   */
  async listStorefrontSectionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse4>> {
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
      path: `/v1/storefront/sections`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse4FromJSON(jsonValue));
  }

  /**
   * Your storefront sections in display order: kind, title, visible, config, and listing ids for listings shelves.
   */
  async listStorefrontSections(initOverrides?: RequestInit): Promise<StorefrontResponse4> {
    const response = await this.listStorefrontSectionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your website\'s Journal posts (drafts and published), newest change first.
   */
  async listStorefrontSitePostsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStorefrontSitePostsResponse>> {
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
      path: `/v1/storefront/site/posts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStorefrontSitePostsResponseFromJSON(jsonValue));
  }

  /**
   * Your website\'s Journal posts (drafts and published), newest change first.
   */
  async listStorefrontSitePosts(initOverrides?: RequestInit): Promise<ListStorefrontSitePostsResponse> {
    const response = await this.listStorefrontSitePostsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Saved versions of the website, newest first (publish, restore and template points; up to 30).
   */
  async listStorefrontSiteVersionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStorefrontSiteVersionsResponse>> {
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
      path: `/v1/storefront/site/versions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStorefrontSiteVersionsResponseFromJSON(jsonValue));
  }

  /**
   * Saved versions of the website, newest first (publish, restore and template points; up to 30).
   */
  async listStorefrontSiteVersions(initOverrides?: RequestInit): Promise<ListStorefrontSiteVersionsResponse> {
    const response = await this.listStorefrontSiteVersionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your stories, live and expired, newest first: what can be saved to a highlight. Paginated: pass before = meta.nextCursor of the previous page.
   */
  async listStorefrontStoryArchiveRaw(requestParameters: ListStorefrontStoryArchiveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStorefrontStoryArchiveResponse>> {
    const queryParameters: any = {};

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
      path: `/v1/storefront/stories/archive`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStorefrontStoryArchiveResponseFromJSON(jsonValue));
  }

  /**
   * Your stories, live and expired, newest first: what can be saved to a highlight. Paginated: pass before = meta.nextCursor of the previous page.
   */
  async listStorefrontStoryArchive(requestParameters: ListStorefrontStoryArchiveRequest = {}, initOverrides?: RequestInit): Promise<ListStorefrontStoryArchiveResponse> {
    const response = await this.listStorefrontStoryArchiveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update your storefront design. Omitted fields are unchanged, null clears. published=false keeps the design as a draft and buyers see the standard storefront.
   */
  async updateStorefrontRaw(requestParameters: UpdateStorefrontOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontResponse>> {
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
      path: `/v1/storefront`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStorefrontRequestToJSON(requestParameters.updateStorefrontRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Update your storefront design. Omitted fields are unchanged, null clears. published=false keeps the design as a draft and buyers see the standard storefront.
   */
  async updateStorefront(requestParameters: UpdateStorefrontOperationRequest = {}, initOverrides?: RequestInit): Promise<GetStorefrontResponse> {
    const response = await this.updateStorefrontRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a consignor’s contact, payout method, notes or default split, or archive them (`archived: true`).
   */
  async updateStorefrontConsignmentConsignorRaw(requestParameters: UpdateStorefrontConsignmentConsignorOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontConsignmentConsignorResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontConsignmentConsignor.');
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
      path: `/v1/storefront/consignment/consignors/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStorefrontConsignmentConsignorRequestToJSON(requestParameters.updateStorefrontConsignmentConsignorRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontConsignmentConsignorResponseFromJSON(jsonValue));
  }

  /**
   * Change a consignor’s contact, payout method, notes or default split, or archive them (`archived: true`).
   */
  async updateStorefrontConsignmentConsignor(requestParameters: UpdateStorefrontConsignmentConsignorOperationRequest, initOverrides?: RequestInit): Promise<CreateStorefrontConsignmentConsignorResponse> {
    const response = await this.updateStorefrontConsignmentConsignorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change the consignment settings: `accepting`, `showOnProfile`, `intro`, `terms` { splitBps, minPriceCents, durationDays, unsoldAction }.
   */
  async updateStorefrontConsignmentSettingRaw(requestParameters: UpdateStorefrontConsignmentSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontConsignmentSettingResponse>> {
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
      path: `/v1/storefront/consignment/settings`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStorefrontConsignmentSettingRequestToJSON(requestParameters.updateStorefrontConsignmentSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontConsignmentSettingResponseFromJSON(jsonValue));
  }

  /**
   * Change the consignment settings: `accepting`, `showOnProfile`, `intro`, `terms` { splitBps, minPriceCents, durationDays, unsoldAction }.
   */
  async updateStorefrontConsignmentSetting(requestParameters: UpdateStorefrontConsignmentSettingOperationRequest = {}, initOverrides?: RequestInit): Promise<GetStorefrontConsignmentSettingResponse> {
    const response = await this.updateStorefrontConsignmentSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename a highlight or change its cover (coverUrl null = use the first story).
   */
  async updateStorefrontHighlightRaw(requestParameters: UpdateStorefrontHighlightOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontHighlightResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontHighlight.');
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
      path: `/v1/storefront/highlights/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStorefrontHighlightRequestToJSON(requestParameters.updateStorefrontHighlightRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontHighlightResponseFromJSON(jsonValue));
  }

  /**
   * Rename a highlight or change its cover (coverUrl null = use the first story).
   */
  async updateStorefrontHighlight(requestParameters: UpdateStorefrontHighlightOperationRequest, initOverrides?: RequestInit): Promise<StorefrontHighlightResponse> {
    const response = await this.updateStorefrontHighlightRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the order of a highlight’s saved stories: every item id, first to last.
   */
  async updateStorefrontHighlightItemOrderRaw(requestParameters: UpdateStorefrontHighlightItemOrderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontHighlightResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontHighlightItemOrder.');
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
      path: `/v1/storefront/highlights/{id}/items/order`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSaleBulkDeleteRequestToJSON(requestParameters.createSaleBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontHighlightResponseFromJSON(jsonValue));
  }

  /**
   * Set the order of a highlight’s saved stories: every item id, first to last.
   */
  async updateStorefrontHighlightItemOrder(requestParameters: UpdateStorefrontHighlightItemOrderRequest, initOverrides?: RequestInit): Promise<StorefrontHighlightResponse> {
    const response = await this.updateStorefrontHighlightItemOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the highlight order in one call: every highlight id, first to last.
   */
  async updateStorefrontHighlightOrderRaw(requestParameters: UpdateStorefrontHighlightOrderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStorefrontHighlightsResponse>> {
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
      path: `/v1/storefront/highlights/order`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSaleBulkDeleteRequestToJSON(requestParameters.createSaleBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStorefrontHighlightsResponseFromJSON(jsonValue));
  }

  /**
   * Set the highlight order in one call: every highlight id, first to last.
   */
  async updateStorefrontHighlightOrder(requestParameters: UpdateStorefrontHighlightOrderRequest = {}, initOverrides?: RequestInit): Promise<ListStorefrontHighlightsResponse> {
    const response = await this.updateStorefrontHighlightOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace your shop profile (a complete ShopProfile). Saved straight away.
   */
  async updateStorefrontProfileRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateStorefrontProfileResponse>> {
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
      path: `/v1/storefront/profile`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateStorefrontProfileResponseFromJSON(jsonValue));
  }

  /**
   * Replace your shop profile (a complete ShopProfile). Saved straight away.
   */
  async updateStorefrontProfile(initOverrides?: RequestInit): Promise<UpdateStorefrontProfileResponse> {
    const response = await this.updateStorefrontProfileRaw(initOverrides);
    return await response.value();
  }

  /**
   * Take a review off your showcase (`hidden`) or pin it to its front (`featured`). Hiding never removes a review from your public list or your rating.
   */
  async updateStorefrontReviewRaw(requestParameters: UpdateStorefrontReviewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateStorefrontReviewResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontReview.');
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
      path: `/v1/storefront/reviews/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStorefrontReviewRequestToJSON(requestParameters.updateStorefrontReviewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateStorefrontReviewResponseFromJSON(jsonValue));
  }

  /**
   * Take a review off your showcase (`hidden`) or pin it to its front (`featured`). Hiding never removes a review from your public list or your rating.
   */
  async updateStorefrontReview(requestParameters: UpdateStorefrontReviewOperationRequest, initOverrides?: RequestInit): Promise<UpdateStorefrontReviewResponse> {
    const response = await this.updateStorefrontReviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename, show/hide, refill (listings shelves) or reconfigure a section.
   */
  async updateStorefrontSectionRaw(requestParameters: UpdateStorefrontSectionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontSectionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontSection.');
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
      path: `/v1/storefront/sections/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStorefrontSectionRequestToJSON(requestParameters.updateStorefrontSectionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontSectionResponseFromJSON(jsonValue));
  }

  /**
   * Rename, show/hide, refill (listings shelves) or reconfigure a section.
   */
  async updateStorefrontSection(requestParameters: UpdateStorefrontSectionOperationRequest, initOverrides?: RequestInit): Promise<StorefrontSectionResponse> {
    const response = await this.updateStorefrontSectionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the section order in one atomic call: every section id, top to bottom.
   */
  async updateStorefrontSectionReorderRaw(requestParameters: UpdateStorefrontSectionReorderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse4>> {
    if (requestParameters.createSaleBulkDeleteRequest === null || requestParameters.createSaleBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createSaleBulkDeleteRequest','Required parameter requestParameters.createSaleBulkDeleteRequest was null or undefined when calling updateStorefrontSectionReorder.');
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
      path: `/v1/storefront/sections/reorder`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSaleBulkDeleteRequestToJSON(requestParameters.createSaleBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse4FromJSON(jsonValue));
  }

  /**
   * Set the section order in one atomic call: every section id, top to bottom.
   */
  async updateStorefrontSectionReorder(requestParameters: UpdateStorefrontSectionReorderRequest, initOverrides?: RequestInit): Promise<StorefrontResponse4> {
    const response = await this.updateStorefrontSectionReorderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set your shipping policy (international.enabled, shipsTo worldwide or ISO codes, excludes) and/or the default ship-from address of the store named by X-Storefront-Id, else your default store (any country; 422 for a sanctioned origin).
   */
  async updateStorefrontShippingRaw(requestParameters: UpdateStorefrontShippingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontShippingResponse>> {
    if (requestParameters.updateStorefrontShippingRequest === null || requestParameters.updateStorefrontShippingRequest === undefined) {
      throw new runtime.RequiredError('updateStorefrontShippingRequest','Required parameter requestParameters.updateStorefrontShippingRequest was null or undefined when calling updateStorefrontShipping.');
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
      path: `/v1/storefront/shipping`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStorefrontShippingRequestToJSON(requestParameters.updateStorefrontShippingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontShippingResponseFromJSON(jsonValue));
  }

  /**
   * Set your shipping policy (international.enabled, shipsTo worldwide or ISO codes, excludes) and/or the default ship-from address of the store named by X-Storefront-Id, else your default store (any country; 422 for a sanctioned origin).
   */
  async updateStorefrontShipping(requestParameters: UpdateStorefrontShippingOperationRequest, initOverrides?: RequestInit): Promise<GetStorefrontShippingResponse> {
    const response = await this.updateStorefrontShippingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save the website draft (a complete SiteDesign). Validated strictly (a bad field is a 400 naming its path) and sanitized; buyers see nothing until you publish.
   */
  async updateStorefrontSiteDraftRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse2>> {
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
      path: `/v1/storefront/site/draft`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse2FromJSON(jsonValue));
  }

  /**
   * Save the website draft (a complete SiteDesign). Validated strictly (a bad field is a 400 naming its path) and sanitized; buyers see nothing until you publish.
   */
  async updateStorefrontSiteDraft(initOverrides?: RequestInit): Promise<StorefrontResponse2> {
    const response = await this.updateStorefrontSiteDraftRaw(initOverrides);
    return await response.value();
  }

  /**
   * Switch the website on or off. On requires a publish first; off makes /site/:slug 404 and the custom domain show the shop profile.
   */
  async updateStorefrontSiteEnabledRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse3>> {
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
      path: `/v1/storefront/site/enabled`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse3FromJSON(jsonValue));
  }

  /**
   * Switch the website on or off. On requires a publish first; off makes /site/:slug 404 and the custom domain show the shop profile.
   */
  async updateStorefrontSiteEnabled(initOverrides?: RequestInit): Promise<StorefrontResponse3> {
    const response = await this.updateStorefrontSiteEnabledRaw(initOverrides);
    return await response.value();
  }

  /**
   * Save a Journal post\'s draft (complete content) and/or change its slug. Validated strictly and sanitized; buyers see nothing until you publish.
   */
  async updateStorefrontSitePostRaw(requestParameters: UpdateStorefrontSitePostRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontSitePostResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontSitePost.');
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
      path: `/v1/storefront/site/posts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontSitePostRequestToJSON(requestParameters.createStorefrontSitePostRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontSitePostResponseFromJSON(jsonValue));
  }

  /**
   * Save a Journal post\'s draft (complete content) and/or change its slug. Validated strictly and sanitized; buyers see nothing until you publish.
   */
  async updateStorefrontSitePost(requestParameters: UpdateStorefrontSitePostRequest, initOverrides?: RequestInit): Promise<StorefrontSitePostResponse> {
    const response = await this.updateStorefrontSitePostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save the trade site draft (a complete SiteDesign; trade sections included). Validated strictly and sanitized.
   */
  async updateStorefrontTradeSiteDraftRaw(requestParameters: UpdateStorefrontTradeSiteDraftOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse2>> {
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
      path: `/v1/storefront/trade-site/draft`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStorefrontTradeSiteDraftRequestToJSON(requestParameters.updateStorefrontTradeSiteDraftRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse2FromJSON(jsonValue));
  }

  /**
   * Save the trade site draft (a complete SiteDesign; trade sections included). Validated strictly and sanitized.
   */
  async updateStorefrontTradeSiteDraft(requestParameters: UpdateStorefrontTradeSiteDraftOperationRequest = {}, initOverrides?: RequestInit): Promise<StorefrontResponse2> {
    const response = await this.updateStorefrontTradeSiteDraftRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Switch the trade site on (needs a publish first) or off.
   */
  async updateStorefrontTradeSiteEnabledRaw(requestParameters: UpdateStorefrontTradeSiteEnabledRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse3>> {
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
      path: `/v1/storefront/trade-site/enabled`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: EnabledRequestToJSON(requestParameters.enabledRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse3FromJSON(jsonValue));
  }

  /**
   * Switch the trade site on (needs a publish first) or off.
   */
  async updateStorefrontTradeSiteEnabled(requestParameters: UpdateStorefrontTradeSiteEnabledRequest = {}, initOverrides?: RequestInit): Promise<StorefrontResponse3> {
    const response = await this.updateStorefrontTradeSiteEnabledRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Who sees the trade site: public (everyone, with prices), prices_private (everyone, prices for approved buyers) or approved_only (approved buyers; others get the apply page).
   */
  async updateStorefrontTradeSiteGatingRaw(requestParameters: UpdateStorefrontTradeSiteGatingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse3>> {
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
      path: `/v1/storefront/trade-site/gating`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStorefrontTradeSiteGatingRequestToJSON(requestParameters.updateStorefrontTradeSiteGatingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse3FromJSON(jsonValue));
  }

  /**
   * Who sees the trade site: public (everyone, with prices), prices_private (everyone, prices for approved buyers) or approved_only (approved buyers; others get the apply page).
   */
  async updateStorefrontTradeSiteGating(requestParameters: UpdateStorefrontTradeSiteGatingOperationRequest = {}, initOverrides?: RequestInit): Promise<StorefrontResponse3> {
    const response = await this.updateStorefrontTradeSiteGatingRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListStorefrontConsignmentConsignorsStatusEnum {
  Active = 'active',
  All = 'all',
  Archived = 'archived'
}
export enum ListStorefrontConsignmentConsignorsOwedEnum {
  All = 'all',
  Owed = 'owed'
}
export enum ListStorefrontConsignmentIntakesStatusEnum {
  All = 'all',
  Pending = 'pending',
  Accepted = 'accepted',
  Declined = 'declined'
}
export enum ListStorefrontReviewsSourceEnum {
  All = 'all',
  Ebay = 'ebay',
  Etsy = 'etsy',
  Crossly = 'crossly'
}
export enum ListStorefrontReviewsRatingEnum {
  All = 'all',
  _1 = '1',
  _2 = '2',
  _3 = '3',
  _4 = '4',
  _5 = '5'
}
export enum ListStorefrontReviewsReplyEnum {
  All = 'all',
  Replied = 'replied',
  Needs = 'needs'
}
export enum ListStorefrontReviewsVisibilityEnum {
  All = 'all',
  Featured = 'featured',
  Hidden = 'hidden',
  Shown = 'shown'
}
export enum ListStorefrontReviewsSortEnum {
  Newest = 'newest',
  Oldest = 'oldest',
  Lowest = 'lowest',
  Highest = 'highest'
}
