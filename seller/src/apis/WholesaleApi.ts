import * as runtime from '../runtime.ts';
import {
  CreateSponsoredAdBoostRemoveRequest,
  CreateSponsoredAdBoostRemoveRequestFromJSON,
  CreateSponsoredAdBoostRemoveRequestToJSON,
  CreateWholesaleBuyerInviteRequest,
  CreateWholesaleBuyerInviteRequestFromJSON,
  CreateWholesaleBuyerInviteRequestToJSON,
  CreateWholesaleBuyerInviteResponse,
  CreateWholesaleBuyerInviteResponseFromJSON,
  CreateWholesaleBuyerInviteResponseToJSON,
  CreateWholesaleBuyerRemoveRequest,
  CreateWholesaleBuyerRemoveRequestFromJSON,
  CreateWholesaleBuyerRemoveRequestToJSON,
  CreateWholesaleBuyerRemoveResponse,
  CreateWholesaleBuyerRemoveResponseFromJSON,
  CreateWholesaleBuyerRemoveResponseToJSON,
  CreateWholesaleCatalogAccessResendResponse,
  CreateWholesaleCatalogAccessResendResponseFromJSON,
  CreateWholesaleCatalogAccessResendResponseToJSON,
  CreateWholesaleCatalogItemRequest,
  CreateWholesaleCatalogItemRequestFromJSON,
  CreateWholesaleCatalogItemRequestToJSON,
  CreateWholesaleCatalogItemResponse,
  CreateWholesaleCatalogItemResponseFromJSON,
  CreateWholesaleCatalogItemResponseToJSON,
  CreateWholesaleCatalogRequest,
  CreateWholesaleCatalogRequestFromJSON,
  CreateWholesaleCatalogRequestToJSON,
  CreateWholesaleCatalogResponse,
  CreateWholesaleCatalogResponseFromJSON,
  CreateWholesaleCatalogResponseToJSON,
  CreateWholesaleDropReleaseResponse,
  CreateWholesaleDropReleaseResponseFromJSON,
  CreateWholesaleDropReleaseResponseToJSON,
  CreateWholesaleDropRequest,
  CreateWholesaleDropRequestFromJSON,
  CreateWholesaleDropRequestToJSON,
  CreateWholesaleDropResponse,
  CreateWholesaleDropResponseFromJSON,
  CreateWholesaleDropResponseToJSON,
  CreateWholesaleFreightRequestAnswerRequest,
  CreateWholesaleFreightRequestAnswerRequestFromJSON,
  CreateWholesaleFreightRequestAnswerRequestToJSON,
  CreateWholesaleFreightRequestAnswerResponse,
  CreateWholesaleFreightRequestAnswerResponseFromJSON,
  CreateWholesaleFreightRequestAnswerResponseToJSON,
  CreateWholesaleGroupMemberResponse,
  CreateWholesaleGroupMemberResponseFromJSON,
  CreateWholesaleGroupMemberResponseToJSON,
  CreateWholesaleGroupRequest,
  CreateWholesaleGroupRequestFromJSON,
  CreateWholesaleGroupRequestToJSON,
  CreateWholesaleGroupResponse,
  CreateWholesaleGroupResponseFromJSON,
  CreateWholesaleGroupResponseToJSON,
  CreateWholesaleInvoiceCreditNoteRequest,
  CreateWholesaleInvoiceCreditNoteRequestFromJSON,
  CreateWholesaleInvoiceCreditNoteRequestToJSON,
  CreateWholesaleInvoiceCreditNoteResponse,
  CreateWholesaleInvoiceCreditNoteResponseFromJSON,
  CreateWholesaleInvoiceCreditNoteResponseToJSON,
  CreateWholesaleInvoiceMarkPaidRequest,
  CreateWholesaleInvoiceMarkPaidRequestFromJSON,
  CreateWholesaleInvoiceMarkPaidRequestToJSON,
  CreateWholesaleInvoiceSendResponse,
  CreateWholesaleInvoiceSendResponseFromJSON,
  CreateWholesaleInvoiceSendResponseToJSON,
  CreateWholesaleProfileShipsFromValidateRequest,
  CreateWholesaleProfileShipsFromValidateRequestFromJSON,
  CreateWholesaleProfileShipsFromValidateRequestToJSON,
  CreateWholesaleProfileShipsFromValidateResponse,
  CreateWholesaleProfileShipsFromValidateResponseFromJSON,
  CreateWholesaleProfileShipsFromValidateResponseToJSON,
  CreateWholesaleQuoteAnswerRequest,
  CreateWholesaleQuoteAnswerRequestFromJSON,
  CreateWholesaleQuoteAnswerRequestToJSON,
  CreateWholesaleRequestDecideRequest,
  CreateWholesaleRequestDecideRequestFromJSON,
  CreateWholesaleRequestDecideRequestToJSON,
  CreateWholesaleRequestDecideResponse,
  CreateWholesaleRequestDecideResponseFromJSON,
  CreateWholesaleRequestDecideResponseToJSON,
  CreateWholesaleTierBulkRequest,
  CreateWholesaleTierBulkRequestFromJSON,
  CreateWholesaleTierBulkRequestToJSON,
  CreateWholesaleTierBulkResponse,
  CreateWholesaleTierBulkResponseFromJSON,
  CreateWholesaleTierBulkResponseToJSON,
  DeleteLiveClipResponse,
  DeleteLiveClipResponseFromJSON,
  DeleteLiveClipResponseToJSON,
  DeleteWholesaleCatalogAccessResponse,
  DeleteWholesaleCatalogAccessResponseFromJSON,
  DeleteWholesaleCatalogAccessResponseToJSON,
  GetWholesaleCatalogLineSheetResponse,
  GetWholesaleCatalogLineSheetResponseFromJSON,
  GetWholesaleCatalogLineSheetResponseToJSON,
  GetWholesaleCatalogShareResponse,
  GetWholesaleCatalogShareResponseFromJSON,
  GetWholesaleCatalogShareResponseToJSON,
  GetWholesaleCategoryResponse,
  GetWholesaleCategoryResponseFromJSON,
  GetWholesaleCategoryResponseToJSON,
  GetWholesaleDropResponse,
  GetWholesaleDropResponseFromJSON,
  GetWholesaleDropResponseToJSON,
  GetWholesaleOverviewResponse,
  GetWholesaleOverviewResponseFromJSON,
  GetWholesaleOverviewResponseToJSON,
  GetWholesaleProfileResponse,
  GetWholesaleProfileResponseFromJSON,
  GetWholesaleProfileResponseToJSON,
  GetWholesaleReserveResponse,
  GetWholesaleReserveResponseFromJSON,
  GetWholesaleReserveResponseToJSON,
  GetWholesaleTermPreviewResponse,
  GetWholesaleTermPreviewResponseFromJSON,
  GetWholesaleTermPreviewResponseToJSON,
  ListWholesaleBuyersResponse,
  ListWholesaleBuyersResponseFromJSON,
  ListWholesaleBuyersResponseToJSON,
  ListWholesaleCatalogItemsResponse,
  ListWholesaleCatalogItemsResponseFromJSON,
  ListWholesaleCatalogItemsResponseToJSON,
  ListWholesaleCatalogsResponse,
  ListWholesaleCatalogsResponseFromJSON,
  ListWholesaleCatalogsResponseToJSON,
  ListWholesaleDropsResponse,
  ListWholesaleDropsResponseFromJSON,
  ListWholesaleDropsResponseToJSON,
  ListWholesaleFreightRequestsResponse,
  ListWholesaleFreightRequestsResponseFromJSON,
  ListWholesaleFreightRequestsResponseToJSON,
  ListWholesaleGroupsResponse,
  ListWholesaleGroupsResponseFromJSON,
  ListWholesaleGroupsResponseToJSON,
  ListWholesaleInvoicesResponse,
  ListWholesaleInvoicesResponseFromJSON,
  ListWholesaleInvoicesResponseToJSON,
  ListWholesaleOrdersResponse,
  ListWholesaleOrdersResponseFromJSON,
  ListWholesaleOrdersResponseToJSON,
  ListWholesaleQuotesResponse,
  ListWholesaleQuotesResponseFromJSON,
  ListWholesaleQuotesResponseToJSON,
  ListWholesaleRequestsResponse,
  ListWholesaleRequestsResponseFromJSON,
  ListWholesaleRequestsResponseToJSON,
  ListWholesaleSetupStepsResponse,
  ListWholesaleSetupStepsResponseFromJSON,
  ListWholesaleSetupStepsResponseToJSON,
  NoteRequest,
  NoteRequestFromJSON,
  NoteRequestToJSON,
  ReasonRequest2,
  ReasonRequest2FromJSON,
  ReasonRequest2ToJSON,
  UpdateWholesaleBuyerTermRequest,
  UpdateWholesaleBuyerTermRequestFromJSON,
  UpdateWholesaleBuyerTermRequestToJSON,
  UpdateWholesaleBuyerTermResponse,
  UpdateWholesaleBuyerTermResponseFromJSON,
  UpdateWholesaleBuyerTermResponseToJSON,
  UpdateWholesaleCatalogItemByPlatformListingIdRequest,
  UpdateWholesaleCatalogItemByPlatformListingIdRequestFromJSON,
  UpdateWholesaleCatalogItemByPlatformListingIdRequestToJSON,
  UpdateWholesaleCatalogItemRequest,
  UpdateWholesaleCatalogItemRequestFromJSON,
  UpdateWholesaleCatalogItemRequestToJSON,
  UpdateWholesaleCatalogItemResponse,
  UpdateWholesaleCatalogItemResponseFromJSON,
  UpdateWholesaleCatalogItemResponseToJSON,
  UpdateWholesaleCatalogRequest,
  UpdateWholesaleCatalogRequestFromJSON,
  UpdateWholesaleCatalogRequestToJSON,
  UpdateWholesaleDropRequest,
  UpdateWholesaleDropRequestFromJSON,
  UpdateWholesaleDropRequestToJSON,
  UpdateWholesaleGroupRequest,
  UpdateWholesaleGroupRequestFromJSON,
  UpdateWholesaleGroupRequestToJSON,
  UpdateWholesaleListingTierRequest,
  UpdateWholesaleListingTierRequestFromJSON,
  UpdateWholesaleListingTierRequestToJSON,
  UpdateWholesaleListingTierResponse,
  UpdateWholesaleListingTierResponseFromJSON,
  UpdateWholesaleListingTierResponseToJSON,
  UpdateWholesaleProfileRequest,
  UpdateWholesaleProfileRequestFromJSON,
  UpdateWholesaleProfileRequestToJSON,
  UpdateWholesaleProfileResponse,
  UpdateWholesaleProfileResponseFromJSON,
  UpdateWholesaleProfileResponseToJSON,
  UpdateWholesaleReserveRequest,
  UpdateWholesaleReserveRequestFromJSON,
  UpdateWholesaleReserveRequestToJSON,
  WholesaleInvoiceResponse,
  WholesaleInvoiceResponseFromJSON,
  WholesaleInvoiceResponseToJSON,
  WholesaleQuoteResponse,
  WholesaleQuoteResponseFromJSON,
  WholesaleQuoteResponseToJSON,
} from '../models/index.ts';

