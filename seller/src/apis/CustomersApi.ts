import * as runtime from '../runtime.ts';
import {
  CreateCustomerBulkDeleteRequest,
  CreateCustomerBulkDeleteRequestFromJSON,
  CreateCustomerBulkDeleteRequestToJSON,
  CreateCustomerBulkDeleteResponse,
  CreateCustomerBulkDeleteResponseFromJSON,
  CreateCustomerBulkDeleteResponseToJSON,
  CreateCustomerRefreshProfileResponse,
  CreateCustomerRefreshProfileResponseFromJSON,
  CreateCustomerRefreshProfileResponseToJSON,
  CreateCustomerSendCouponRequest,
  CreateCustomerSendCouponRequestFromJSON,
  CreateCustomerSendCouponRequestToJSON,
  CreateCustomerSendCouponResponse,
  CreateCustomerSendCouponResponseFromJSON,
  CreateCustomerSendCouponResponseToJSON,
  CreateLoyaltyAirdropPrepareResponse,
  CreateLoyaltyAirdropPrepareResponseFromJSON,
  CreateLoyaltyAirdropPrepareResponseToJSON,
  CreateLoyaltyAirdropSubmitRequest,
  CreateLoyaltyAirdropSubmitRequestFromJSON,
  CreateLoyaltyAirdropSubmitRequestToJSON,
  CreateLoyaltyProgramInviteRequest,
  CreateLoyaltyProgramInviteRequestFromJSON,
  CreateLoyaltyProgramInviteRequestToJSON,
  CreateLoyaltyProgramInviteResponse,
  CreateLoyaltyProgramInviteResponseFromJSON,
  CreateLoyaltyProgramInviteResponseToJSON,
  CreateLoyaltyProgramMemberOverrideRequest,
  CreateLoyaltyProgramMemberOverrideRequestFromJSON,
  CreateLoyaltyProgramMemberOverrideRequestToJSON,
  CreateLoyaltyProgramMemberPointRequest,
  CreateLoyaltyProgramMemberPointRequestFromJSON,
  CreateLoyaltyProgramMemberPointRequestToJSON,
  CreateLoyaltyProgramMemberPointResponse,
  CreateLoyaltyProgramMemberPointResponseFromJSON,
  CreateLoyaltyProgramMemberPointResponseToJSON,
  CreateLoyaltyTierResponse,
  CreateLoyaltyTierResponseFromJSON,
  CreateLoyaltyTierResponseToJSON,
  CreateStoreCreditResponse,
  CreateStoreCreditResponseFromJSON,
  CreateStoreCreditResponseToJSON,
  DeleteLiveClipResponse,
  DeleteLiveClipResponseFromJSON,
  DeleteLiveClipResponseToJSON,
  GetCustomerNoteResponse,
  GetCustomerNoteResponseFromJSON,
  GetCustomerNoteResponseToJSON,
  GetCustomerResolveResponse,
  GetCustomerResolveResponseFromJSON,
  GetCustomerResolveResponseToJSON,
  GetCustomerResponse,
  GetCustomerResponseFromJSON,
  GetCustomerResponseToJSON,
  GetLoyaltyClubResponse,
  GetLoyaltyClubResponseFromJSON,
  GetLoyaltyClubResponseToJSON,
  GetLoyaltyProgramMemberResponse,
  GetLoyaltyProgramMemberResponseFromJSON,
  GetLoyaltyProgramMemberResponseToJSON,
  GetLoyaltyProgramResponse,
  GetLoyaltyProgramResponseFromJSON,
  GetLoyaltyProgramResponseToJSON,
  GetStoreCreditAccountResponse,
  GetStoreCreditAccountResponseFromJSON,
  GetStoreCreditAccountResponseToJSON,
  GetStoreCreditCustomerByHandleResponse,
  GetStoreCreditCustomerByHandleResponseFromJSON,
  GetStoreCreditCustomerByHandleResponseToJSON,
  GetStoreCreditCustomerResponse,
  GetStoreCreditCustomerResponseFromJSON,
  GetStoreCreditCustomerResponseToJSON,
  GetStoreCreditPolicyResponse,
  GetStoreCreditPolicyResponseFromJSON,
  GetStoreCreditPolicyResponseToJSON,
  ListCustomersResponse,
  ListCustomersResponseFromJSON,
  ListCustomersResponseToJSON,
  ListLoyaltyAirdropsResponse,
  ListLoyaltyAirdropsResponseFromJSON,
  ListLoyaltyAirdropsResponseToJSON,
  ListLoyaltyMembersResponse,
  ListLoyaltyMembersResponseFromJSON,
  ListLoyaltyMembersResponseToJSON,
  ListLoyaltyProgramInviteCandidatesResponse,
  ListLoyaltyProgramInviteCandidatesResponseFromJSON,
  ListLoyaltyProgramInviteCandidatesResponseToJSON,
  ListLoyaltyProgramMemberPointsResponse,
  ListLoyaltyProgramMemberPointsResponseFromJSON,
  ListLoyaltyProgramMemberPointsResponseToJSON,
  ListLoyaltyProgramMembersResponse,
  ListLoyaltyProgramMembersResponseFromJSON,
  ListLoyaltyProgramMembersResponseToJSON,
  ListLoyaltyRewardsResponse,
  ListLoyaltyRewardsResponseFromJSON,
  ListLoyaltyRewardsResponseToJSON,
  ListStoreCreditResponse,
  ListStoreCreditResponseFromJSON,
  ListStoreCreditResponseToJSON,
  LoyaltyAirdropResponse,
  LoyaltyAirdropResponseFromJSON,
  LoyaltyAirdropResponseToJSON,
  UpdateCustomerFlagRequest,
  UpdateCustomerFlagRequestFromJSON,
  UpdateCustomerFlagRequestToJSON,
  UpdateCustomerNoteRequest,
  UpdateCustomerNoteRequestFromJSON,
  UpdateCustomerNoteRequestToJSON,
  UpdateLoyaltyClubRequest,
  UpdateLoyaltyClubRequestFromJSON,
  UpdateLoyaltyClubRequestToJSON,
  UpdateLoyaltyProgramResponse,
  UpdateLoyaltyProgramResponseFromJSON,
  UpdateLoyaltyProgramResponseToJSON,
  UpdateLoyaltyRewardByRewardIdResponse,
  UpdateLoyaltyRewardByRewardIdResponseFromJSON,
  UpdateLoyaltyRewardByRewardIdResponseToJSON,
  UpdateLoyaltyRewardRequest,
  UpdateLoyaltyRewardRequestFromJSON,
  UpdateLoyaltyRewardRequestToJSON,
} from '../models/index.ts';

