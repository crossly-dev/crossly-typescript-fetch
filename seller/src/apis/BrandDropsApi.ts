import * as runtime from '../runtime.ts';
import {
  BrandDropResponse,
  BrandDropResponseFromJSON,
  BrandDropResponseToJSON,
  CreateBrandDropRequest,
  CreateBrandDropRequestFromJSON,
  CreateBrandDropRequestToJSON,
  GetBrandDropPartnerResponse,
  GetBrandDropPartnerResponseFromJSON,
  GetBrandDropPartnerResponseToJSON,
  ListBrandDropListingsResponse,
  ListBrandDropListingsResponseFromJSON,
  ListBrandDropListingsResponseToJSON,
  ListBrandDropsResponse,
  ListBrandDropsResponseFromJSON,
  ListBrandDropsResponseToJSON,
  UpdateBrandDropListingRequest,
  UpdateBrandDropListingRequestFromJSON,
  UpdateBrandDropListingRequestToJSON,
  UpdateBrandDropRequest,
  UpdateBrandDropRequestFromJSON,
  UpdateBrandDropRequestToJSON,
} from '../models/index.ts';

export interface CreateBrandDropOperationRequest {
  createBrandDropRequest: CreateBrandDropRequest;
}

export interface GetBrandDropRequest {
  id: string;
}

export interface ListBrandDropListingsRequest {
  id: string;
}

export interface ListBrandDropsRequest {
  status?: ListBrandDropsStatusEnum;
  limit?: number;
}

export interface UpdateBrandDropOperationRequest {
  id: string;
  updateBrandDropRequest?: UpdateBrandDropRequest;
}

export interface UpdateBrandDropListingOperationRequest {
  id: string;
  updateBrandDropListingRequest: UpdateBrandDropListingRequest;
}

export class BrandDropsApi extends runtime.BaseAPI {