export interface CreateWholesaleBuyerInviteOperationRequest {
  createWholesaleBuyerInviteRequest?: CreateWholesaleBuyerInviteRequest;
}

export interface CreateWholesaleBuyerRemoveOperationRequest {
  createWholesaleBuyerRemoveRequest?: CreateWholesaleBuyerRemoveRequest;
}

export interface CreateWholesaleCatalogOperationRequest {
  createWholesaleCatalogRequest?: CreateWholesaleCatalogRequest;
}

export interface CreateWholesaleCatalogAccessResendRequest {
  id: string;
  grantId: string;
}

export interface CreateWholesaleCatalogItemOperationRequest {
  id: string;
  createWholesaleCatalogItemRequest?: CreateWholesaleCatalogItemRequest;
}

export interface CreateWholesaleDropOperationRequest {
  createWholesaleDropRequest?: CreateWholesaleDropRequest;
}

export interface CreateWholesaleDropReleaseRequest {
  id: string;
}

export interface CreateWholesaleFreightRequestAnswerOperationRequest {
  id: string;
  createWholesaleFreightRequestAnswerRequest?: CreateWholesaleFreightRequestAnswerRequest;
}

export interface CreateWholesaleGroupOperationRequest {
  createWholesaleGroupRequest?: CreateWholesaleGroupRequest;
}

export interface CreateWholesaleGroupMemberRequest {
  id: string;
  createWholesaleBuyerRemoveRequest?: CreateWholesaleBuyerRemoveRequest;
}

export interface CreateWholesaleInvoiceCreditNoteOperationRequest {
  id: string;
  createWholesaleInvoiceCreditNoteRequest?: CreateWholesaleInvoiceCreditNoteRequest;
}

export interface CreateWholesaleInvoiceLateFeeRequest {
  id: string;
}

export interface CreateWholesaleInvoiceMarkPaidOperationRequest {
  id: string;
  createWholesaleInvoiceMarkPaidRequest?: CreateWholesaleInvoiceMarkPaidRequest;
}

export interface CreateWholesaleInvoiceSendRequest {
  id: string;
}

export interface CreateWholesaleInvoiceVoidRequest {
  id: string;
}

export interface CreateWholesaleInvoiceWriteOffRequest {
  id: string;
  noteRequest?: NoteRequest;
}

export interface CreateWholesaleProfileShipsFromValidateOperationRequest {
  createWholesaleProfileShipsFromValidateRequest?: CreateWholesaleProfileShipsFromValidateRequest;
}

export interface CreateWholesaleQuoteAnswerOperationRequest {
  id: string;
  createWholesaleQuoteAnswerRequest?: CreateWholesaleQuoteAnswerRequest;
}

export interface CreateWholesaleQuoteDeclineRequest {
  id: string;
  reasonRequest2?: ReasonRequest2;
}

export interface CreateWholesaleRequestDecideOperationRequest {
  id: string;
  createWholesaleRequestDecideRequest?: CreateWholesaleRequestDecideRequest;
}

export interface CreateWholesaleTierBulkOperationRequest {
  createWholesaleTierBulkRequest?: CreateWholesaleTierBulkRequest;
}

export interface DeleteWholesaleBuyerTermRequest {
  buyerUserId: string;
}

export interface DeleteWholesaleCatalogRequest {
  id: string;
}

export interface DeleteWholesaleCatalogAccessRequest {
  id: string;
  grantId: string;
}

export interface DeleteWholesaleCatalogItemRequest {
  id: string;
  platformListingId: string;
}

export interface DeleteWholesaleGroupRequest {
  id: string;
}

export interface DeleteWholesaleGroupMemberRequest {
  id: string;
  buyerUserId: string;
}

export interface GetWholesaleCatalogLineSheetRequest {
  id: string;
}

export interface GetWholesaleCatalogShareRequest {
  id: string;
}

export interface GetWholesaleDropRequest {
  id: string;
}

export interface GetWholesaleInvoiceRequest {
  id: string;
}

export interface GetWholesaleQuoteRequest {
  id: string;
}

export interface GetWholesaleReserveRequest {
  inventoryItemId: string;
}

export interface GetWholesaleTermPreviewRequest {
  catalogId?: string;
  platformListingId?: string;
  storefrontId?: string;
}

export interface ListWholesaleCatalogItemsRequest {
  id: string;
}

export interface ListWholesaleDropsRequest {
  status?: ListWholesaleDropsStatusEnum;
}

export interface ListWholesaleInvoicesRequest {
  status?: ListWholesaleInvoicesStatusEnum;
  buyerUserId?: string;
  limit?: number;
}

export interface ListWholesaleQuotesRequest {
  status?: ListWholesaleQuotesStatusEnum;
}

export interface UpdateWholesaleBuyerTermOperationRequest {
  buyerUserId: string;
  updateWholesaleBuyerTermRequest?: UpdateWholesaleBuyerTermRequest;
}

export interface UpdateWholesaleCatalogOperationRequest {
  id: string;
  updateWholesaleCatalogRequest?: UpdateWholesaleCatalogRequest;
}

export interface UpdateWholesaleCatalogItemOperationRequest {
  id: string;
  updateWholesaleCatalogItemRequest?: UpdateWholesaleCatalogItemRequest;
}

export interface UpdateWholesaleCatalogItemByPlatformListingIdOperationRequest {
  id: string;
  platformListingId: string;
  updateWholesaleCatalogItemByPlatformListingIdRequest?: UpdateWholesaleCatalogItemByPlatformListingIdRequest;
}

export interface UpdateWholesaleCatalogItemOrderRequest {
  id: string;
  createSponsoredAdBoostRemoveRequest?: CreateSponsoredAdBoostRemoveRequest;
}

export interface UpdateWholesaleDropOperationRequest {
  id: string;
  updateWholesaleDropRequest?: UpdateWholesaleDropRequest;
}

export interface UpdateWholesaleGroupOperationRequest {
  id: string;
  updateWholesaleGroupRequest?: UpdateWholesaleGroupRequest;
}

export interface UpdateWholesaleListingTierOperationRequest {
  platformListingId: string;
  updateWholesaleListingTierRequest?: UpdateWholesaleListingTierRequest;
}