export interface CreateCustomerBulkDeleteOperationRequest {
  createCustomerBulkDeleteRequest: CreateCustomerBulkDeleteRequest;
}

export interface CreateCustomerBulkExportRequest {
  createCustomerBulkDeleteRequest: CreateCustomerBulkDeleteRequest;
}

export interface CreateCustomerRefreshProfileRequest {
  handle: string;
}

export interface CreateCustomerSendCouponOperationRequest {
  handle: string;
  createCustomerSendCouponRequest: CreateCustomerSendCouponRequest;
}

export interface CreateLoyaltyAirdropCancelRequest {
  id: string;
}

export interface CreateLoyaltyAirdropCheckRequest {
  id: string;
}

export interface CreateLoyaltyAirdropPrepareRequest {
  id: string;
}

export interface CreateLoyaltyAirdropSubmitOperationRequest {
  id: string;
  createLoyaltyAirdropSubmitRequest: CreateLoyaltyAirdropSubmitRequest;
}

export interface CreateLoyaltyProgramInviteOperationRequest {
  createLoyaltyProgramInviteRequest: CreateLoyaltyProgramInviteRequest;
}

export interface CreateLoyaltyProgramMemberOverrideOperationRequest {
  id: string;
  createLoyaltyProgramMemberOverrideRequest: CreateLoyaltyProgramMemberOverrideRequest;
}

export interface CreateLoyaltyProgramMemberPointOperationRequest {
  id: string;
  createLoyaltyProgramMemberPointRequest: CreateLoyaltyProgramMemberPointRequest;
}

export interface CreateStoreCreditAccountAdjustRequest {
  id: string;
}

export interface DeleteLoyaltyRewardRequest {
  rewardId: string;
}

export interface DeleteLoyaltyTierRequest {
  id: string;
}

export interface GetCustomerRequest {
  handle: string;
}

export interface GetCustomerNoteRequest {
  handle: string;
}

export interface GetCustomerResolveRequest {
  handle: string;
  platform?: string;
}

export interface GetLoyaltyAirdropRequest {
  id: string;
}

export interface GetLoyaltyProgramMemberRequest {
  id: string;
}

export interface GetStoreCreditAccountRequest {
  id: string;
}

export interface GetStoreCreditCustomerRequest {
  buyerId: string;
}

export interface GetStoreCreditCustomerByHandleRequest {
  handle: string;
}

export interface ListCustomersRequest {
  search?: string;
  page?: number;
  limit?: number;
}

export interface ListLoyaltyAirdropsRequest {
  status?: ListLoyaltyAirdropsStatusEnum;
  limit?: number;
  q?: string;
  page?: number;
  pageSize?: number;
}

export interface ListLoyaltyProgramMemberPointsRequest {
  id: string;
}

export interface ListStoreCreditRequest {
  q?: string;
  limit?: number;
  offset?: number;
}

export interface UpdateCustomerFlagOperationRequest {
  handle: string;
  updateCustomerFlagRequest: UpdateCustomerFlagRequest;
}

export interface UpdateCustomerNoteOperationRequest {
  handle: string;
  updateCustomerNoteRequest: UpdateCustomerNoteRequest;
}

export interface UpdateLoyaltyClubOperationRequest {
  updateLoyaltyClubRequest: UpdateLoyaltyClubRequest;
}

export interface UpdateLoyaltyRewardOperationRequest {
  updateLoyaltyRewardRequest: UpdateLoyaltyRewardRequest;
}

export interface UpdateLoyaltyRewardByRewardIdRequest {
  rewardId: string;
}

export interface UpdateLoyaltyTierRequest {
  id: string;
}

export class CustomersApi extends runtime.BaseAPI {