  /**
   * Create a brand drop as a draft (name, dropAt in the future, optional description, cover image and Crossly platform-listing ids). Approved partners only (403 drop_partner_required); counts against your monthly allowance (403 drop_quota_exhausted).
   */
  async createBrandDropRaw(requestParameters: CreateBrandDropOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BrandDropResponse>> {
    if (requestParameters.createBrandDropRequest === null || requestParameters.createBrandDropRequest === undefined) {
      throw new runtime.RequiredError('createBrandDropRequest','Required parameter requestParameters.createBrandDropRequest was null or undefined when calling createBrandDrop.');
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
      path: `/v1/brand-drops`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBrandDropRequestToJSON(requestParameters.createBrandDropRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BrandDropResponseFromJSON(jsonValue));
  }

  /**
   * Create a brand drop as a draft (name, dropAt in the future, optional description, cover image and Crossly platform-listing ids). Approved partners only (403 drop_partner_required); counts against your monthly allowance (403 drop_quota_exhausted).
   */
  async createBrandDrop(requestParameters: CreateBrandDropOperationRequest, initOverrides?: RequestInit): Promise<BrandDropResponse> {
    const response = await this.createBrandDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One of your brand drops, with its status and any note from Crossly’s review.
   */
  async getBrandDropRaw(requestParameters: GetBrandDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BrandDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBrandDrop.');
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
      path: `/v1/brand-drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BrandDropResponseFromJSON(jsonValue));
  }

  /**
   * One of your brand drops, with its status and any note from Crossly’s review.
   */
  async getBrandDrop(requestParameters: GetBrandDropRequest, initOverrides?: RequestInit): Promise<BrandDropResponse> {
    const response = await this.getBrandDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your drop-partner terms (fee, promotion tier, monthly allowance, whether you may schedule without review) and how many drops you have created this month. partner is null when you are not an approved partner — apply at crossly.net/drops/apply.
   */
  async getBrandDropPartnerRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandDropPartnerResponse>> {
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
      path: `/v1/brand-drops/partner`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandDropPartnerResponseFromJSON(jsonValue));
  }

  /**
   * Your drop-partner terms (fee, promotion tier, monthly allowance, whether you may schedule without review) and how many drops you have created this month. partner is null when you are not an approved partner — apply at crossly.net/drops/apply.
   */
  async getBrandDropPartner(initOverrides?: RequestInit): Promise<GetBrandDropPartnerResponse> {
    const response = await this.getBrandDropPartnerRaw(initOverrides);
    return await response.value();
  }

  /**
   * The listings a brand drop releases when it goes live.
   */
  async listBrandDropListingsRaw(requestParameters: ListBrandDropListingsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBrandDropListingsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listBrandDropListings.');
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
      path: `/v1/brand-drops/{id}/listings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBrandDropListingsResponseFromJSON(jsonValue));
  }

  /**
   * The listings a brand drop releases when it goes live.
   */
  async listBrandDropListings(requestParameters: ListBrandDropListingsRequest, initOverrides?: RequestInit): Promise<ListBrandDropListingsResponse> {
    const response = await this.listBrandDropListingsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your brand drops, newest start time first. Filter with ?status=draft|pending_review|scheduled|live|sold_out|ended|cancelled. Empty when you are not a partner.
   */
  async listBrandDropsRaw(requestParameters: ListBrandDropsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBrandDropsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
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
      path: `/v1/brand-drops`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBrandDropsResponseFromJSON(jsonValue));
  }

  /**
   * Your brand drops, newest start time first. Filter with ?status=draft|pending_review|scheduled|live|sold_out|ended|cancelled. Empty when you are not a partner.
   */
  async listBrandDrops(requestParameters: ListBrandDropsRequest = {}, initOverrides?: RequestInit): Promise<ListBrandDropsResponse> {
    const response = await this.listBrandDropsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a brand drop and/or change its status: draft (withdraw / unschedule), pending_review (submit for review), scheduled (only with canSelfPublish — 403 drop_review_required otherwise), cancelled. Editing name, time or description of a reviewed drop sends it back to review. Live and finished drops cannot be changed.
   */
  async updateBrandDropRaw(requestParameters: UpdateBrandDropOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<BrandDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBrandDrop.');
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
      path: `/v1/brand-drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBrandDropRequestToJSON(requestParameters.updateBrandDropRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => BrandDropResponseFromJSON(jsonValue));
  }

  /**
   * Edit a brand drop and/or change its status: draft (withdraw / unschedule), pending_review (submit for review), scheduled (only with canSelfPublish — 403 drop_review_required otherwise), cancelled. Editing name, time or description of a reviewed drop sends it back to review. Live and finished drops cannot be changed.
   */
  async updateBrandDrop(requestParameters: UpdateBrandDropOperationRequest, initOverrides?: RequestInit): Promise<BrandDropResponse> {
    const response = await this.updateBrandDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace the listings a brand drop releases, by master listing id (up to 100). Each must already be listed on Crossly — otherwise 400 listing_not_on_crossly naming them. Not allowed once the drop is live or finished.
   */
  async updateBrandDropListingRaw(requestParameters: UpdateBrandDropListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBrandDropListingsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBrandDropListing.');
    }

    if (requestParameters.updateBrandDropListingRequest === null || requestParameters.updateBrandDropListingRequest === undefined) {
      throw new runtime.RequiredError('updateBrandDropListingRequest','Required parameter requestParameters.updateBrandDropListingRequest was null or undefined when calling updateBrandDropListing.');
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
      path: `/v1/brand-drops/{id}/listings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBrandDropListingRequestToJSON(requestParameters.updateBrandDropListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBrandDropListingsResponseFromJSON(jsonValue));
  }

  /**
   * Replace the listings a brand drop releases, by master listing id (up to 100). Each must already be listed on Crossly — otherwise 400 listing_not_on_crossly naming them. Not allowed once the drop is live or finished.
   */
  async updateBrandDropListing(requestParameters: UpdateBrandDropListingOperationRequest, initOverrides?: RequestInit): Promise<ListBrandDropListingsResponse> {
    const response = await this.updateBrandDropListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListBrandDropsStatusEnum {
  Draft = 'draft',
  Live = 'live',
  Cancelled = 'cancelled',
  Scheduled = 'scheduled',
  Ended = 'ended',
  SoldOut = 'sold_out',
  PendingReview = 'pending_review'
}