export interface UpdateWholesaleProfileOperationRequest {
  updateWholesaleProfileRequest?: UpdateWholesaleProfileRequest;
}

export interface UpdateWholesaleReserveOperationRequest {
  inventoryItemId: string;
  updateWholesaleReserveRequest?: UpdateWholesaleReserveRequest;
}

export class WholesaleApi extends runtime.BaseAPI {

  /**
   * Invite a buyer by email to one or more of your catalogs. Binds to their account now if they have one, or when they sign up.
   */
  async createWholesaleBuyerInviteRaw(requestParameters: CreateWholesaleBuyerInviteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleBuyerInviteResponse>> {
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
      path: `/v1/wholesale/buyers/invite`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleBuyerInviteRequestToJSON(requestParameters.createWholesaleBuyerInviteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleBuyerInviteResponseFromJSON(jsonValue));
  }

  /**
   * Invite a buyer by email to one or more of your catalogs. Binds to their account now if they have one, or when they sign up.
   */
  async createWholesaleBuyerInvite(requestParameters: CreateWholesaleBuyerInviteOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWholesaleBuyerInviteResponse> {
    const response = await this.createWholesaleBuyerInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revoke every catalog grant a buyer (or invited email) has with you. Their terms and invoices are kept.
   */
  async createWholesaleBuyerRemoveRaw(requestParameters: CreateWholesaleBuyerRemoveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleBuyerRemoveResponse>> {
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
      path: `/v1/wholesale/buyers/remove`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleBuyerRemoveRequestToJSON(requestParameters.createWholesaleBuyerRemoveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleBuyerRemoveResponseFromJSON(jsonValue));
  }

  /**
   * Revoke every catalog grant a buyer (or invited email) has with you. Their terms and invoices are kept.
   */
  async createWholesaleBuyerRemove(requestParameters: CreateWholesaleBuyerRemoveOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWholesaleBuyerRemoveResponse> {
    const response = await this.createWholesaleBuyerRemoveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a catalog. visibility public | public_prices_private (prices for approved buyers) | private_discoverable (listed, opened on approval) | link (anyone with the URL) | invite (named buyers only; \"private\" is accepted as invite); autoApprove never | verified | all; the cascade terms (minOrderQuantity, casePack, leadTimeDays, verifiedOnly, priceVisibility, maxPerOrder, backorder, restockEta, preset ids) default every item; listed advertises a public catalog in the wholesale directory (never its prices).
   */
  async createWholesaleCatalogRaw(requestParameters: CreateWholesaleCatalogOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleCatalogResponse>> {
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
      path: `/v1/wholesale/catalogs`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleCatalogRequestToJSON(requestParameters.createWholesaleCatalogRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleCatalogResponseFromJSON(jsonValue));
  }

  /**
   * Create a catalog. visibility public | public_prices_private (prices for approved buyers) | private_discoverable (listed, opened on approval) | link (anyone with the URL) | invite (named buyers only; \"private\" is accepted as invite); autoApprove never | verified | all; the cascade terms (minOrderQuantity, casePack, leadTimeDays, verifiedOnly, priceVisibility, maxPerOrder, backorder, restockEta, preset ids) default every item; listed advertises a public catalog in the wholesale directory (never its prices).
   */
  async createWholesaleCatalog(requestParameters: CreateWholesaleCatalogOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWholesaleCatalogResponse> {
    const response = await this.createWholesaleCatalogRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Email a pending catalog invite again (an invited address with no Crossly account yet). One send per invite every 15 minutes: 429 with Retry-After inside that window. grantId is the catalogs[].grantId of GET /wholesale/buyers. Uses the X-Storefront-Id store.
   */
  async createWholesaleCatalogAccessResendRaw(requestParameters: CreateWholesaleCatalogAccessResendRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleCatalogAccessResendResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleCatalogAccessResend.');
    }

    if (requestParameters.grantId === null || requestParameters.grantId === undefined) {
      throw new runtime.RequiredError('grantId','Required parameter requestParameters.grantId was null or undefined when calling createWholesaleCatalogAccessResend.');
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
      path: `/v1/wholesale/catalogs/{id}/access/{grantId}/resend`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"grantId"}}`, encodeURIComponent(String(requestParameters.grantId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleCatalogAccessResendResponseFromJSON(jsonValue));
  }

  /**
   * Email a pending catalog invite again (an invited address with no Crossly account yet). One send per invite every 15 minutes: 429 with Retry-After inside that window. grantId is the catalogs[].grantId of GET /wholesale/buyers. Uses the X-Storefront-Id store.
   */
  async createWholesaleCatalogAccessResend(requestParameters: CreateWholesaleCatalogAccessResendRequest, initOverrides?: RequestInit): Promise<CreateWholesaleCatalogAccessResendResponse> {
    const response = await this.createWholesaleCatalogAccessResendRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add your Crossly listings to a catalog (up to 500), each with an optional wholesalePriceCents, minOrderQuantity and casePack. Items already in the catalog have their terms updated.
   */
  async createWholesaleCatalogItemRaw(requestParameters: CreateWholesaleCatalogItemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleCatalogItemResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleCatalogItem.');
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
      path: `/v1/wholesale/catalogs/{id}/items`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleCatalogItemRequestToJSON(requestParameters.createWholesaleCatalogItemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleCatalogItemResponseFromJSON(jsonValue));
  }

  /**
   * Add your Crossly listings to a catalog (up to 500), each with an optional wholesalePriceCents, minOrderQuantity and casePack. Items already in the catalog have their terms updated.
   */
  async createWholesaleCatalogItem(requestParameters: CreateWholesaleCatalogItemOperationRequest, initOverrides?: RequestInit): Promise<CreateWholesaleCatalogItemResponse> {
    const response = await this.createWholesaleCatalogItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a draft trade drop: name, dropAt (ISO; when it opens), audience trade|catalog (+ audienceCatalogId), kind release|prebook. A pre-book needs depositBps (100-9900) and shipBy (YYYY-MM-DD), and takes balanceNetDays (0-90) for the balance invoice. listingIds are your listing ids, each on Crossly. A pre-book makes its listings pre-orders, so buyers pay the deposit at checkout. Schedule it with PATCH status \"scheduled\".
   */
  async createWholesaleDropRaw(requestParameters: CreateWholesaleDropOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleDropResponse>> {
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
      path: `/v1/wholesale/drops`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleDropRequestToJSON(requestParameters.createWholesaleDropRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleDropResponseFromJSON(jsonValue));
  }

  /**
   * Create a draft trade drop: name, dropAt (ISO; when it opens), audience trade|catalog (+ audienceCatalogId), kind release|prebook. A pre-book needs depositBps (100-9900) and shipBy (YYYY-MM-DD), and takes balanceNetDays (0-90) for the balance invoice. listingIds are your listing ids, each on Crossly. A pre-book makes its listings pre-orders, so buyers pay the deposit at checkout. Schedule it with PATCH status \"scheduled\".
   */
  async createWholesaleDrop(requestParameters: CreateWholesaleDropOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWholesaleDropResponse> {
    const response = await this.createWholesaleDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Release a live pre-book: every reserved balance becomes an invoice on account to its buyer (due in the drop balanceNetDays), emailed, and the drop ends. Safe to retry: only balances not yet invoiced are invoiced. Returns { invoiced, balanceCents, invoiceIds }.
   */
  async createWholesaleDropReleaseRaw(requestParameters: CreateWholesaleDropReleaseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleDropReleaseResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleDropRelease.');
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
      path: `/v1/wholesale/drops/{id}/release`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleDropReleaseResponseFromJSON(jsonValue));
  }

  /**
   * Release a live pre-book: every reserved balance becomes an invoice on account to its buyer (due in the drop balanceNetDays), emailed, and the drop ends. Safe to retry: only balances not yet invoiced are invoiced. Returns { invoiced, balanceCents, invoiceIds }.
   */
  async createWholesaleDropRelease(requestParameters: CreateWholesaleDropReleaseRequest, initOverrides?: RequestInit): Promise<CreateWholesaleDropReleaseResponse> {
    const response = await this.createWholesaleDropReleaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Answer an open freight request with a figure in CENTS (and an optional note).
   */
  async createWholesaleFreightRequestAnswerRaw(requestParameters: CreateWholesaleFreightRequestAnswerOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleFreightRequestAnswerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleFreightRequestAnswer.');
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
      path: `/v1/wholesale/freight-requests/{id}/answer`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleFreightRequestAnswerRequestToJSON(requestParameters.createWholesaleFreightRequestAnswerRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleFreightRequestAnswerResponseFromJSON(jsonValue));
  }

  /**
   * Answer an open freight request with a figure in CENTS (and an optional note).
   */
  async createWholesaleFreightRequestAnswer(requestParameters: CreateWholesaleFreightRequestAnswerOperationRequest, initOverrides?: RequestInit): Promise<CreateWholesaleFreightRequestAnswerResponse> {
    const response = await this.createWholesaleFreightRequestAnswerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a customer group with a discount in basis points (up to 9000). A buyer in several groups gets the best rate, never a stacked one.
   */
  async createWholesaleGroupRaw(requestParameters: CreateWholesaleGroupOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleGroupResponse>> {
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
      path: `/v1/wholesale/groups`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleGroupRequestToJSON(requestParameters.createWholesaleGroupRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleGroupResponseFromJSON(jsonValue));
  }

  /**
   * Create a customer group with a discount in basis points (up to 9000). A buyer in several groups gets the best rate, never a stacked one.
   */
  async createWholesaleGroup(requestParameters: CreateWholesaleGroupOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWholesaleGroupResponse> {
    const response = await this.createWholesaleGroupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a buyer to a group by account id or by the email of an existing Crossly account.
   */
  async createWholesaleGroupMemberRaw(requestParameters: CreateWholesaleGroupMemberRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleGroupMemberResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleGroupMember.');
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
      path: `/v1/wholesale/groups/{id}/members`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleBuyerRemoveRequestToJSON(requestParameters.createWholesaleBuyerRemoveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleGroupMemberResponseFromJSON(jsonValue));
  }

  /**
   * Add a buyer to a group by account id or by the email of an existing Crossly account.
   */
  async createWholesaleGroupMember(requestParameters: CreateWholesaleGroupMemberRequest, initOverrides?: RequestInit): Promise<CreateWholesaleGroupMemberResponse> {
    const response = await this.createWholesaleGroupMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Issue a credit note on an on-account invoice (short shipment, damaged, pricing error, returned, goodwill, other): at most the balance due. Numbered <invoice>-CN<n>; settling the rest closes the invoice paid. Not a refund.
   */
  async createWholesaleInvoiceCreditNoteRaw(requestParameters: CreateWholesaleInvoiceCreditNoteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleInvoiceCreditNoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleInvoiceCreditNote.');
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
      path: `/v1/wholesale/invoices/{id}/credit-notes`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleInvoiceCreditNoteRequestToJSON(requestParameters.createWholesaleInvoiceCreditNoteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleInvoiceCreditNoteResponseFromJSON(jsonValue));
  }

  /**
   * Issue a credit note on an on-account invoice (short shipment, damaged, pricing error, returned, goodwill, other): at most the balance due. Numbered <invoice>-CN<n>; settling the rest closes the invoice paid. Not a refund.
   */
  async createWholesaleInvoiceCreditNote(requestParameters: CreateWholesaleInvoiceCreditNoteOperationRequest, initOverrides?: RequestInit): Promise<CreateWholesaleInvoiceCreditNoteResponse> {
    const response = await this.createWholesaleInvoiceCreditNoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add your late fee (invoice settings lateFeeBps) to an invoice by hand, once. The hourly sweep adds it automatically when an invoice goes overdue.
   */
  async createWholesaleInvoiceLateFeeRaw(requestParameters: CreateWholesaleInvoiceLateFeeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WholesaleInvoiceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleInvoiceLateFee.');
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
      path: `/v1/wholesale/invoices/{id}/late-fee`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WholesaleInvoiceResponseFromJSON(jsonValue));
  }

  /**
   * Add your late fee (invoice settings lateFeeBps) to an invoice by hand, once. The hourly sweep adds it automatically when an invoice goes overdue.
   */
  async createWholesaleInvoiceLateFee(requestParameters: CreateWholesaleInvoiceLateFeeRequest, initOverrides?: RequestInit): Promise<WholesaleInvoiceResponse> {
    const response = await this.createWholesaleInvoiceLateFeeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Record a payment the buyer made to you directly: method ach | check | wire | card | other, a reference, and amountCents (omit for the whole balance). When the invoice is settled, Crossly\'s fee and the tax it remits are charged to your billing card.
   */
  async createWholesaleInvoiceMarkPaidRaw(requestParameters: CreateWholesaleInvoiceMarkPaidOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WholesaleInvoiceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleInvoiceMarkPaid.');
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
      path: `/v1/wholesale/invoices/{id}/mark-paid`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleInvoiceMarkPaidRequestToJSON(requestParameters.createWholesaleInvoiceMarkPaidRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WholesaleInvoiceResponseFromJSON(jsonValue));
  }

  /**
   * Record a payment the buyer made to you directly: method ach | check | wire | card | other, a reference, and amountCents (omit for the whole balance). When the invoice is settled, Crossly\'s fee and the tax it remits are charged to your billing card.
   */
  async createWholesaleInvoiceMarkPaid(requestParameters: CreateWholesaleInvoiceMarkPaidOperationRequest, initOverrides?: RequestInit): Promise<WholesaleInvoiceResponse> {
    const response = await this.createWholesaleInvoiceMarkPaidRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Email the invoice to the buyer again (an overdue one goes as an overdue notice), with the link to pay it.
   */
  async createWholesaleInvoiceSendRaw(requestParameters: CreateWholesaleInvoiceSendRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleInvoiceSendResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleInvoiceSend.');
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
      path: `/v1/wholesale/invoices/{id}/send`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleInvoiceSendResponseFromJSON(jsonValue));
  }

  /**
   * Email the invoice to the buyer again (an overdue one goes as an overdue notice), with the link to pay it.
   */
  async createWholesaleInvoiceSend(requestParameters: CreateWholesaleInvoiceSendRequest, initOverrides?: RequestInit): Promise<CreateWholesaleInvoiceSendResponse> {
    const response = await this.createWholesaleInvoiceSendRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Void an invoice nobody has paid anything on (e.g. the order was cancelled). It stops counting against the buyer\'s credit limit.
   */
  async createWholesaleInvoiceVoidRaw(requestParameters: CreateWholesaleInvoiceVoidRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WholesaleInvoiceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleInvoiceVoid.');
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
      path: `/v1/wholesale/invoices/{id}/void`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WholesaleInvoiceResponseFromJSON(jsonValue));
  }

  /**
   * Void an invoice nobody has paid anything on (e.g. the order was cancelled). It stops counting against the buyer\'s credit limit.
   */
  async createWholesaleInvoiceVoid(requestParameters: CreateWholesaleInvoiceVoidRequest, initOverrides?: RequestInit): Promise<WholesaleInvoiceResponse> {
    const response = await this.createWholesaleInvoiceVoidRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Write off what is left on an invoice (bad debt): it closes as written_off and stops counting against the buyer\'s credit.
   */
  async createWholesaleInvoiceWriteOffRaw(requestParameters: CreateWholesaleInvoiceWriteOffRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WholesaleInvoiceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleInvoiceWriteOff.');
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
      path: `/v1/wholesale/invoices/{id}/write-off`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: NoteRequestToJSON(requestParameters.noteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WholesaleInvoiceResponseFromJSON(jsonValue));
  }

  /**
   * Write off what is left on an invoice (bad debt): it closes as written_off and stops counting against the buyer\'s credit.
   */
  async createWholesaleInvoiceWriteOff(requestParameters: CreateWholesaleInvoiceWriteOffRequest, initOverrides?: RequestInit): Promise<WholesaleInvoiceResponse> {
    const response = await this.createWholesaleInvoiceWriteOffRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check a ships-from origin ({ postalCode, country, city?, region? }) with the shipping validator without saving it. 400 invalid_ships_from with the issues; 422 for an embargoed origin.
   */
  async createWholesaleProfileShipsFromValidateRaw(requestParameters: CreateWholesaleProfileShipsFromValidateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleProfileShipsFromValidateResponse>> {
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
      path: `/v1/wholesale/profile/ships-from/validate`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleProfileShipsFromValidateRequestToJSON(requestParameters.createWholesaleProfileShipsFromValidateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleProfileShipsFromValidateResponseFromJSON(jsonValue));
  }

  /**
   * Check a ships-from origin ({ postalCode, country, city?, region? }) with the shipping validator without saving it. 400 invalid_ships_from with the issues; 422 for an embargoed origin.
   */
  async createWholesaleProfileShipsFromValidate(requestParameters: CreateWholesaleProfileShipsFromValidateOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWholesaleProfileShipsFromValidateResponse> {
    const response = await this.createWholesaleProfileShipsFromValidateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Answer (or revise) a quote: a unit price in CENTS per item you quote, an expiresAt (ISO, at most 90 days out) and an optional note. Items left out are not quoted. The buyer is notified and can accept until expiry.
   */
  async createWholesaleQuoteAnswerRaw(requestParameters: CreateWholesaleQuoteAnswerOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WholesaleQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleQuoteAnswer.');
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
      path: `/v1/wholesale/quotes/{id}/answer`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleQuoteAnswerRequestToJSON(requestParameters.createWholesaleQuoteAnswerRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WholesaleQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Answer (or revise) a quote: a unit price in CENTS per item you quote, an expiresAt (ISO, at most 90 days out) and an optional note. Items left out are not quoted. The buyer is notified and can accept until expiry.
   */
  async createWholesaleQuoteAnswer(requestParameters: CreateWholesaleQuoteAnswerOperationRequest, initOverrides?: RequestInit): Promise<WholesaleQuoteResponse> {
    const response = await this.createWholesaleQuoteAnswerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decline a quote request, with an optional reason the buyer sees.
   */
  async createWholesaleQuoteDeclineRaw(requestParameters: CreateWholesaleQuoteDeclineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WholesaleQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleQuoteDecline.');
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
      path: `/v1/wholesale/quotes/{id}/decline`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: ReasonRequest2ToJSON(requestParameters.reasonRequest2),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WholesaleQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Decline a quote request, with an optional reason the buyer sees.
   */
  async createWholesaleQuoteDecline(requestParameters: CreateWholesaleQuoteDeclineRequest, initOverrides?: RequestInit): Promise<WholesaleQuoteResponse> {
    const response = await this.createWholesaleQuoteDeclineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Approve (grants access to that catalog; optional groupId adds the buyer to a customer group) or decline (optional reason) an access request.
   */
  async createWholesaleRequestDecideRaw(requestParameters: CreateWholesaleRequestDecideOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleRequestDecideResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWholesaleRequestDecide.');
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
      path: `/v1/wholesale/requests/{id}/decide`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleRequestDecideRequestToJSON(requestParameters.createWholesaleRequestDecideRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleRequestDecideResponseFromJSON(jsonValue));
  }

  /**
   * Approve (grants access to that catalog; optional groupId adds the buyer to a customer group) or decline (optional reason) an access request.
   */
  async createWholesaleRequestDecide(requestParameters: CreateWholesaleRequestDecideOperationRequest, initOverrides?: RequestInit): Promise<CreateWholesaleRequestDecideResponse> {
    const response = await this.createWholesaleRequestDecideRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One ladder for many listings: breaks as [{ minQuantity, discountBps }] off each listing\'s own price. Returns how many were updated and which were skipped and why.
   */
  async createWholesaleTierBulkRaw(requestParameters: CreateWholesaleTierBulkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleTierBulkResponse>> {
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
      path: `/v1/wholesale/tiers/bulk`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWholesaleTierBulkRequestToJSON(requestParameters.createWholesaleTierBulkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleTierBulkResponseFromJSON(jsonValue));
  }

  /**
   * One ladder for many listings: breaks as [{ minQuantity, discountBps }] off each listing\'s own price. Returns how many were updated and which were skipped and why.
   */
  async createWholesaleTierBulk(requestParameters: CreateWholesaleTierBulkOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateWholesaleTierBulkResponse> {
    const response = await this.createWholesaleTierBulkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Switch a buyer\'s account terms off. Invoices already issued are unaffected.
   */
  async deleteWholesaleBuyerTermRaw(requestParameters: DeleteWholesaleBuyerTermRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.buyerUserId === null || requestParameters.buyerUserId === undefined) {
      throw new runtime.RequiredError('buyerUserId','Required parameter requestParameters.buyerUserId was null or undefined when calling deleteWholesaleBuyerTerm.');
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
      path: `/v1/wholesale/buyers/{buyerUserId}/terms`.replace(`{${"buyerUserId"}}`, encodeURIComponent(String(requestParameters.buyerUserId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Switch a buyer\'s account terms off. Invoices already issued are unaffected.
   */
  async deleteWholesaleBuyerTerm(requestParameters: DeleteWholesaleBuyerTermRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteWholesaleBuyerTermRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a catalog with its items, grants and access requests. Orders and invoices are untouched.
   */
  async deleteWholesaleCatalogRaw(requestParameters: DeleteWholesaleCatalogRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWholesaleCatalog.');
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
      path: `/v1/wholesale/catalogs/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Delete a catalog with its items, grants and access requests. Orders and invoices are untouched.
   */
  async deleteWholesaleCatalog(requestParameters: DeleteWholesaleCatalogRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteWholesaleCatalogRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revoke one buyer\'s (or invited address\'s) access to this ONE catalog; their other catalogs, terms, groups and invoices are kept. /wholesale/buyers/remove revokes every catalog. Uses the X-Storefront-Id store.
   */
  async deleteWholesaleCatalogAccessRaw(requestParameters: DeleteWholesaleCatalogAccessRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWholesaleCatalogAccessResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWholesaleCatalogAccess.');
    }

    if (requestParameters.grantId === null || requestParameters.grantId === undefined) {
      throw new runtime.RequiredError('grantId','Required parameter requestParameters.grantId was null or undefined when calling deleteWholesaleCatalogAccess.');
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
      path: `/v1/wholesale/catalogs/{id}/access/{grantId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"grantId"}}`, encodeURIComponent(String(requestParameters.grantId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWholesaleCatalogAccessResponseFromJSON(jsonValue));
  }

  /**
   * Revoke one buyer\'s (or invited address\'s) access to this ONE catalog; their other catalogs, terms, groups and invoices are kept. /wholesale/buyers/remove revokes every catalog. Uses the X-Storefront-Id store.
   */
  async deleteWholesaleCatalogAccess(requestParameters: DeleteWholesaleCatalogAccessRequest, initOverrides?: RequestInit): Promise<DeleteWholesaleCatalogAccessResponse> {
    const response = await this.deleteWholesaleCatalogAccessRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take an item out of a catalog. The listing itself is untouched.
   */
  async deleteWholesaleCatalogItemRaw(requestParameters: DeleteWholesaleCatalogItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWholesaleCatalogItem.');
    }

    if (requestParameters.platformListingId === null || requestParameters.platformListingId === undefined) {
      throw new runtime.RequiredError('platformListingId','Required parameter requestParameters.platformListingId was null or undefined when calling deleteWholesaleCatalogItem.');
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
      path: `/v1/wholesale/catalogs/{id}/items/{platformListingId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platformListingId"}}`, encodeURIComponent(String(requestParameters.platformListingId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Take an item out of a catalog. The listing itself is untouched.
   */
  async deleteWholesaleCatalogItem(requestParameters: DeleteWholesaleCatalogItemRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteWholesaleCatalogItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a customer group. Its members keep any other group or account rate.
   */
  async deleteWholesaleGroupRaw(requestParameters: DeleteWholesaleGroupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWholesaleGroup.');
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
      path: `/v1/wholesale/groups/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Delete a customer group. Its members keep any other group or account rate.
   */
  async deleteWholesaleGroup(requestParameters: DeleteWholesaleGroupRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteWholesaleGroupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a buyer out of a group.
   */
  async deleteWholesaleGroupMemberRaw(requestParameters: DeleteWholesaleGroupMemberRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWholesaleGroupMember.');
    }

    if (requestParameters.buyerUserId === null || requestParameters.buyerUserId === undefined) {
      throw new runtime.RequiredError('buyerUserId','Required parameter requestParameters.buyerUserId was null or undefined when calling deleteWholesaleGroupMember.');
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
      path: `/v1/wholesale/groups/{id}/members/{buyerUserId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"buyerUserId"}}`, encodeURIComponent(String(requestParameters.buyerUserId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Take a buyer out of a group.
   */
  async deleteWholesaleGroupMember(requestParameters: DeleteWholesaleGroupMemberRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteWholesaleGroupMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The catalog\'s line sheet: your company details and terms, then every item with retail and trade price, minimum, case pack and quantity breaks.
   */
  async getWholesaleCatalogLineSheetRaw(requestParameters: GetWholesaleCatalogLineSheetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWholesaleCatalogLineSheetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWholesaleCatalogLineSheet.');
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
      path: `/v1/wholesale/catalogs/{id}/line-sheet`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWholesaleCatalogLineSheetResponseFromJSON(jsonValue));
  }

  /**
   * The catalog\'s line sheet: your company details and terms, then every item with retail and trade price, minimum, case pack and quantity breaks.
   */
  async getWholesaleCatalogLineSheet(requestParameters: GetWholesaleCatalogLineSheetRequest, initOverrides?: RequestInit): Promise<GetWholesaleCatalogLineSheetResponse> {
    const response = await this.getWholesaleCatalogLineSheetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The catalog\'s buyer link (null until you have a shop username), to share or print as a QR code.
   */
  async getWholesaleCatalogShareRaw(requestParameters: GetWholesaleCatalogShareRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWholesaleCatalogShareResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWholesaleCatalogShare.');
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
      path: `/v1/wholesale/catalogs/{id}/share`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWholesaleCatalogShareResponseFromJSON(jsonValue));
  }

  /**
   * The catalog\'s buyer link (null until you have a shop username), to share or print as a QR code.
   */
  async getWholesaleCatalogShare(requestParameters: GetWholesaleCatalogShareRequest, initOverrides?: RequestInit): Promise<GetWholesaleCatalogShareResponse> {
    const response = await this.getWholesaleCatalogShareRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The wholesale category taxonomy (id, label, group). A catalog or trade profile takes up to 12 ids, or \"other:<words>\".
   */
  async getWholesaleCategoryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWholesaleCategoryResponse>> {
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
      path: `/v1/wholesale/categories`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWholesaleCategoryResponseFromJSON(jsonValue));
  }

  /**
   * The wholesale category taxonomy (id, label, group). A catalog or trade profile takes up to 12 ids, or \"other:<words>\".
   */
  async getWholesaleCategory(initOverrides?: RequestInit): Promise<GetWholesaleCategoryResponse> {
    const response = await this.getWholesaleCategoryRaw(initOverrides);
    return await response.value();
  }

  /**
   * One trade drop with its listings and, for a pre-book, every reservation: buyer, item, quantity, deposit, balance, status and the balance invoice once released.
   */
  async getWholesaleDropRaw(requestParameters: GetWholesaleDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWholesaleDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWholesaleDrop.');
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
      path: `/v1/wholesale/drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWholesaleDropResponseFromJSON(jsonValue));
  }

  /**
   * One trade drop with its listings and, for a pre-book, every reservation: buyer, item, quantity, deposit, balance, status and the balance invoice once released.
   */
  async getWholesaleDrop(requestParameters: GetWholesaleDropRequest, initOverrides?: RequestInit): Promise<GetWholesaleDropResponse> {
    const response = await this.getWholesaleDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One invoice with its lines, PO reference, payments and whether Crossly dues on it are collected.
   */
  async getWholesaleInvoiceRaw(requestParameters: GetWholesaleInvoiceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WholesaleInvoiceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWholesaleInvoice.');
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
      path: `/v1/wholesale/invoices/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WholesaleInvoiceResponseFromJSON(jsonValue));
  }

  /**
   * One invoice with its lines, PO reference, payments and whether Crossly dues on it are collected.
   */
  async getWholesaleInvoice(requestParameters: GetWholesaleInvoiceRequest, initOverrides?: RequestInit): Promise<WholesaleInvoiceResponse> {
    const response = await this.getWholesaleInvoiceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your wholesale store at a glance: the setup checklist, 30-day wholesale revenue, open orders, outstanding invoices, active buyers and pending access requests.
   */
  async getWholesaleOverviewRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWholesaleOverviewResponse>> {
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
      path: `/v1/wholesale/overview`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWholesaleOverviewResponseFromJSON(jsonValue));
  }

  /**
   * Your wholesale store at a glance: the setup checklist, 30-day wholesale revenue, open orders, outstanding invoices, active buyers and pending access requests.
   */
  async getWholesaleOverview(initOverrides?: RequestInit): Promise<GetWholesaleOverviewResponse> {
    const response = await this.getWholesaleOverviewRaw(initOverrides);
    return await response.value();
  }

  /**
   * A store\'s trade profile (X-Storefront-Id; default store when omitted): company, tagline, logo and banner, contact, ships-from origin, lead time, order minimums (opening, first order, reorder), the default MOQ / case pack / max per order / backorder / price visibility, return, payment and shipping preset ids, invoicing and its settings, buyer requirements and the directory defaults.
   */
  async getWholesaleProfileRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWholesaleProfileResponse>> {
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
      path: `/v1/wholesale/profile`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWholesaleProfileResponseFromJSON(jsonValue));
  }

  /**
   * A store\'s trade profile (X-Storefront-Id; default store when omitted): company, tagline, logo and banner, contact, ships-from origin, lead time, order minimums (opening, first order, reorder), the default MOQ / case pack / max per order / backorder / price visibility, return, payment and shipping preset ids, invoicing and its settings, buyer requirements and the directory defaults.
   */
  async getWholesaleProfile(initOverrides?: RequestInit): Promise<GetWholesaleProfileResponse> {
    const response = await this.getWholesaleProfileRaw(initOverrides);
    return await response.value();
  }

  /**
   * One quote request.
   */
  async getWholesaleQuoteRaw(requestParameters: GetWholesaleQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WholesaleQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWholesaleQuote.');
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
      path: `/v1/wholesale/quotes/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WholesaleQuoteResponseFromJSON(jsonValue));
  }

  /**
   * One quote request.
   */
  async getWholesaleQuote(requestParameters: GetWholesaleQuoteRequest, initOverrides?: RequestInit): Promise<WholesaleQuoteResponse> {
    const response = await this.getWholesaleQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * How many units of an inventory item are held back for wholesale, and what retail channels advertise.
   */
  async getWholesaleReserveRaw(requestParameters: GetWholesaleReserveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWholesaleReserveResponse>> {
    if (requestParameters.inventoryItemId === null || requestParameters.inventoryItemId === undefined) {
      throw new runtime.RequiredError('inventoryItemId','Required parameter requestParameters.inventoryItemId was null or undefined when calling getWholesaleReserve.');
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
      path: `/v1/wholesale/reserve/{inventoryItemId}`.replace(`{${"inventoryItemId"}}`, encodeURIComponent(String(requestParameters.inventoryItemId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWholesaleReserveResponseFromJSON(jsonValue));
  }

  /**
   * How many units of an inventory item are held back for wholesale, and what retail channels advertise.
   */
  async getWholesaleReserve(requestParameters: GetWholesaleReserveRequest, initOverrides?: RequestInit): Promise<GetWholesaleReserveResponse> {
    const response = await this.getWholesaleReserveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The trade terms that apply to a catalog item (?catalogId&platformListingId), a catalog (?catalogId) or the trade profile alone, each with its source (item, catalog, profile, default), plus the return, payment and shipping policies they resolve to.
   */
  async getWholesaleTermPreviewRaw(requestParameters: GetWholesaleTermPreviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWholesaleTermPreviewResponse>> {
    const queryParameters: any = {};

    if (requestParameters.catalogId !== undefined) {
      queryParameters['catalogId'] = requestParameters.catalogId;
    }

    if (requestParameters.platformListingId !== undefined) {
      queryParameters['platformListingId'] = requestParameters.platformListingId;
    }

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/wholesale/terms/preview`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWholesaleTermPreviewResponseFromJSON(jsonValue));
  }

  /**
   * The trade terms that apply to a catalog item (?catalogId&platformListingId), a catalog (?catalogId) or the trade profile alone, each with its source (item, catalog, profile, default), plus the return, payment and shipping policies they resolve to.
   */
  async getWholesaleTermPreview(requestParameters: GetWholesaleTermPreviewRequest = {}, initOverrides?: RequestInit): Promise<GetWholesaleTermPreviewResponse> {
    const response = await this.getWholesaleTermPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your trade buyers: catalogs they can open, customer groups, account terms, outstanding balance, wholesale spend, business verification and resale-certificate status (read-only — Crossly reviews those).
   */
  async listWholesaleBuyersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleBuyersResponse>> {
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
      path: `/v1/wholesale/buyers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleBuyersResponseFromJSON(jsonValue));
  }

  /**
   * Your trade buyers: catalogs they can open, customer groups, account terms, outstanding balance, wholesale spend, business verification and resale-certificate status (read-only — Crossly reviews those).
   */
  async listWholesaleBuyers(initOverrides?: RequestInit): Promise<ListWholesaleBuyersResponse> {
    const response = await this.listWholesaleBuyersRaw(initOverrides);
    return await response.value();
  }

  /**
   * A catalog\'s items in merchandising order, each with its retail price, trade price, minimum order quantity, case pack and quantity breaks.
   */
  async listWholesaleCatalogItemsRaw(requestParameters: ListWholesaleCatalogItemsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleCatalogItemsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listWholesaleCatalogItems.');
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
      path: `/v1/wholesale/catalogs/{id}/items`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleCatalogItemsResponseFromJSON(jsonValue));
  }

  /**
   * A catalog\'s items in merchandising order, each with its retail price, trade price, minimum order quantity, case pack and quantity breaks.
   */
  async listWholesaleCatalogItems(requestParameters: ListWholesaleCatalogItemsRequest, initOverrides?: RequestInit): Promise<ListWholesaleCatalogItemsResponse> {
    const response = await this.listWholesaleCatalogItemsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your wholesale catalogs with item, buyer-grant and pending-request counts.
   */
  async listWholesaleCatalogsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleCatalogsResponse>> {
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
      path: `/v1/wholesale/catalogs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleCatalogsResponseFromJSON(jsonValue));
  }

  /**
   * Your wholesale catalogs with item, buyer-grant and pending-request counts.
   */
  async listWholesaleCatalogs(initOverrides?: RequestInit): Promise<ListWholesaleCatalogsResponse> {
    const response = await this.listWholesaleCatalogsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your trade drops and pre-books: audience (trade = your approved trade buyers, catalog = whoever can open audienceCatalogId), kind (release | prebook), deposit, ship date, status, and for a pre-book its reservation totals (buyers, units, deposits taken, balances still to invoice).
   */
  async listWholesaleDropsRaw(requestParameters: ListWholesaleDropsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleDropsResponse>> {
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
      path: `/v1/wholesale/drops`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleDropsResponseFromJSON(jsonValue));
  }

  /**
   * Your trade drops and pre-books: audience (trade = your approved trade buyers, catalog = whoever can open audienceCatalogId), kind (release | prebook), deposit, ship date, status, and for a pre-book its reservation totals (buyers, units, deposits taken, balances still to invoice).
   */
  async listWholesaleDrops(requestParameters: ListWholesaleDropsRequest = {}, initOverrides?: RequestInit): Promise<ListWholesaleDropsResponse> {
    const response = await this.listWholesaleDropsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Freight (LTL) quote requests from buyers whose order is over your pallet threshold.
   */
  async listWholesaleFreightRequestsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleFreightRequestsResponse>> {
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
      path: `/v1/wholesale/freight-requests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleFreightRequestsResponseFromJSON(jsonValue));
  }

  /**
   * Freight (LTL) quote requests from buyers whose order is over your pallet threshold.
   */
  async listWholesaleFreightRequests(initOverrides?: RequestInit): Promise<ListWholesaleFreightRequestsResponse> {
    const response = await this.listWholesaleFreightRequestsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your customer groups with their discount and members.
   */
  async listWholesaleGroupsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleGroupsResponse>> {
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
      path: `/v1/wholesale/groups`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleGroupsResponseFromJSON(jsonValue));
  }

  /**
   * Your customer groups with their discount and members.
   */
  async listWholesaleGroups(initOverrides?: RequestInit): Promise<ListWholesaleGroupsResponse> {
    const response = await this.listWholesaleGroupsRaw(initOverrides);
    return await response.value();
  }

  /**
   * On-account invoices, newest first, with balance due. ?status=unpaid for open, partial and overdue together.
   */
  async listWholesaleInvoicesRaw(requestParameters: ListWholesaleInvoicesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleInvoicesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.buyerUserId !== undefined) {
      queryParameters['buyerUserId'] = requestParameters.buyerUserId;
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
      path: `/v1/wholesale/invoices`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleInvoicesResponseFromJSON(jsonValue));
  }

  /**
   * On-account invoices, newest first, with balance due. ?status=unpaid for open, partial and overdue together.
   */
  async listWholesaleInvoices(requestParameters: ListWholesaleInvoicesRequest = {}, initOverrides?: RequestInit): Promise<ListWholesaleInvoicesResponse> {
    const response = await this.listWholesaleInvoicesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Wholesale orders: Crossly orders priced through your trade terms (catalog price, quantity break or account rate) or placed on account. Fulfil them like any order.
   */
  async listWholesaleOrdersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleOrdersResponse>> {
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
      path: `/v1/wholesale/orders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleOrdersResponseFromJSON(jsonValue));
  }

  /**
   * Wholesale orders: Crossly orders priced through your trade terms (catalog price, quantity break or account rate) or placed on account. Fulfil them like any order.
   */
  async listWholesaleOrders(initOverrides?: RequestInit): Promise<ListWholesaleOrdersResponse> {
    const response = await this.listWholesaleOrdersRaw(initOverrides);
    return await response.value();
  }

  /**
   * Quote requests (RFQ) from trade buyers: items with quantity and target price, your quoted prices and expiry. ?status=open lists the ones waiting on you or the buyer.
   */
  async listWholesaleQuotesRaw(requestParameters: ListWholesaleQuotesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleQuotesResponse>> {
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
      path: `/v1/wholesale/quotes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleQuotesResponseFromJSON(jsonValue));
  }

  /**
   * Quote requests (RFQ) from trade buyers: items with quantity and target price, your quoted prices and expiry. ?status=open lists the ones waiting on you or the buyer.
   */
  async listWholesaleQuotes(requestParameters: ListWholesaleQuotesRequest = {}, initOverrides?: RequestInit): Promise<ListWholesaleQuotesResponse> {
    const response = await this.listWholesaleQuotesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Requests from buyers to open your private or trade-only catalogs, with each buyer\'s business-verification and tax-exempt status. ?status=all includes decided ones.
   */
  async listWholesaleRequestsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleRequestsResponse>> {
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
      path: `/v1/wholesale/requests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleRequestsResponseFromJSON(jsonValue));
  }

  /**
   * Requests from buyers to open your private or trade-only catalogs, with each buyer\'s business-verification and tax-exempt status. ?status=all includes decided ones.
   */
  async listWholesaleRequests(initOverrides?: RequestInit): Promise<ListWholesaleRequestsResponse> {
    const response = await this.listWholesaleRequestsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The wholesale setup checklist for a store: profile, ships-from, payment, returns, a catalog with items, visibility chosen, live. Each step is done because the thing exists.
   */
  async listWholesaleSetupStepsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleSetupStepsResponse>> {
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
      path: `/v1/wholesale/setup-steps`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleSetupStepsResponseFromJSON(jsonValue));
  }

  /**
   * The wholesale setup checklist for a store: profile, ships-from, payment, returns, a catalog with items, visibility chosen, live. Each step is done because the thing exists.
   */
  async listWholesaleSetupSteps(initOverrides?: RequestInit): Promise<ListWholesaleSetupStepsResponse> {
    const response = await this.listWholesaleSetupStepsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Set a buyer\'s account terms: netDays (0-120) for paying on account, creditLimitCents (the most they may owe you at once; null = no limit) and discountPercentBps (their negotiated rate).
   */
  async updateWholesaleBuyerTermRaw(requestParameters: UpdateWholesaleBuyerTermOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWholesaleBuyerTermResponse>> {
    if (requestParameters.buyerUserId === null || requestParameters.buyerUserId === undefined) {
      throw new runtime.RequiredError('buyerUserId','Required parameter requestParameters.buyerUserId was null or undefined when calling updateWholesaleBuyerTerm.');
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
      path: `/v1/wholesale/buyers/{buyerUserId}/terms`.replace(`{${"buyerUserId"}}`, encodeURIComponent(String(requestParameters.buyerUserId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWholesaleBuyerTermRequestToJSON(requestParameters.updateWholesaleBuyerTermRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWholesaleBuyerTermResponseFromJSON(jsonValue));
  }

  /**
   * Set a buyer\'s account terms: netDays (0-120) for paying on account, creditLimitCents (the most they may owe you at once; null = no limit) and discountPercentBps (their negotiated rate).
   */
  async updateWholesaleBuyerTerm(requestParameters: UpdateWholesaleBuyerTermOperationRequest, initOverrides?: RequestInit): Promise<UpdateWholesaleBuyerTermResponse> {
    const response = await this.updateWholesaleBuyerTermRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a catalog: name, slug, description, cover image, visibility, opening-order minimum, trade gate, directory listing, active.
   */
  async updateWholesaleCatalogRaw(requestParameters: UpdateWholesaleCatalogOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleCatalogResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWholesaleCatalog.');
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
      path: `/v1/wholesale/catalogs/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWholesaleCatalogRequestToJSON(requestParameters.updateWholesaleCatalogRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleCatalogResponseFromJSON(jsonValue));
  }

  /**
   * Edit a catalog: name, slug, description, cover image, visibility, opening-order minimum, trade gate, directory listing, active.
   */
  async updateWholesaleCatalog(requestParameters: UpdateWholesaleCatalogOperationRequest, initOverrides?: RequestInit): Promise<CreateWholesaleCatalogResponse> {
    const response = await this.updateWholesaleCatalogRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change many catalog items at once: items[] sets each row (trade price, MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids); or platformListingIds + set applies the same values to each, set.pctOffRetailBps pricing each from its retail price.
   */
  async updateWholesaleCatalogItemRaw(requestParameters: UpdateWholesaleCatalogItemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWholesaleCatalogItemResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWholesaleCatalogItem.');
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
      path: `/v1/wholesale/catalogs/{id}/items`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWholesaleCatalogItemRequestToJSON(requestParameters.updateWholesaleCatalogItemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWholesaleCatalogItemResponseFromJSON(jsonValue));
  }

  /**
   * Change many catalog items at once: items[] sets each row (trade price, MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids); or platformListingIds + set applies the same values to each, set.pctOffRetailBps pricing each from its retail price.
   */
  async updateWholesaleCatalogItem(requestParameters: UpdateWholesaleCatalogItemOperationRequest, initOverrides?: RequestInit): Promise<UpdateWholesaleCatalogItemResponse> {
    const response = await this.updateWholesaleCatalogItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change one item\'s trade price and its own trade terms in this catalog (MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids). null clears = inherit from the catalog.
   */
  async updateWholesaleCatalogItemByPlatformListingIdRaw(requestParameters: UpdateWholesaleCatalogItemByPlatformListingIdOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWholesaleCatalogItemByPlatformListingId.');
    }

    if (requestParameters.platformListingId === null || requestParameters.platformListingId === undefined) {
      throw new runtime.RequiredError('platformListingId','Required parameter requestParameters.platformListingId was null or undefined when calling updateWholesaleCatalogItemByPlatformListingId.');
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
      path: `/v1/wholesale/catalogs/{id}/items/{platformListingId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platformListingId"}}`, encodeURIComponent(String(requestParameters.platformListingId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWholesaleCatalogItemByPlatformListingIdRequestToJSON(requestParameters.updateWholesaleCatalogItemByPlatformListingIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Change one item\'s trade price and its own trade terms in this catalog (MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids). null clears = inherit from the catalog.
   */
  async updateWholesaleCatalogItemByPlatformListingId(requestParameters: UpdateWholesaleCatalogItemByPlatformListingIdOperationRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.updateWholesaleCatalogItemByPlatformListingIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the merchandising order: platform listing ids, first to last. Items left out keep their relative order after these.
   */
  async updateWholesaleCatalogItemOrderRaw(requestParameters: UpdateWholesaleCatalogItemOrderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWholesaleCatalogItemsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWholesaleCatalogItemOrder.');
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
      path: `/v1/wholesale/catalogs/{id}/items/order`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSponsoredAdBoostRemoveRequestToJSON(requestParameters.createSponsoredAdBoostRemoveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWholesaleCatalogItemsResponseFromJSON(jsonValue));
  }

  /**
   * Set the merchandising order: platform listing ids, first to last. Items left out keep their relative order after these.
   */
  async updateWholesaleCatalogItemOrder(requestParameters: UpdateWholesaleCatalogItemOrderRequest, initOverrides?: RequestInit): Promise<ListWholesaleCatalogItemsResponse> {
    const response = await this.updateWholesaleCatalogItemOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a trade drop (any create field but kind), schedule it (status \"scheduled\", with dropAt in the future) or cancel it. A live drop can only be cancelled or have endsAt / perCustomerLimit changed.
   */
  async updateWholesaleDropRaw(requestParameters: UpdateWholesaleDropOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWholesaleDrop.');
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
      path: `/v1/wholesale/drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWholesaleDropRequestToJSON(requestParameters.updateWholesaleDropRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleDropResponseFromJSON(jsonValue));
  }

  /**
   * Edit a trade drop (any create field but kind), schedule it (status \"scheduled\", with dropAt in the future) or cancel it. A live drop can only be cancelled or have endsAt / perCustomerLimit changed.
   */
  async updateWholesaleDrop(requestParameters: UpdateWholesaleDropOperationRequest, initOverrides?: RequestInit): Promise<CreateWholesaleDropResponse> {
    const response = await this.updateWholesaleDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename a group, change its discount, or pause it (active=false).
   */
  async updateWholesaleGroupRaw(requestParameters: UpdateWholesaleGroupOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWholesaleGroupResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWholesaleGroup.');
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
      path: `/v1/wholesale/groups/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWholesaleGroupRequestToJSON(requestParameters.updateWholesaleGroupRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWholesaleGroupResponseFromJSON(jsonValue));
  }

  /**
   * Rename a group, change its discount, or pause it (active=false).
   */
  async updateWholesaleGroup(requestParameters: UpdateWholesaleGroupOperationRequest, initOverrides?: RequestInit): Promise<CreateWholesaleGroupResponse> {
    const response = await this.updateWholesaleGroupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace one listing\'s quantity breaks: [{ minQuantity ≥ 2, unitPriceCents }], each cheaper than the last and than the list price. An empty list removes them. Applies to every buyer at checkout.
   */
  async updateWholesaleListingTierRaw(requestParameters: UpdateWholesaleListingTierOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWholesaleListingTierResponse>> {
    if (requestParameters.platformListingId === null || requestParameters.platformListingId === undefined) {
      throw new runtime.RequiredError('platformListingId','Required parameter requestParameters.platformListingId was null or undefined when calling updateWholesaleListingTier.');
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
      path: `/v1/wholesale/listings/{platformListingId}/tiers`.replace(`{${"platformListingId"}}`, encodeURIComponent(String(requestParameters.platformListingId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWholesaleListingTierRequestToJSON(requestParameters.updateWholesaleListingTierRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWholesaleListingTierResponseFromJSON(jsonValue));
  }

  /**
   * Replace one listing\'s quantity breaks: [{ minQuantity ≥ 2, unitPriceCents }], each cheaper than the last and than the list price. An empty list removes them. Applies to every buyer at checkout.
   */
  async updateWholesaleListingTier(requestParameters: UpdateWholesaleListingTierOperationRequest, initOverrides?: RequestInit): Promise<UpdateWholesaleListingTierResponse> {
    const response = await this.updateWholesaleListingTierRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save a store\'s trade profile. Omitted fields are unchanged; null clears. shipsFrom is checked by the shipping validator (400 invalid_ships_from). The profile is the bottom of the trade-terms cascade: catalogs and items that leave a term empty inherit it — saving never rewrites catalogs. Preset ids must be your own presets of that kind.
   */
  async updateWholesaleProfileRaw(requestParameters: UpdateWholesaleProfileOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWholesaleProfileResponse>> {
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
      path: `/v1/wholesale/profile`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWholesaleProfileRequestToJSON(requestParameters.updateWholesaleProfileRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWholesaleProfileResponseFromJSON(jsonValue));
  }

  /**
   * Save a store\'s trade profile. Omitted fields are unchanged; null clears. shipsFrom is checked by the shipping validator (400 invalid_ships_from). The profile is the bottom of the trade-terms cascade: catalogs and items that leave a term empty inherit it — saving never rewrites catalogs. Preset ids must be your own presets of that kind.
   */
  async updateWholesaleProfile(requestParameters: UpdateWholesaleProfileOperationRequest = {}, initOverrides?: RequestInit): Promise<UpdateWholesaleProfileResponse> {
    const response = await this.updateWholesaleProfileRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reserve N units of an inventory item for wholesale: retail channels advertise the rest and come down when only the reserve is left. 0 clears it.
   */
  async updateWholesaleReserveRaw(requestParameters: UpdateWholesaleReserveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWholesaleReserveResponse>> {
    if (requestParameters.inventoryItemId === null || requestParameters.inventoryItemId === undefined) {
      throw new runtime.RequiredError('inventoryItemId','Required parameter requestParameters.inventoryItemId was null or undefined when calling updateWholesaleReserve.');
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
      path: `/v1/wholesale/reserve/{inventoryItemId}`.replace(`{${"inventoryItemId"}}`, encodeURIComponent(String(requestParameters.inventoryItemId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWholesaleReserveRequestToJSON(requestParameters.updateWholesaleReserveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWholesaleReserveResponseFromJSON(jsonValue));
  }

  /**
   * Reserve N units of an inventory item for wholesale: retail channels advertise the rest and come down when only the reserve is left. 0 clears it.
   */
  async updateWholesaleReserve(requestParameters: UpdateWholesaleReserveOperationRequest, initOverrides?: RequestInit): Promise<GetWholesaleReserveResponse> {
    const response = await this.updateWholesaleReserveRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListWholesaleDropsStatusEnum {
  Draft = 'draft',
  Live = 'live',
  Cancelled = 'cancelled',
  Scheduled = 'scheduled',
  Ended = 'ended',
  SoldOut = 'sold_out'
}
export enum ListWholesaleInvoicesStatusEnum {
  Partial = 'partial',
  Open = 'open',
  Void = 'void',
  Paid = 'paid',
  WrittenOff = 'written_off',
  Overdue = 'overdue',
  Unpaid = 'unpaid'
}
export enum ListWholesaleQuotesStatusEnum {
  All = 'all',
  Expired = 'expired',
  Open = 'open',
  Accepted = 'accepted',
  Declined = 'declined',
  Requested = 'requested',
  Withdrawn = 'withdrawn',
  Answered = 'answered'
}