  /**
   * Bulk blocklist customer handles.
   */
  async createCustomerBulkDeleteRaw(requestParameters: CreateCustomerBulkDeleteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCustomerBulkDeleteResponse>> {
    if (requestParameters.createCustomerBulkDeleteRequest === null || requestParameters.createCustomerBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createCustomerBulkDeleteRequest','Required parameter requestParameters.createCustomerBulkDeleteRequest was null or undefined when calling createCustomerBulkDelete.');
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
      path: `/v1/customers/bulk-delete`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCustomerBulkDeleteRequestToJSON(requestParameters.createCustomerBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCustomerBulkDeleteResponseFromJSON(jsonValue));
  }

  /**
   * Bulk blocklist customer handles.
   */
  async createCustomerBulkDelete(requestParameters: CreateCustomerBulkDeleteOperationRequest, initOverrides?: RequestInit): Promise<CreateCustomerBulkDeleteResponse> {
    const response = await this.createCustomerBulkDeleteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk export aggregated customers as CSV.
   */
  async createCustomerBulkExportRaw(requestParameters: CreateCustomerBulkExportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<string>> {
    if (requestParameters.createCustomerBulkDeleteRequest === null || requestParameters.createCustomerBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createCustomerBulkDeleteRequest','Required parameter requestParameters.createCustomerBulkDeleteRequest was null or undefined when calling createCustomerBulkExport.');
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
      path: `/v1/customers/bulk-export`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCustomerBulkDeleteRequestToJSON(requestParameters.createCustomerBulkDeleteRequest),
    }, initOverrides);

    return new runtime.TextApiResponse(response) as any;
  }

  /**
   * Bulk export aggregated customers as CSV.
   */
  async createCustomerBulkExport(requestParameters: CreateCustomerBulkExportRequest, initOverrides?: RequestInit): Promise<string> {
    const response = await this.createCustomerBulkExportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Queue a fresh read of a customer\'s buyer profiles on every platform they ordered on.
   */
  async createCustomerRefreshProfileRaw(requestParameters: CreateCustomerRefreshProfileRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCustomerRefreshProfileResponse>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling createCustomerRefreshProfile.');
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
      path: `/v1/customers/{handle}/refresh-profile`.replace(`{${"handle"}}`, encodeURIComponent(String(requestParameters.handle))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCustomerRefreshProfileResponseFromJSON(jsonValue));
  }

  /**
   * Queue a fresh read of a customer\'s buyer profiles on every platform they ordered on.
   */
  async createCustomerRefreshProfile(requestParameters: CreateCustomerRefreshProfileRequest, initOverrides?: RequestInit): Promise<CreateCustomerRefreshProfileResponse> {
    const response = await this.createCustomerRefreshProfileRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make a single-use coupon for a customer (a quick % off, or a copy of one of your codes) and send it in the buyer\'s thread.
   */
  async createCustomerSendCouponRaw(requestParameters: CreateCustomerSendCouponOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCustomerSendCouponResponse>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling createCustomerSendCoupon.');
    }

    if (requestParameters.createCustomerSendCouponRequest === null || requestParameters.createCustomerSendCouponRequest === undefined) {
      throw new runtime.RequiredError('createCustomerSendCouponRequest','Required parameter requestParameters.createCustomerSendCouponRequest was null or undefined when calling createCustomerSendCoupon.');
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
      path: `/v1/customers/{handle}/send-coupon`.replace(`{${"handle"}}`, encodeURIComponent(String(requestParameters.handle))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCustomerSendCouponRequestToJSON(requestParameters.createCustomerSendCouponRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCustomerSendCouponResponseFromJSON(jsonValue));
  }

  /**
   * Make a single-use coupon for a customer (a quick % off, or a copy of one of your codes) and send it in the buyer\'s thread.
   */
  async createCustomerSendCoupon(requestParameters: CreateCustomerSendCouponOperationRequest, initOverrides?: RequestInit): Promise<CreateCustomerSendCouponResponse> {
    const response = await this.createCustomerSendCouponRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a queued or failed airdrop (one already sent is the member’s).
   */
  async createLoyaltyAirdropCancelRaw(requestParameters: CreateLoyaltyAirdropCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LoyaltyAirdropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLoyaltyAirdropCancel.');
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
      path: `/v1/loyalty/airdrops/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LoyaltyAirdropResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a queued or failed airdrop (one already sent is the member’s).
   */
  async createLoyaltyAirdropCancel(requestParameters: CreateLoyaltyAirdropCancelRequest, initOverrides?: RequestInit): Promise<LoyaltyAirdropResponse> {
    const response = await this.createLoyaltyAirdropCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Read a submitted airdrop’s receipt again now.
   */
  async createLoyaltyAirdropCheckRaw(requestParameters: CreateLoyaltyAirdropCheckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LoyaltyAirdropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLoyaltyAirdropCheck.');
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
      path: `/v1/loyalty/airdrops/{id}/check`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LoyaltyAirdropResponseFromJSON(jsonValue));
  }

  /**
   * Read a submitted airdrop’s receipt again now.
   */
  async createLoyaltyAirdropCheck(requestParameters: CreateLoyaltyAirdropCheckRequest, initOverrides?: RequestInit): Promise<LoyaltyAirdropResponse> {
    const response = await this.createLoyaltyAirdropCheckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The mint transaction for your launch owner wallet to send: chain, from, to (your launch contract) and calldata, to the member’s verified wallet. Refused airdrop_not_sendable with a reason when it cannot be built.
   */
  async createLoyaltyAirdropPrepareRaw(requestParameters: CreateLoyaltyAirdropPrepareRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLoyaltyAirdropPrepareResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLoyaltyAirdropPrepare.');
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
      path: `/v1/loyalty/airdrops/{id}/prepare`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLoyaltyAirdropPrepareResponseFromJSON(jsonValue));
  }

  /**
   * The mint transaction for your launch owner wallet to send: chain, from, to (your launch contract) and calldata, to the member’s verified wallet. Refused airdrop_not_sendable with a reason when it cannot be built.
   */
  async createLoyaltyAirdropPrepare(requestParameters: CreateLoyaltyAirdropPrepareRequest, initOverrides?: RequestInit): Promise<CreateLoyaltyAirdropPrepareResponse> {
    const response = await this.createLoyaltyAirdropPrepareRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Record the hash your wallet broadcast; Crossly reads the receipt (now, then on a schedule) and marks it sent or failed.
   */
  async createLoyaltyAirdropSubmitRaw(requestParameters: CreateLoyaltyAirdropSubmitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LoyaltyAirdropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLoyaltyAirdropSubmit.');
    }

    if (requestParameters.createLoyaltyAirdropSubmitRequest === null || requestParameters.createLoyaltyAirdropSubmitRequest === undefined) {
      throw new runtime.RequiredError('createLoyaltyAirdropSubmitRequest','Required parameter requestParameters.createLoyaltyAirdropSubmitRequest was null or undefined when calling createLoyaltyAirdropSubmit.');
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
      path: `/v1/loyalty/airdrops/{id}/submit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLoyaltyAirdropSubmitRequestToJSON(requestParameters.createLoyaltyAirdropSubmitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LoyaltyAirdropResponseFromJSON(jsonValue));
  }

  /**
   * Record the hash your wallet broadcast; Crossly reads the receipt (now, then on a schedule) and marks it sent or failed.
   */
  async createLoyaltyAirdropSubmit(requestParameters: CreateLoyaltyAirdropSubmitOperationRequest, initOverrides?: RequestInit): Promise<LoyaltyAirdropResponse> {
    const response = await this.createLoyaltyAirdropSubmitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Invite Crossly buyers to your loyalty program by user id (up to 500); returns how many were newly invited.
   */
  async createLoyaltyProgramInviteRaw(requestParameters: CreateLoyaltyProgramInviteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLoyaltyProgramInviteResponse>> {
    if (requestParameters.createLoyaltyProgramInviteRequest === null || requestParameters.createLoyaltyProgramInviteRequest === undefined) {
      throw new runtime.RequiredError('createLoyaltyProgramInviteRequest','Required parameter requestParameters.createLoyaltyProgramInviteRequest was null or undefined when calling createLoyaltyProgramInvite.');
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
      path: `/v1/loyalty/program/invite`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLoyaltyProgramInviteRequestToJSON(requestParameters.createLoyaltyProgramInviteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLoyaltyProgramInviteResponseFromJSON(jsonValue));
  }

  /**
   * Invite Crossly buyers to your loyalty program by user id (up to 500); returns how many were newly invited.
   */
  async createLoyaltyProgramInvite(requestParameters: CreateLoyaltyProgramInviteOperationRequest, initOverrides?: RequestInit): Promise<CreateLoyaltyProgramInviteResponse> {
    const response = await this.createLoyaltyProgramInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pin a member to a tier (tierId null clears the pin), with a reason.
   */
  async createLoyaltyProgramMemberOverrideRaw(requestParameters: CreateLoyaltyProgramMemberOverrideOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLoyaltyProgramMemberResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLoyaltyProgramMemberOverride.');
    }

    if (requestParameters.createLoyaltyProgramMemberOverrideRequest === null || requestParameters.createLoyaltyProgramMemberOverrideRequest === undefined) {
      throw new runtime.RequiredError('createLoyaltyProgramMemberOverrideRequest','Required parameter requestParameters.createLoyaltyProgramMemberOverrideRequest was null or undefined when calling createLoyaltyProgramMemberOverride.');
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
      path: `/v1/loyalty/program/members/{id}/override`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLoyaltyProgramMemberOverrideRequestToJSON(requestParameters.createLoyaltyProgramMemberOverrideRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLoyaltyProgramMemberResponseFromJSON(jsonValue));
  }

  /**
   * Pin a member to a tier (tierId null clears the pin), with a reason.
   */
  async createLoyaltyProgramMemberOverride(requestParameters: CreateLoyaltyProgramMemberOverrideOperationRequest, initOverrides?: RequestInit): Promise<GetLoyaltyProgramMemberResponse> {
    const response = await this.createLoyaltyProgramMemberOverrideRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Give a member points by hand (Idempotency-Key required: the same key awards once). Fires loyalty.points_awarded.
   */
  async createLoyaltyProgramMemberPointRaw(requestParameters: CreateLoyaltyProgramMemberPointOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLoyaltyProgramMemberPointResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLoyaltyProgramMemberPoint.');
    }

    if (requestParameters.createLoyaltyProgramMemberPointRequest === null || requestParameters.createLoyaltyProgramMemberPointRequest === undefined) {
      throw new runtime.RequiredError('createLoyaltyProgramMemberPointRequest','Required parameter requestParameters.createLoyaltyProgramMemberPointRequest was null or undefined when calling createLoyaltyProgramMemberPoint.');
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
      path: `/v1/loyalty/program/members/{id}/points`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLoyaltyProgramMemberPointRequestToJSON(requestParameters.createLoyaltyProgramMemberPointRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLoyaltyProgramMemberPointResponseFromJSON(jsonValue));
  }

  /**
   * Give a member points by hand (Idempotency-Key required: the same key awards once). Fires loyalty.points_awarded.
   */
  async createLoyaltyProgramMemberPoint(requestParameters: CreateLoyaltyProgramMemberPointOperationRequest, initOverrides?: RequestInit): Promise<CreateLoyaltyProgramMemberPointResponse> {
    const response = await this.createLoyaltyProgramMemberPointRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a tier: name, look, threshold and typed perks (% off, free shipping, early access, members-only listings, wholesale access, token gates, airdrops, Bucks, World items, event tickets, …).
   */
  async createLoyaltyTierRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLoyaltyTierResponse>> {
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
      path: `/v1/loyalty/tiers`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLoyaltyTierResponseFromJSON(jsonValue));
  }

  /**
   * Add a tier: name, look, threshold and typed perks (% off, free shipping, early access, members-only listings, wholesale access, token gates, airdrops, Bucks, World items, event tickets, …).
   */
  async createLoyaltyTier(initOverrides?: RequestInit): Promise<CreateLoyaltyTierResponse> {
    const response = await this.createLoyaltyTierRaw(initOverrides);
    return await response.value();
  }

  /**
   * Issue store credit to a buyer who has bought from you: amountCents, reason (goodwill, return, loyalty_reward, gift_card), an optional note and expiry (else the store policy). Idempotency-Key makes a retry issue once.
   */
  async createStoreCreditRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStoreCreditResponse>> {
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
      path: `/v1/store-credit`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStoreCreditResponseFromJSON(jsonValue));
  }

  /**
   * Issue store credit to a buyer who has bought from you: amountCents, reason (goodwill, return, loyalty_reward, gift_card), an optional note and expiry (else the store policy). Idempotency-Key makes a retry issue once.
   */
  async createStoreCredit(initOverrides?: RequestInit): Promise<CreateStoreCreditResponse> {
    const response = await this.createStoreCreditRaw(initOverrides);
    return await response.value();
  }

  /**
   * Adjust a store credit balance up or down (deltaCents, never below 0) with a note. Idempotency-Key makes a retry apply once.
   */
  async createStoreCreditAccountAdjustRaw(requestParameters: CreateStoreCreditAccountAdjustRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStoreCreditResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStoreCreditAccountAdjust.');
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
      path: `/v1/store-credit/accounts/{id}/adjust`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStoreCreditResponseFromJSON(jsonValue));
  }

  /**
   * Adjust a store credit balance up or down (deltaCents, never below 0) with a note. Idempotency-Key makes a retry apply once.
   */
  async createStoreCreditAccountAdjust(requestParameters: CreateStoreCreditAccountAdjustRequest, initOverrides?: RequestInit): Promise<CreateStoreCreditResponse> {
    const response = await this.createStoreCreditAccountAdjustRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a reward off the shelf. Perks already redeemed stay with their buyers.
   */
  async deleteLoyaltyRewardRaw(requestParameters: DeleteLoyaltyRewardRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.rewardId === null || requestParameters.rewardId === undefined) {
      throw new runtime.RequiredError('rewardId','Required parameter requestParameters.rewardId was null or undefined when calling deleteLoyaltyReward.');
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
      path: `/v1/loyalty/rewards/{rewardId}`.replace(`{${"rewardId"}}`, encodeURIComponent(String(requestParameters.rewardId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Take a reward off the shelf. Perks already redeemed stay with their buyers.
   */
  async deleteLoyaltyReward(requestParameters: DeleteLoyaltyRewardRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteLoyaltyRewardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a tier; its members are re-evaluated.
   */
  async deleteLoyaltyTierRaw(requestParameters: DeleteLoyaltyTierRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteLoyaltyTier.');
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
      path: `/v1/loyalty/tiers/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Delete a tier; its members are re-evaluated.
   */
  async deleteLoyaltyTier(requestParameters: DeleteLoyaltyTierRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteLoyaltyTierRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one customer: recent 50 orders, buyer profiles per platform, and stats over all of their orders.
   */
  async getCustomerRaw(requestParameters: GetCustomerRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCustomerResponse>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling getCustomer.');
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
      path: `/v1/customers/{handle}`.replace(`{${"handle"}}`, encodeURIComponent(String(requestParameters.handle))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCustomerResponseFromJSON(jsonValue));
  }

  /**
   * Get one customer: recent 50 orders, buyer profiles per platform, and stats over all of their orders.
   */
  async getCustomer(requestParameters: GetCustomerRequest, initOverrides?: RequestInit): Promise<GetCustomerResponse> {
    const response = await this.getCustomerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your private notes on a customer (empty when none). Works before their first order.
   */
  async getCustomerNoteRaw(requestParameters: GetCustomerNoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCustomerNoteResponse>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling getCustomerNote.');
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
      path: `/v1/customers/{handle}/notes`.replace(`{${"handle"}}`, encodeURIComponent(String(requestParameters.handle))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCustomerNoteResponseFromJSON(jsonValue));
  }

  /**
   * Your private notes on a customer (empty when none). Works before their first order.
   */
  async getCustomerNote(requestParameters: GetCustomerNoteRequest, initOverrides?: RequestInit): Promise<GetCustomerNoteResponse> {
    const response = await this.getCustomerNoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The buyer panel for one buyer handle: lifetime orders and spend across platforms, returns, disputes, last order, loyalty tier and points, open offers, notes and VIP / Problem flags.
   */
  async getCustomerResolveRaw(requestParameters: GetCustomerResolveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCustomerResolveResponse>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling getCustomerResolve.');
    }

    const queryParameters: any = {};

    if (requestParameters.handle !== undefined) {
      queryParameters['handle'] = requestParameters.handle;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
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
      path: `/v1/customers/resolve`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCustomerResolveResponseFromJSON(jsonValue));
  }

  /**
   * The buyer panel for one buyer handle: lifetime orders and spend across platforms, returns, disputes, last order, loyalty tier and points, open offers, notes and VIP / Problem flags.
   */
  async getCustomerResolve(requestParameters: GetCustomerResolveRequest, initOverrides?: RequestInit): Promise<GetCustomerResolveResponse> {
    const response = await this.getCustomerResolveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One loyalty NFT airdrop: member, collection, recipient wallet, transaction hash and status.
   */
  async getLoyaltyAirdropRaw(requestParameters: GetLoyaltyAirdropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LoyaltyAirdropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getLoyaltyAirdrop.');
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
      path: `/v1/loyalty/airdrops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LoyaltyAirdropResponseFromJSON(jsonValue));
  }

  /**
   * One loyalty NFT airdrop: member, collection, recipient wallet, transaction hash and status.
   */
  async getLoyaltyAirdrop(requestParameters: GetLoyaltyAirdropRequest, initOverrides?: RequestInit): Promise<LoyaltyAirdropResponse> {
    const response = await this.getLoyaltyAirdropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your loyalty club: tiers and how many members are in each.
   */
  async getLoyaltyClubRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLoyaltyClubResponse>> {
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
      path: `/v1/loyalty/club`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLoyaltyClubResponseFromJSON(jsonValue));
  }

  /**
   * Your loyalty club: tiers and how many members are in each.
   */
  async getLoyaltyClub(initOverrides?: RequestInit): Promise<GetLoyaltyClubResponse> {
    const response = await this.getLoyaltyClubRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your loyalty program: qualification (spend, orders, points), window, joining, downgrade and grace, and its tiers with typed perks.
   */
  async getLoyaltyProgramRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLoyaltyProgramResponse>> {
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
      path: `/v1/loyalty/program`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLoyaltyProgramResponseFromJSON(jsonValue));
  }

  /**
   * Your loyalty program: qualification (spend, orders, points), window, joining, downgrade and grace, and its tiers with typed perks.
   */
  async getLoyaltyProgram(initOverrides?: RequestInit): Promise<GetLoyaltyProgramResponse> {
    const response = await this.getLoyaltyProgramRaw(initOverrides);
    return await response.value();
  }

  /**
   * One member: standing, tier, progress, perks held, history and any override.
   */
  async getLoyaltyProgramMemberRaw(requestParameters: GetLoyaltyProgramMemberRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLoyaltyProgramMemberResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getLoyaltyProgramMember.');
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
      path: `/v1/loyalty/program/members/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLoyaltyProgramMemberResponseFromJSON(jsonValue));
  }

  /**
   * One member: standing, tier, progress, perks held, history and any override.
   */
  async getLoyaltyProgramMember(requestParameters: GetLoyaltyProgramMemberRequest, initOverrides?: RequestInit): Promise<GetLoyaltyProgramMemberResponse> {
    const response = await this.getLoyaltyProgramMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One buyer’s store credit account with its entry history: issued, spent at checkout, returned on refunds, expired and adjusted.
   */
  async getStoreCreditAccountRaw(requestParameters: GetStoreCreditAccountRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStoreCreditAccountResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStoreCreditAccount.');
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
      path: `/v1/store-credit/accounts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStoreCreditAccountResponseFromJSON(jsonValue));
  }

  /**
   * One buyer’s store credit account with its entry history: issued, spent at checkout, returned on refunds, expired and adjusted.
   */
  async getStoreCreditAccount(requestParameters: GetStoreCreditAccountRequest, initOverrides?: RequestInit): Promise<GetStoreCreditAccountResponse> {
    const response = await this.getStoreCreditAccountRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A customer’s store credit account at your store, or null when they hold none.
   */
  async getStoreCreditCustomerRaw(requestParameters: GetStoreCreditCustomerRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStoreCreditCustomerResponse>> {
    if (requestParameters.buyerId === null || requestParameters.buyerId === undefined) {
      throw new runtime.RequiredError('buyerId','Required parameter requestParameters.buyerId was null or undefined when calling getStoreCreditCustomer.');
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
      path: `/v1/store-credit/customers/{buyerId}`.replace(`{${"buyerId"}}`, encodeURIComponent(String(requestParameters.buyerId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStoreCreditCustomerResponseFromJSON(jsonValue));
  }

  /**
   * A customer’s store credit account at your store, or null when they hold none.
   */
  async getStoreCreditCustomer(requestParameters: GetStoreCreditCustomerRequest, initOverrides?: RequestInit): Promise<GetStoreCreditCustomerResponse> {
    const response = await this.getStoreCreditCustomerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Crossly buyer behind a customer handle (from your Crossly orders under it) and their store credit account; nulls when the handle has no single Crossly buyer.
   */
  async getStoreCreditCustomerByHandleRaw(requestParameters: GetStoreCreditCustomerByHandleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStoreCreditCustomerByHandleResponse>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling getStoreCreditCustomerByHandle.');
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
      path: `/v1/store-credit/customers/by-handle/{handle}`.replace(`{${"handle"}}`, encodeURIComponent(String(requestParameters.handle))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStoreCreditCustomerByHandleResponseFromJSON(jsonValue));
  }

  /**
   * The Crossly buyer behind a customer handle (from your Crossly orders under it) and their store credit account; nulls when the handle has no single Crossly buyer.
   */
  async getStoreCreditCustomerByHandle(requestParameters: GetStoreCreditCustomerByHandleRequest, initOverrides?: RequestInit): Promise<GetStoreCreditCustomerByHandleResponse> {
    const response = await this.getStoreCreditCustomerByHandleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your store credit policy: how many days newly issued credit lasts (null = never expires) and the bonus on returns refunded as credit (basis points).
   */
  async getStoreCreditPolicyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStoreCreditPolicyResponse>> {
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
      path: `/v1/store-credit/policy`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStoreCreditPolicyResponseFromJSON(jsonValue));
  }

  /**
   * Your store credit policy: how many days newly issued credit lasts (null = never expires) and the bonus on returns refunded as credit (basis points).
   */
  async getStoreCreditPolicy(initOverrides?: RequestInit): Promise<GetStoreCreditPolicyResponse> {
    const response = await this.getStoreCreditPolicyRaw(initOverrides);
    return await response.value();
  }

  /**
   * List aggregated customers (group-by lower(buyer_username)), each with its best avatar, display name and star rating.
   */
  async listCustomersRaw(requestParameters: ListCustomersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCustomersResponse>> {
    const queryParameters: any = {};

    if (requestParameters.search !== undefined) {
      queryParameters['search'] = requestParameters.search;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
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
      path: `/v1/customers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCustomersResponseFromJSON(jsonValue));
  }

  /**
   * List aggregated customers (group-by lower(buyer_username)), each with its best avatar, display name and star rating.
   */
  async listCustomers(requestParameters: ListCustomersRequest = {}, initOverrides?: RequestInit): Promise<ListCustomersResponse> {
    const response = await this.listCustomersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * NFT airdrops your loyalty tiers earned members: queued to send, submitted (waiting on the receipt), sent, failed (with why) or cancelled.
   */
  async listLoyaltyAirdropsRaw(requestParameters: ListLoyaltyAirdropsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLoyaltyAirdropsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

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
      path: `/v1/loyalty/airdrops`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLoyaltyAirdropsResponseFromJSON(jsonValue));
  }

  /**
   * NFT airdrops your loyalty tiers earned members: queued to send, submitted (waiting on the receipt), sent, failed (with why) or cancelled.
   */
  async listLoyaltyAirdrops(requestParameters: ListLoyaltyAirdropsRequest = {}, initOverrides?: RequestInit): Promise<ListLoyaltyAirdropsResponse> {
    const response = await this.listLoyaltyAirdropsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your loyalty club’s members, by spend with you.
   */
  async listLoyaltyMembersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLoyaltyMembersResponse>> {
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
      path: `/v1/loyalty/members`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLoyaltyMembersResponseFromJSON(jsonValue));
  }

  /**
   * Your loyalty club’s members, by spend with you.
   */
  async listLoyaltyMembers(initOverrides?: RequestInit): Promise<ListLoyaltyMembersResponse> {
    const response = await this.listLoyaltyMembersRaw(initOverrides);
    return await response.value();
  }

  /**
   * Crossly buyers who bought from you and are not loyalty members yet (q searches by name): who you can invite.
   */
  async listLoyaltyProgramInviteCandidatesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLoyaltyProgramInviteCandidatesResponse>> {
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
      path: `/v1/loyalty/program/invite-candidates`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLoyaltyProgramInviteCandidatesResponseFromJSON(jsonValue));
  }

  /**
   * Crossly buyers who bought from you and are not loyalty members yet (q searches by name): who you can invite.
   */
  async listLoyaltyProgramInviteCandidates(initOverrides?: RequestInit): Promise<ListLoyaltyProgramInviteCandidatesResponse> {
    const response = await this.listLoyaltyProgramInviteCandidatesRaw(initOverrides);
    return await response.value();
  }

  /**
   * A member’s points history: purchases, hunts, event check-ins, photo reviews, group buys, manual grants and redeemed rewards.
   */
  async listLoyaltyProgramMemberPointsRaw(requestParameters: ListLoyaltyProgramMemberPointsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLoyaltyProgramMemberPointsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listLoyaltyProgramMemberPoints.');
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
      path: `/v1/loyalty/program/members/{id}/points`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLoyaltyProgramMemberPointsResponseFromJSON(jsonValue));
  }

  /**
   * A member’s points history: purchases, hunts, event check-ins, photo reviews, group buys, manual grants and redeemed rewards.
   */
  async listLoyaltyProgramMemberPoints(requestParameters: ListLoyaltyProgramMemberPointsRequest, initOverrides?: RequestInit): Promise<ListLoyaltyProgramMemberPointsResponse> {
    const response = await this.listLoyaltyProgramMemberPointsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your loyalty members with tier, standing, grace and overrides; search, tier, status and sort filters.
   */
  async listLoyaltyProgramMembersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLoyaltyProgramMembersResponse>> {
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
      path: `/v1/loyalty/program/members`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLoyaltyProgramMembersResponseFromJSON(jsonValue));
  }

  /**
   * Your loyalty members with tier, standing, grace and overrides; search, tier, status and sort filters.
   */
  async listLoyaltyProgramMembers(initOverrides?: RequestInit): Promise<ListLoyaltyProgramMembersResponse> {
    const response = await this.listLoyaltyProgramMembersRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your loyalty rewards shelf: typed perks members buy with points, each with its cost, stock left, per-member limit and how many were redeemed.
   */
  async listLoyaltyRewardsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLoyaltyRewardsResponse>> {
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
      path: `/v1/loyalty/rewards`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLoyaltyRewardsResponseFromJSON(jsonValue));
  }

  /**
   * Your loyalty rewards shelf: typed perks members buy with points, each with its cost, stock left, per-member limit and how many were redeemed.
   */
  async listLoyaltyRewards(initOverrides?: RequestInit): Promise<ListLoyaltyRewardsResponse> {
    const response = await this.listLoyaltyRewardsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your store’s buyers with store credit: balance, the soonest expiry, newest movement; biggest balance first. `meta.totalCents` is the credit outstanding.
   */
  async listStoreCreditRaw(requestParameters: ListStoreCreditRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStoreCreditResponse>> {
    const queryParameters: any = {};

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
      path: `/v1/store-credit`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStoreCreditResponseFromJSON(jsonValue));
  }

  /**
   * Your store’s buyers with store credit: balance, the soonest expiry, newest movement; biggest balance first. `meta.totalCents` is the credit outstanding.
   */
  async listStoreCredit(requestParameters: ListStoreCreditRequest = {}, initOverrides?: RequestInit): Promise<ListStoreCreditResponse> {
    const response = await this.listStoreCreditRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Flag a customer VIP and/or Problem buyer (one flag covers them on every marketplace).
   */
  async updateCustomerFlagRaw(requestParameters: UpdateCustomerFlagOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateCustomerFlagRequest>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling updateCustomerFlag.');
    }

    if (requestParameters.updateCustomerFlagRequest === null || requestParameters.updateCustomerFlagRequest === undefined) {
      throw new runtime.RequiredError('updateCustomerFlagRequest','Required parameter requestParameters.updateCustomerFlagRequest was null or undefined when calling updateCustomerFlag.');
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
      path: `/v1/customers/{handle}/flags`.replace(`{${"handle"}}`, encodeURIComponent(String(requestParameters.handle))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateCustomerFlagRequestToJSON(requestParameters.updateCustomerFlagRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateCustomerFlagRequestFromJSON(jsonValue));
  }

  /**
   * Flag a customer VIP and/or Problem buyer (one flag covers them on every marketplace).
   */
  async updateCustomerFlag(requestParameters: UpdateCustomerFlagOperationRequest, initOverrides?: RequestInit): Promise<UpdateCustomerFlagRequest> {
    const response = await this.updateCustomerFlagRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save your private notes on a customer (an empty string clears them).
   */
  async updateCustomerNoteRaw(requestParameters: UpdateCustomerNoteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCustomerNoteResponse>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling updateCustomerNote.');
    }

    if (requestParameters.updateCustomerNoteRequest === null || requestParameters.updateCustomerNoteRequest === undefined) {
      throw new runtime.RequiredError('updateCustomerNoteRequest','Required parameter requestParameters.updateCustomerNoteRequest was null or undefined when calling updateCustomerNote.');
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
      path: `/v1/customers/{handle}/notes`.replace(`{${"handle"}}`, encodeURIComponent(String(requestParameters.handle))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateCustomerNoteRequestToJSON(requestParameters.updateCustomerNoteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCustomerNoteResponseFromJSON(jsonValue));
  }

  /**
   * Save your private notes on a customer (an empty string clears them).
   */
  async updateCustomerNote(requestParameters: UpdateCustomerNoteOperationRequest, initOverrides?: RequestInit): Promise<GetCustomerNoteResponse> {
    const response = await this.updateCustomerNoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create or update your loyalty club: name, on/off, and up to 6 spend tiers each with a discount (≤ 30%) and perks.
   */
  async updateLoyaltyClubRaw(requestParameters: UpdateLoyaltyClubOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLoyaltyClubResponse>> {
    if (requestParameters.updateLoyaltyClubRequest === null || requestParameters.updateLoyaltyClubRequest === undefined) {
      throw new runtime.RequiredError('updateLoyaltyClubRequest','Required parameter requestParameters.updateLoyaltyClubRequest was null or undefined when calling updateLoyaltyClub.');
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
      path: `/v1/loyalty/club`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLoyaltyClubRequestToJSON(requestParameters.updateLoyaltyClubRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLoyaltyClubResponseFromJSON(jsonValue));
  }

  /**
   * Create or update your loyalty club: name, on/off, and up to 6 spend tiers each with a discount (≤ 30%) and perks.
   */
  async updateLoyaltyClub(requestParameters: UpdateLoyaltyClubOperationRequest, initOverrides?: RequestInit): Promise<GetLoyaltyClubResponse> {
    const response = await this.updateLoyaltyClubRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create or update your loyalty program settings.
   */
  async updateLoyaltyProgramRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateLoyaltyProgramResponse>> {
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
      path: `/v1/loyalty/program`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateLoyaltyProgramResponseFromJSON(jsonValue));
  }

  /**
   * Create or update your loyalty program settings.
   */
  async updateLoyaltyProgram(initOverrides?: RequestInit): Promise<UpdateLoyaltyProgramResponse> {
    const response = await this.updateLoyaltyProgramRaw(initOverrides);
    return await response.value();
  }

  /**
   * Replace the rewards shelf (up to 50 rewards). A price perk (% off, $ off, free shipping) is redeemed as a single-use code.
   */
  async updateLoyaltyRewardRaw(requestParameters: UpdateLoyaltyRewardOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLoyaltyRewardsResponse>> {
    if (requestParameters.updateLoyaltyRewardRequest === null || requestParameters.updateLoyaltyRewardRequest === undefined) {
      throw new runtime.RequiredError('updateLoyaltyRewardRequest','Required parameter requestParameters.updateLoyaltyRewardRequest was null or undefined when calling updateLoyaltyReward.');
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
      path: `/v1/loyalty/rewards`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLoyaltyRewardRequestToJSON(requestParameters.updateLoyaltyRewardRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLoyaltyRewardsResponseFromJSON(jsonValue));
  }

  /**
   * Replace the rewards shelf (up to 50 rewards). A price perk (% off, $ off, free shipping) is redeemed as a single-use code.
   */
  async updateLoyaltyReward(requestParameters: UpdateLoyaltyRewardOperationRequest, initOverrides?: RequestInit): Promise<ListLoyaltyRewardsResponse> {
    const response = await this.updateLoyaltyRewardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a reward to the shelf, or replace the one with this id.
   */
  async updateLoyaltyRewardByRewardIdRaw(requestParameters: UpdateLoyaltyRewardByRewardIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateLoyaltyRewardByRewardIdResponse>> {
    if (requestParameters.rewardId === null || requestParameters.rewardId === undefined) {
      throw new runtime.RequiredError('rewardId','Required parameter requestParameters.rewardId was null or undefined when calling updateLoyaltyRewardByRewardId.');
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
      path: `/v1/loyalty/rewards/{rewardId}`.replace(`{${"rewardId"}}`, encodeURIComponent(String(requestParameters.rewardId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateLoyaltyRewardByRewardIdResponseFromJSON(jsonValue));
  }

  /**
   * Add a reward to the shelf, or replace the one with this id.
   */
  async updateLoyaltyRewardByRewardId(requestParameters: UpdateLoyaltyRewardByRewardIdRequest, initOverrides?: RequestInit): Promise<UpdateLoyaltyRewardByRewardIdResponse> {
    const response = await this.updateLoyaltyRewardByRewardIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace a tier. Members holding it get the edited perks.
   */
  async updateLoyaltyTierRaw(requestParameters: UpdateLoyaltyTierRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLoyaltyTierResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateLoyaltyTier.');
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
      path: `/v1/loyalty/tiers/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLoyaltyTierResponseFromJSON(jsonValue));
  }

  /**
   * Replace a tier. Members holding it get the edited perks.
   */
  async updateLoyaltyTier(requestParameters: UpdateLoyaltyTierRequest, initOverrides?: RequestInit): Promise<CreateLoyaltyTierResponse> {
    const response = await this.updateLoyaltyTierRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace the store credit policy: expiryDays (1-3650 or null) and returnBonusBps (0-5000). Applies to credit issued from now on.
   */
  async updateStoreCreditPolicyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStoreCreditPolicyResponse>> {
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
      path: `/v1/store-credit/policy`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStoreCreditPolicyResponseFromJSON(jsonValue));
  }

  /**
   * Replace the store credit policy: expiryDays (1-3650 or null) and returnBonusBps (0-5000). Applies to credit issued from now on.
   */
  async updateStoreCreditPolicy(initOverrides?: RequestInit): Promise<GetStoreCreditPolicyResponse> {
    const response = await this.updateStoreCreditPolicyRaw(initOverrides);
    return await response.value();
  }

}

export enum ListLoyaltyAirdropsStatusEnum {
  Cancelled = 'cancelled',
  Sent = 'sent',
  Failed = 'failed',
  Queued = 'queued',
  Submitted = 'submitted'
}
