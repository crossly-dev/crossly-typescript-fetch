import * as runtime from '../runtime.ts';
import {
  CreateFundingApplyRequest,
  CreateFundingApplyRequestFromJSON,
  CreateFundingApplyRequestToJSON,
  CreateFundingApplyResponse,
  CreateFundingApplyResponseFromJSON,
  CreateFundingApplyResponseToJSON,
  CreateFundingDrawQuoteRequest,
  CreateFundingDrawQuoteRequestFromJSON,
  CreateFundingDrawQuoteRequestToJSON,
  CreateFundingDrawQuoteResponse,
  CreateFundingDrawQuoteResponseFromJSON,
  CreateFundingDrawQuoteResponseToJSON,
  CreateFundingDrawRejectResponse,
  CreateFundingDrawRejectResponseFromJSON,
  CreateFundingDrawRejectResponseToJSON,
  CreateFundingDrawRequest,
  CreateFundingDrawRequestFromJSON,
  CreateFundingDrawRequestToJSON,
  CreateFundingDrawResponse,
  CreateFundingDrawResponseFromJSON,
  CreateFundingDrawResponseToJSON,
  CreateFundingDrawUseRequest,
  CreateFundingDrawUseRequestFromJSON,
  CreateFundingDrawUseRequestToJSON,
  CreateFundingDrawUseResponse,
  CreateFundingDrawUseResponseFromJSON,
  CreateFundingDrawUseResponseToJSON,
  CreateFundingInvoiceFileRequest,
  CreateFundingInvoiceFileRequestFromJSON,
  CreateFundingInvoiceFileRequestToJSON,
  CreateFundingInvoiceFileResponse,
  CreateFundingInvoiceFileResponseFromJSON,
  CreateFundingInvoiceFileResponseToJSON,
  CreateFundingPayCrosslyFeeRequest,
  CreateFundingPayCrosslyFeeRequestFromJSON,
  CreateFundingPayCrosslyFeeRequestToJSON,
  CreateFundingPayCrosslyFeeResponse,
  CreateFundingPayCrosslyFeeResponseFromJSON,
  CreateFundingPayCrosslyFeeResponseToJSON,
  CreateFundingPayShippingLabelRequest,
  CreateFundingPayShippingLabelRequestFromJSON,
  CreateFundingPayShippingLabelRequestToJSON,
  CreateFundingPayShippingLabelResponse,
  CreateFundingPayShippingLabelResponseFromJSON,
  CreateFundingPayShippingLabelResponseToJSON,
  CreateFundingPayVaultFeeRequest,
  CreateFundingPayVaultFeeRequestFromJSON,
  CreateFundingPayVaultFeeRequestToJSON,
  CreateFundingPayVaultFeeResponse,
  CreateFundingPayVaultFeeResponseFromJSON,
  CreateFundingPayVaultFeeResponseToJSON,
  CreateFundingPoolStakeRequest,
  CreateFundingPoolStakeRequestFromJSON,
  CreateFundingPoolStakeRequestToJSON,
  CreateFundingPoolStakeResponse,
  CreateFundingPoolStakeResponseFromJSON,
  CreateFundingPoolStakeResponseToJSON,
  CreateFundingPoolUnstakeRequest,
  CreateFundingPoolUnstakeRequestFromJSON,
  CreateFundingPoolUnstakeRequestToJSON,
  CreateFundingRepayRequest,
  CreateFundingRepayRequestFromJSON,
  CreateFundingRepayRequestToJSON,
  CreateFundingRepayResponse,
  CreateFundingRepayResponseFromJSON,
  CreateFundingRepayResponseToJSON,
  CreateFundingWaitlistRequest,
  CreateFundingWaitlistRequestFromJSON,
  CreateFundingWaitlistRequestToJSON,
  CreateFundingWaitlistResponse,
  CreateFundingWaitlistResponseFromJSON,
  CreateFundingWaitlistResponseToJSON,
  DeleteFundingMemberResponse,
  DeleteFundingMemberResponseFromJSON,
  DeleteFundingMemberResponseToJSON,
  FundingPoolResponse,
  FundingPoolResponseFromJSON,
  FundingPoolResponseToJSON,
  GetFundingControlResponse,
  GetFundingControlResponseFromJSON,
  GetFundingControlResponseToJSON,
  GetFundingDrawInvoiceResponse,
  GetFundingDrawInvoiceResponseFromJSON,
  GetFundingDrawInvoiceResponseToJSON,
  GetFundingDrawResponse,
  GetFundingDrawResponseFromJSON,
  GetFundingDrawResponseToJSON,
  GetFundingInvoiceAdvanceEligibilityResponse,
  GetFundingInvoiceAdvanceEligibilityResponseFromJSON,
  GetFundingInvoiceAdvanceEligibilityResponseToJSON,
  GetFundingLineResponse,
  GetFundingLineResponseFromJSON,
  GetFundingLineResponseToJSON,
  GetFundingOfferResponse,
  GetFundingOfferResponseFromJSON,
  GetFundingOfferResponseToJSON,
  GetFundingPoolResponse,
  GetFundingPoolResponseFromJSON,
  GetFundingPoolResponseToJSON,
  GetFundingSpendableResponse,
  GetFundingSpendableResponseFromJSON,
  GetFundingSpendableResponseToJSON,
  GetFundingStatementResponse,
  GetFundingStatementResponseFromJSON,
  GetFundingStatementResponseToJSON,
  ListFundingApprovalsResponse,
  ListFundingApprovalsResponseFromJSON,
  ListFundingApprovalsResponseToJSON,
  ListFundingDrawsResponse,
  ListFundingDrawsResponseFromJSON,
  ListFundingDrawsResponseToJSON,
  ListFundingReceiptsResponse,
  ListFundingReceiptsResponseFromJSON,
  ListFundingReceiptsResponseToJSON,
  ListFundingRepaymentsResponse,
  ListFundingRepaymentsResponseFromJSON,
  ListFundingRepaymentsResponseToJSON,
  NoteRequest,
  NoteRequestFromJSON,
  NoteRequestToJSON,
  UpdateFundingAutorepayRequest,
  UpdateFundingAutorepayRequestFromJSON,
  UpdateFundingAutorepayRequestToJSON,
  UpdateFundingAutorepayResponse,
  UpdateFundingAutorepayResponseFromJSON,
  UpdateFundingAutorepayResponseToJSON,
  UpdateFundingControlRequest,
  UpdateFundingControlRequestFromJSON,
  UpdateFundingControlRequestToJSON,
  UpdateFundingControlResponse,
  UpdateFundingControlResponseFromJSON,
  UpdateFundingControlResponseToJSON,
  UpdateFundingMemberRequest,
  UpdateFundingMemberRequestFromJSON,
  UpdateFundingMemberRequestToJSON,
  UpdateFundingMemberResponse,
  UpdateFundingMemberResponseFromJSON,
  UpdateFundingMemberResponseToJSON,
} from '../models/index.ts';

export interface CreateFundingApplyOperationRequest {
  createFundingApplyRequest: CreateFundingApplyRequest;
}

export interface CreateFundingDrawOperationRequest {
  createFundingDrawRequest: CreateFundingDrawRequest;
}

export interface CreateFundingDrawApproveRequest {
  id: string;
  noteRequest?: NoteRequest;
}

export interface CreateFundingDrawQuoteOperationRequest {
  createFundingDrawQuoteRequest: CreateFundingDrawQuoteRequest;
}

export interface CreateFundingDrawRejectRequest {
  id: string;
  noteRequest?: NoteRequest;
}

export interface CreateFundingDrawUseOperationRequest {
  createFundingDrawUseRequest: CreateFundingDrawUseRequest;
}

export interface CreateFundingInvoiceFileOperationRequest {
  createFundingInvoiceFileRequest: CreateFundingInvoiceFileRequest;
}

export interface CreateFundingPayCrosslyFeeOperationRequest {
  createFundingPayCrosslyFeeRequest: CreateFundingPayCrosslyFeeRequest;
}

export interface CreateFundingPayShippingLabelOperationRequest {
  createFundingPayShippingLabelRequest: CreateFundingPayShippingLabelRequest;
}

export interface CreateFundingPayVaultFeeOperationRequest {
  createFundingPayVaultFeeRequest: CreateFundingPayVaultFeeRequest;
}

export interface CreateFundingPoolStakeOperationRequest {
  createFundingPoolStakeRequest: CreateFundingPoolStakeRequest;
}

export interface CreateFundingPoolUnstakeOperationRequest {
  createFundingPoolUnstakeRequest: CreateFundingPoolUnstakeRequest;
}

export interface CreateFundingPoolUnstakeCancelRequest {
  id: string;
}

export interface CreateFundingRepayOperationRequest {
  createFundingRepayRequest: CreateFundingRepayRequest;
}

export interface CreateFundingWaitlistOperationRequest {
  createFundingWaitlistRequest?: CreateFundingWaitlistRequest;
}

export interface DeleteFundingMemberRequest {
  memberUserId: string;
}

export interface GetFundingDrawRequest {
  id: string;
}

export interface GetFundingDrawInvoiceRequest {
  id: string;
}

export interface ListFundingReceiptsRequest {
  limit?: number;
}

export interface UpdateFundingAutorepayOperationRequest {
  updateFundingAutorepayRequest: UpdateFundingAutorepayRequest;
}

export interface UpdateFundingControlOperationRequest {
  updateFundingControlRequest: UpdateFundingControlRequest;
}

export interface UpdateFundingMemberOperationRequest {
  memberUserId: string;
  updateFundingMemberRequest: UpdateFundingMemberRequest;
}

export class FundingApi extends runtime.BaseAPI {

  /**
   * Apply for Crossly Funding. Decided at once on the checklist rules: approved opens your line (limit = 25% of 90 days of settled Crossly payouts), declined lists why, needs_review goes to a person.
   */
  async createFundingApplyRaw(requestParameters: CreateFundingApplyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingApplyResponse>> {
    if (requestParameters.createFundingApplyRequest === null || requestParameters.createFundingApplyRequest === undefined) {
      throw new runtime.RequiredError('createFundingApplyRequest','Required parameter requestParameters.createFundingApplyRequest was null or undefined when calling createFundingApply.');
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
      path: `/v1/funding/apply`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingApplyRequestToJSON(requestParameters.createFundingApplyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingApplyResponseFromJSON(jsonValue));
  }

  /**
   * Apply for Crossly Funding. Decided at once on the checklist rules: approved opens your line (limit = 25% of 90 days of settled Crossly payouts), declined lists why, needs_review goes to a person.
   */
  async createFundingApply(requestParameters: CreateFundingApplyOperationRequest, initOverrides?: RequestInit): Promise<CreateFundingApplyResponse> {
    const response = await this.createFundingApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Draw on your line for a supplier order. Send the supplier, the invoice (an uploaded invoiceFileId from POST /v1/funding/invoice-files, a reference, or a URL) and the APR from the quote you accepted (acceptedAprBps); refused if your rate changed. The advance is held as in-platform Crossly balance, never cash. Idempotent on idempotencyKey.
   */
  async createFundingDrawRaw(requestParameters: CreateFundingDrawOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingDrawResponse>> {
    if (requestParameters.createFundingDrawRequest === null || requestParameters.createFundingDrawRequest === undefined) {
      throw new runtime.RequiredError('createFundingDrawRequest','Required parameter requestParameters.createFundingDrawRequest was null or undefined when calling createFundingDraw.');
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
      path: `/v1/funding/draws`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingDrawRequestToJSON(requestParameters.createFundingDrawRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingDrawResponseFromJSON(jsonValue));
  }

  /**
   * Draw on your line for a supplier order. Send the supplier, the invoice (an uploaded invoiceFileId from POST /v1/funding/invoice-files, a reference, or a URL) and the APR from the quote you accepted (acceptedAprBps); refused if your rate changed. The advance is held as in-platform Crossly balance, never cash. Idempotent on idempotencyKey.
   */
  async createFundingDraw(requestParameters: CreateFundingDrawOperationRequest, initOverrides?: RequestInit): Promise<CreateFundingDrawResponse> {
    const response = await this.createFundingDrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Approve a held draw. The two-person rule needs two distinct approvers; the requester never approves their own.
   */
  async createFundingDrawApproveRaw(requestParameters: CreateFundingDrawApproveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingDrawRejectResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createFundingDrawApprove.');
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
      path: `/v1/funding/draws/{id}/approve`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: NoteRequestToJSON(requestParameters.noteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingDrawRejectResponseFromJSON(jsonValue));
  }

  /**
   * Approve a held draw. The two-person rule needs two distinct approvers; the requester never approves their own.
   */
  async createFundingDrawApprove(requestParameters: CreateFundingDrawApproveRequest, initOverrides?: RequestInit): Promise<CreateFundingDrawRejectResponse> {
    const response = await this.createFundingDrawApproveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The disclosure for a draw of amountCents: APR, the simple-interest fee for the full term, the total and the due date, plus your available headroom. Nothing is drawn.
   */
  async createFundingDrawQuoteRaw(requestParameters: CreateFundingDrawQuoteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingDrawQuoteResponse>> {
    if (requestParameters.createFundingDrawQuoteRequest === null || requestParameters.createFundingDrawQuoteRequest === undefined) {
      throw new runtime.RequiredError('createFundingDrawQuoteRequest','Required parameter requestParameters.createFundingDrawQuoteRequest was null or undefined when calling createFundingDrawQuote.');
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
      path: `/v1/funding/draws/quote`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingDrawQuoteRequestToJSON(requestParameters.createFundingDrawQuoteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingDrawQuoteResponseFromJSON(jsonValue));
  }

  /**
   * The disclosure for a draw of amountCents: APR, the simple-interest fee for the full term, the total and the due date, plus your available headroom. Nothing is drawn.
   */
  async createFundingDrawQuote(requestParameters: CreateFundingDrawQuoteOperationRequest, initOverrides?: RequestInit): Promise<CreateFundingDrawQuoteResponse> {
    const response = await this.createFundingDrawQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reject a held draw. Nothing was drawn, so nothing is owed.
   */
  async createFundingDrawRejectRaw(requestParameters: CreateFundingDrawRejectRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingDrawRejectResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createFundingDrawReject.');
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
      path: `/v1/funding/draws/{id}/reject`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: NoteRequestToJSON(requestParameters.noteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingDrawRejectResponseFromJSON(jsonValue));
  }

  /**
   * Reject a held draw. Nothing was drawn, so nothing is owed.
   */
  async createFundingDrawReject(requestParameters: CreateFundingDrawRejectRequest, initOverrides?: RequestInit): Promise<CreateFundingDrawRejectResponse> {
    const response = await this.createFundingDrawRejectRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Request a draw for an approved use. Refused by the spend controls, held for approval (stage requested — no debt until disbursed), or disbursed at once as restricted funding CBX. A DEBT with interest: show the disclosure first.
   */
  async createFundingDrawUseRaw(requestParameters: CreateFundingDrawUseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingDrawUseResponse>> {
    if (requestParameters.createFundingDrawUseRequest === null || requestParameters.createFundingDrawUseRequest === undefined) {
      throw new runtime.RequiredError('createFundingDrawUseRequest','Required parameter requestParameters.createFundingDrawUseRequest was null or undefined when calling createFundingDrawUse.');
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
      path: `/v1/funding/draws/use`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingDrawUseRequestToJSON(requestParameters.createFundingDrawUseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingDrawUseResponseFromJSON(jsonValue));
  }

  /**
   * Request a draw for an approved use. Refused by the spend controls, held for approval (stage requested — no debt until disbursed), or disbursed at once as restricted funding CBX. A DEBT with interest: show the disclosure first.
   */
  async createFundingDrawUse(requestParameters: CreateFundingDrawUseOperationRequest, initOverrides?: RequestInit): Promise<CreateFundingDrawUseResponse> {
    const response = await this.createFundingDrawUseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sign an upload for a supplier invoice: a PDF or image (application/pdf, image/jpeg, image/png, image/webp, image/heic) of at most 15 MB. PUT the bytes to uploadUrl with the same Content-Type and exactly contentLength bytes, then draw with invoiceFileId = file.id. Stored privately; one draw per file.
   */
  async createFundingInvoiceFileRaw(requestParameters: CreateFundingInvoiceFileOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingInvoiceFileResponse>> {
    if (requestParameters.createFundingInvoiceFileRequest === null || requestParameters.createFundingInvoiceFileRequest === undefined) {
      throw new runtime.RequiredError('createFundingInvoiceFileRequest','Required parameter requestParameters.createFundingInvoiceFileRequest was null or undefined when calling createFundingInvoiceFile.');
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
      path: `/v1/funding/invoice-files`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingInvoiceFileRequestToJSON(requestParameters.createFundingInvoiceFileRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingInvoiceFileResponseFromJSON(jsonValue));
  }

  /**
   * Sign an upload for a supplier invoice: a PDF or image (application/pdf, image/jpeg, image/png, image/webp, image/heic) of at most 15 MB. PUT the bytes to uploadUrl with the same Content-Type and exactly contentLength bytes, then draw with invoiceFileId = file.id. Stored privately; one draw per file.
   */
  async createFundingInvoiceFile(requestParameters: CreateFundingInvoiceFileOperationRequest, initOverrides?: RequestInit): Promise<CreateFundingInvoiceFileResponse> {
    const response = await this.createFundingInvoiceFileRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pay an open invoice of your Crossly plan with restricted funding CBX (no card is charged; the invoice is marked paid). Idempotent per invoice.
   */
  async createFundingPayCrosslyFeeRaw(requestParameters: CreateFundingPayCrosslyFeeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingPayCrosslyFeeResponse>> {
    if (requestParameters.createFundingPayCrosslyFeeRequest === null || requestParameters.createFundingPayCrosslyFeeRequest === undefined) {
      throw new runtime.RequiredError('createFundingPayCrosslyFeeRequest','Required parameter requestParameters.createFundingPayCrosslyFeeRequest was null or undefined when calling createFundingPayCrosslyFee.');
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
      path: `/v1/funding/pay/crossly-fees`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingPayCrosslyFeeRequestToJSON(requestParameters.createFundingPayCrosslyFeeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingPayCrosslyFeeResponseFromJSON(jsonValue));
  }

  /**
   * Pay an open invoice of your Crossly plan with restricted funding CBX (no card is charged; the invoice is marked paid). Idempotent per invoice.
   */
  async createFundingPayCrosslyFee(requestParameters: CreateFundingPayCrosslyFeeOperationRequest, initOverrides?: RequestInit): Promise<CreateFundingPayCrosslyFeeResponse> {
    const response = await this.createFundingPayCrosslyFeeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Top up your shipping wallet with restricted funding CBX; labels you buy are then debited from it. Idempotent on idempotencyKey. Refused when the spend controls forbid shipping labels or it is over your approval threshold with no approved draw.
   */
  async createFundingPayShippingLabelRaw(requestParameters: CreateFundingPayShippingLabelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingPayShippingLabelResponse>> {
    if (requestParameters.createFundingPayShippingLabelRequest === null || requestParameters.createFundingPayShippingLabelRequest === undefined) {
      throw new runtime.RequiredError('createFundingPayShippingLabelRequest','Required parameter requestParameters.createFundingPayShippingLabelRequest was null or undefined when calling createFundingPayShippingLabel.');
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
      path: `/v1/funding/pay/shipping-labels`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingPayShippingLabelRequestToJSON(requestParameters.createFundingPayShippingLabelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingPayShippingLabelResponseFromJSON(jsonValue));
  }

  /**
   * Top up your shipping wallet with restricted funding CBX; labels you buy are then debited from it. Idempotent on idempotencyKey. Refused when the spend controls forbid shipping labels or it is over your approval threshold with no approved draw.
   */
  async createFundingPayShippingLabel(requestParameters: CreateFundingPayShippingLabelOperationRequest, initOverrides?: RequestInit): Promise<CreateFundingPayShippingLabelResponse> {
    const response = await this.createFundingPayShippingLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ship a stored Vault unit home and pay its fee (shipping, storage owed, early withdrawal) with restricted funding CBX instead of your card.
   */
  async createFundingPayVaultFeeRaw(requestParameters: CreateFundingPayVaultFeeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingPayVaultFeeResponse>> {
    if (requestParameters.createFundingPayVaultFeeRequest === null || requestParameters.createFundingPayVaultFeeRequest === undefined) {
      throw new runtime.RequiredError('createFundingPayVaultFeeRequest','Required parameter requestParameters.createFundingPayVaultFeeRequest was null or undefined when calling createFundingPayVaultFee.');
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
      path: `/v1/funding/pay/vault-fees`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingPayVaultFeeRequestToJSON(requestParameters.createFundingPayVaultFeeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingPayVaultFeeResponseFromJSON(jsonValue));
  }

  /**
   * Ship a stored Vault unit home and pay its fee (shipping, storage owed, early withdrawal) with restricted funding CBX instead of your card.
   */
  async createFundingPayVaultFee(requestParameters: CreateFundingPayVaultFeeOperationRequest, initOverrides?: RequestInit): Promise<CreateFundingPayVaultFeeResponse> {
    const response = await this.createFundingPayVaultFeeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stake earned CBX into the funding pool. Refused, with the reason, until the pool is live and staking is open.
   */
  async createFundingPoolStakeRaw(requestParameters: CreateFundingPoolStakeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingPoolStakeResponse>> {
    if (requestParameters.createFundingPoolStakeRequest === null || requestParameters.createFundingPoolStakeRequest === undefined) {
      throw new runtime.RequiredError('createFundingPoolStakeRequest','Required parameter requestParameters.createFundingPoolStakeRequest was null or undefined when calling createFundingPoolStake.');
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
      path: `/v1/funding/pool/stake`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingPoolStakeRequestToJSON(requestParameters.createFundingPoolStakeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingPoolStakeResponseFromJSON(jsonValue));
  }

  /**
   * Stake earned CBX into the funding pool. Refused, with the reason, until the pool is live and staking is open.
   */
  async createFundingPoolStake(requestParameters: CreateFundingPoolStakeOperationRequest, initOverrides?: RequestInit): Promise<CreateFundingPoolStakeResponse> {
    const response = await this.createFundingPoolStakeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Queue an unstake. Paid first-in first-out once your lockup has passed.
   */
  async createFundingPoolUnstakeRaw(requestParameters: CreateFundingPoolUnstakeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<FundingPoolResponse>> {
    if (requestParameters.createFundingPoolUnstakeRequest === null || requestParameters.createFundingPoolUnstakeRequest === undefined) {
      throw new runtime.RequiredError('createFundingPoolUnstakeRequest','Required parameter requestParameters.createFundingPoolUnstakeRequest was null or undefined when calling createFundingPoolUnstake.');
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
      path: `/v1/funding/pool/unstake`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingPoolUnstakeRequestToJSON(requestParameters.createFundingPoolUnstakeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => FundingPoolResponseFromJSON(jsonValue));
  }

  /**
   * Queue an unstake. Paid first-in first-out once your lockup has passed.
   */
  async createFundingPoolUnstake(requestParameters: CreateFundingPoolUnstakeOperationRequest, initOverrides?: RequestInit): Promise<FundingPoolResponse> {
    const response = await this.createFundingPoolUnstakeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a queued unstake that has not been paid yet.
   */
  async createFundingPoolUnstakeCancelRaw(requestParameters: CreateFundingPoolUnstakeCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<FundingPoolResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createFundingPoolUnstakeCancel.');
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
      path: `/v1/funding/pool/unstake/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => FundingPoolResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a queued unstake that has not been paid yet.
   */
  async createFundingPoolUnstakeCancel(requestParameters: CreateFundingPoolUnstakeCancelRequest, initOverrides?: RequestInit): Promise<FundingPoolResponse> {
    const response = await this.createFundingPoolUnstakeCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join the staker waitlist: told the moment staking into the funding pool opens.
   */
  async createFundingPoolWaitlistRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<FundingPoolResponse>> {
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
      path: `/v1/funding/pool/waitlist`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => FundingPoolResponseFromJSON(jsonValue));
  }

  /**
   * Join the staker waitlist: told the moment staking into the funding pool opens.
   */
  async createFundingPoolWaitlist(initOverrides?: RequestInit): Promise<FundingPoolResponse> {
    const response = await this.createFundingPoolWaitlistRaw(initOverrides);
    return await response.value();
  }

  /**
   * Repay. source \"balance\" (default) takes it from your available Stripe payout balance and applies it at once. source \"card\" returns a PaymentIntent client secret to confirm with Stripe; source \"checkout\" returns checkoutUrl, a hosted Stripe Checkout page the seller pays on (no Stripe SDK needed). source \"cbx\" pays early from your EARNED CBX at the obligation rate (granted and funding CBX never repay a line) and applies at once. Card and checkout apply when the payment succeeds. Never more than you owe; idempotent on idempotencyKey.
   */
  async createFundingRepayRaw(requestParameters: CreateFundingRepayOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingRepayResponse>> {
    if (requestParameters.createFundingRepayRequest === null || requestParameters.createFundingRepayRequest === undefined) {
      throw new runtime.RequiredError('createFundingRepayRequest','Required parameter requestParameters.createFundingRepayRequest was null or undefined when calling createFundingRepay.');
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
      path: `/v1/funding/repay`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingRepayRequestToJSON(requestParameters.createFundingRepayRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingRepayResponseFromJSON(jsonValue));
  }

  /**
   * Repay. source \"balance\" (default) takes it from your available Stripe payout balance and applies it at once. source \"card\" returns a PaymentIntent client secret to confirm with Stripe; source \"checkout\" returns checkoutUrl, a hosted Stripe Checkout page the seller pays on (no Stripe SDK needed). source \"cbx\" pays early from your EARNED CBX at the obligation rate (granted and funding CBX never repay a line) and applies at once. Card and checkout apply when the payment succeeds. Never more than you owe; idempotent on idempotencyKey.
   */
  async createFundingRepay(requestParameters: CreateFundingRepayOperationRequest, initOverrides?: RequestInit): Promise<CreateFundingRepayResponse> {
    const response = await this.createFundingRepayRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask to be told when Crossly Funding opens (while the funding pool holds no capital). Idempotent: one entry per seller, the first ask keeps its place; requestedAmountCents (optional) is the amount you have in mind, never a limit. You are notified once, the first time the pool can lend.
   */
  async createFundingWaitlistRaw(requestParameters: CreateFundingWaitlistOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateFundingWaitlistResponse>> {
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
      path: `/v1/funding/waitlist`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingWaitlistRequestToJSON(requestParameters.createFundingWaitlistRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateFundingWaitlistResponseFromJSON(jsonValue));
  }

  /**
   * Ask to be told when Crossly Funding opens (while the funding pool holds no capital). Idempotent: one entry per seller, the first ask keeps its place; requestedAmountCents (optional) is the amount you have in mind, never a limit. You are notified once, the first time the pool can lend.
   */
  async createFundingWaitlist(requestParameters: CreateFundingWaitlistOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateFundingWaitlistResponse> {
    const response = await this.createFundingWaitlistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a team member’s funding limit: they can no longer draw.
   */
  async deleteFundingMemberRaw(requestParameters: DeleteFundingMemberRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteFundingMemberResponse>> {
    if (requestParameters.memberUserId === null || requestParameters.memberUserId === undefined) {
      throw new runtime.RequiredError('memberUserId','Required parameter requestParameters.memberUserId was null or undefined when calling deleteFundingMember.');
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
      path: `/v1/funding/members/{memberUserId}`.replace(`{${"memberUserId"}}`, encodeURIComponent(String(requestParameters.memberUserId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteFundingMemberResponseFromJSON(jsonValue));
  }

  /**
   * Remove a team member’s funding limit: they can no longer draw.
   */
  async deleteFundingMember(requestParameters: DeleteFundingMemberRequest, initOverrides?: RequestInit): Promise<DeleteFundingMemberResponse> {
    const response = await this.deleteFundingMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your funding spend controls: approved uses, supplier allow/block lists, the approval threshold, the two-person rule and each team member’s funding limit.
   */
  async getFundingControlRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetFundingControlResponse>> {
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
      path: `/v1/funding/controls`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetFundingControlResponseFromJSON(jsonValue));
  }

  /**
   * Your funding spend controls: approved uses, supplier allow/block lists, the approval threshold, the two-person rule and each team member’s funding limit.
   */
  async getFundingControl(initOverrides?: RequestInit): Promise<GetFundingControlResponse> {
    const response = await this.getFundingControlRaw(initOverrides);
    return await response.value();
  }

  /**
   * One draw: amount, use, supplier, stage and its timeline (requested → approved → disbursed → spent → repaid).
   */
  async getFundingDrawRaw(requestParameters: GetFundingDrawRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetFundingDrawResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getFundingDraw.');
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
      path: `/v1/funding/draws/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetFundingDrawResponseFromJSON(jsonValue));
  }

  /**
   * One draw: amount, use, supplier, stage and its timeline (requested → approved → disbursed → spent → repaid).
   */
  async getFundingDraw(requestParameters: GetFundingDrawRequest, initOverrides?: RequestInit): Promise<GetFundingDrawResponse> {
    const response = await this.getFundingDrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A 15-minute signed link to a draw\'s uploaded supplier invoice, with the file\'s name, type and size. 404 when the draw has no uploaded file.
   */
  async getFundingDrawInvoiceRaw(requestParameters: GetFundingDrawInvoiceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetFundingDrawInvoiceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getFundingDrawInvoice.');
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
      path: `/v1/funding/draws/{id}/invoice`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetFundingDrawInvoiceResponseFromJSON(jsonValue));
  }

  /**
   * A 15-minute signed link to a draw\'s uploaded supplier invoice, with the file\'s name, type and size. 404 when the draw has no uploaded file.
   */
  async getFundingDrawInvoice(requestParameters: GetFundingDrawInvoiceRequest, initOverrides?: RequestInit): Promise<GetFundingDrawInvoiceResponse> {
    const response = await this.getFundingDrawInvoiceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What your Crossly Funding line could advance against your open wholesale invoices: per invoice its balance due, the advance at the rate (80%), what the line can cover now within its headroom (earliest due first), and why not (overdue, no line, line unavailable, over headroom). Eligibility only: an advance cannot be drawn against an invoice yet. X-Storefront-Id narrows to one store.
   */
  async getFundingInvoiceAdvanceEligibilityRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetFundingInvoiceAdvanceEligibilityResponse>> {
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
      path: `/v1/funding/invoice-advance-eligibility`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetFundingInvoiceAdvanceEligibilityResponseFromJSON(jsonValue));
  }

  /**
   * What your Crossly Funding line could advance against your open wholesale invoices: per invoice its balance due, the advance at the rate (80%), what the line can cover now within its headroom (earliest due first), and why not (overdue, no line, line unavailable, over headroom). Eligibility only: an advance cannot be drawn against an invoice yet. X-Storefront-Id narrows to one store.
   */
  async getFundingInvoiceAdvanceEligibility(initOverrides?: RequestInit): Promise<GetFundingInvoiceAdvanceEligibilityResponse> {
    const response = await this.getFundingInvoiceAdvanceEligibilityRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your line: limit, available, outstanding (principal + interest), APR, interest accrued since the last posting, the payoff figure, next due date, anything overdue, the per-draw schedule and your auto-repay share.
   */
  async getFundingLineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetFundingLineResponse>> {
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
      path: `/v1/funding/line`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetFundingLineResponseFromJSON(jsonValue));
  }

  /**
   * Your line: limit, available, outstanding (principal + interest), APR, interest accrued since the last posting, the payoff figure, next due date, anything overdue, the per-draw schedule and your auto-repay share.
   */
  async getFundingLine(initOverrides?: RequestInit): Promise<GetFundingLineResponse> {
    const response = await this.getFundingLineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your pre-qualified Crossly Funding limit and the eligibility checklist: each rule, whether you pass it, and what to do if not. Works with or without a line.
   */
  async getFundingOfferRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetFundingOfferResponse>> {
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
      path: `/v1/funding/offer`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetFundingOfferResponseFromJSON(jsonValue));
  }

  /**
   * Your pre-qualified Crossly Funding limit and the eligibility checklist: each rule, whether you pass it, and what to do if not. Works with or without a line.
   */
  async getFundingOffer(initOverrides?: RequestInit): Promise<GetFundingOfferResponse> {
    const response = await this.getFundingOfferRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Crossly Funding pool: live or not and why (no token yet, no pool, no price, no capacity), capacity, utilisation, the reserve, and the uses and suppliers it allows.
   */
  async getFundingPoolRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetFundingPoolResponse>> {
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
      path: `/v1/funding/pool`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetFundingPoolResponseFromJSON(jsonValue));
  }

  /**
   * The Crossly Funding pool: live or not and why (no token yet, no pool, no price, no capacity), capacity, utilisation, the reserve, and the uses and suppliers it allows.
   */
  async getFundingPool(initOverrides?: RequestInit): Promise<GetFundingPoolResponse> {
    const response = await this.getFundingPoolRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your position in the funding pool, the trailing APY reading (never a promise), lockup, unstake queue, history and the risk disclosure.
   */
  async getFundingPoolStakeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<FundingPoolResponse>> {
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
      path: `/v1/funding/pool/stake`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => FundingPoolResponseFromJSON(jsonValue));
  }

  /**
   * Your position in the funding pool, the trailing APY reading (never a promise), lockup, unstake queue, history and the risk disclosure.
   */
  async getFundingPoolStake(initOverrides?: RequestInit): Promise<FundingPoolResponse> {
    const response = await this.getFundingPoolStakeRaw(initOverrides);
    return await response.value();
  }

  /**
   * What your restricted funding CBX can pay right now, in cents, for each Crossly use (shipping labels, Crossly fees, ads, Vault fees). 0 = none, or your spend controls refuse that use.
   */
  async getFundingSpendableRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetFundingSpendableResponse>> {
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
      path: `/v1/funding/spendable`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetFundingSpendableResponseFromJSON(jsonValue));
  }

  /**
   * What your restricted funding CBX can pay right now, in cents, for each Crossly use (shipping labels, Crossly fees, ads, Vault fees). 0 = none, or your spend controls refuse that use.
   */
  async getFundingSpendable(initOverrides?: RequestInit): Promise<GetFundingSpendableResponse> {
    const response = await this.getFundingSpendableRaw(initOverrides);
    return await response.value();
  }

  /**
   * A monthly statement (?month=YYYY-MM, default the latest): opening balance, every draw, interest posting and payment, and the closing balance; plus the months available.
   */
  async getFundingStatementRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetFundingStatementResponse>> {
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
      path: `/v1/funding/statements`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetFundingStatementResponseFromJSON(jsonValue));
  }

  /**
   * A monthly statement (?month=YYYY-MM, default the latest): opening balance, every draw, interest posting and payment, and the closing balance; plus the months available.
   */
  async getFundingStatement(initOverrides?: RequestInit): Promise<GetFundingStatementResponse> {
    const response = await this.getFundingStatementRaw(initOverrides);
    return await response.value();
  }

  /**
   * Draws your spend controls hold for approval, with the approvals so far and how many are needed.
   */
  async listFundingApprovalsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListFundingApprovalsResponse>> {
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
      path: `/v1/funding/approvals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListFundingApprovalsResponseFromJSON(jsonValue));
  }

  /**
   * Draws your spend controls hold for approval, with the approvals so far and how many are needed.
   */
  async listFundingApprovals(initOverrides?: RequestInit): Promise<ListFundingApprovalsResponse> {
    const response = await this.listFundingApprovalsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every draw on your line: what it paid for (a supplier order, or a Crossly checkout), its APR, estimated fee and due date.
   */
  async listFundingDrawsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListFundingDrawsResponse>> {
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
      path: `/v1/funding/draws`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListFundingDrawsResponseFromJSON(jsonValue));
  }

  /**
   * Every draw on your line: what it paid for (a supplier order, or a Crossly checkout), its APR, estimated fee and due date.
   */
  async listFundingDraws(initOverrides?: RequestInit): Promise<ListFundingDrawsResponse> {
    const response = await this.listFundingDrawsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your funding payments to Crossly, newest first: the use, what it paid for, cents, status (pending, paid, failed) and the draw it was stamped against.
   */
  async listFundingReceiptsRaw(requestParameters: ListFundingReceiptsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListFundingReceiptsResponse>> {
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
      path: `/v1/funding/receipts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListFundingReceiptsResponseFromJSON(jsonValue));
  }

  /**
   * Your funding payments to Crossly, newest first: the use, what it paid for, cents, status (pending, paid, failed) and the draw it was stamped against.
   */
  async listFundingReceipts(requestParameters: ListFundingReceiptsRequest = {}, initOverrides?: RequestInit): Promise<ListFundingReceiptsResponse> {
    const response = await this.listFundingReceiptsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Manual repayments (card / bank, or from your payout balance), newest first.
   */
  async listFundingRepaymentsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListFundingRepaymentsResponse>> {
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
      path: `/v1/funding/repayments`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListFundingRepaymentsResponseFromJSON(jsonValue));
  }

  /**
   * Manual repayments (card / bank, or from your payout balance), newest first.
   */
  async listFundingRepayments(initOverrides?: RequestInit): Promise<ListFundingRepaymentsResponse> {
    const response = await this.listFundingRepaymentsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Set the share of each Crossly payout applied to what you owe: a whole percent from 10 to 100 (default 20). Never more than you owe is taken.
   */
  async updateFundingAutorepayRaw(requestParameters: UpdateFundingAutorepayOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateFundingAutorepayResponse>> {
    if (requestParameters.updateFundingAutorepayRequest === null || requestParameters.updateFundingAutorepayRequest === undefined) {
      throw new runtime.RequiredError('updateFundingAutorepayRequest','Required parameter requestParameters.updateFundingAutorepayRequest was null or undefined when calling updateFundingAutorepay.');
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
      path: `/v1/funding/autorepay`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateFundingAutorepayRequestToJSON(requestParameters.updateFundingAutorepayRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateFundingAutorepayResponseFromJSON(jsonValue));
  }

  /**
   * Set the share of each Crossly payout applied to what you owe: a whole percent from 10 to 100 (default 20). Never more than you owe is taken.
   */
  async updateFundingAutorepay(requestParameters: UpdateFundingAutorepayOperationRequest, initOverrides?: RequestInit): Promise<UpdateFundingAutorepayResponse> {
    const response = await this.updateFundingAutorepayRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change your funding spend controls. Enforced at every spend: wholesale checkout, labels, ads, Crossly and Vault fees.
   */
  async updateFundingControlRaw(requestParameters: UpdateFundingControlOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateFundingControlResponse>> {
    if (requestParameters.updateFundingControlRequest === null || requestParameters.updateFundingControlRequest === undefined) {
      throw new runtime.RequiredError('updateFundingControlRequest','Required parameter requestParameters.updateFundingControlRequest was null or undefined when calling updateFundingControl.');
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
      path: `/v1/funding/controls`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateFundingControlRequestToJSON(requestParameters.updateFundingControlRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateFundingControlResponseFromJSON(jsonValue));
  }

  /**
   * Change your funding spend controls. Enforced at every spend: wholesale checkout, labels, ads, Crossly and Vault fees.
   */
  async updateFundingControl(requestParameters: UpdateFundingControlOperationRequest, initOverrides?: RequestInit): Promise<UpdateFundingControlResponse> {
    const response = await this.updateFundingControlRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a team member’s funding limit (per draw or per month).
   */
  async updateFundingMemberRaw(requestParameters: UpdateFundingMemberOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateFundingMemberResponse>> {
    if (requestParameters.memberUserId === null || requestParameters.memberUserId === undefined) {
      throw new runtime.RequiredError('memberUserId','Required parameter requestParameters.memberUserId was null or undefined when calling updateFundingMember.');
    }

    if (requestParameters.updateFundingMemberRequest === null || requestParameters.updateFundingMemberRequest === undefined) {
      throw new runtime.RequiredError('updateFundingMemberRequest','Required parameter requestParameters.updateFundingMemberRequest was null or undefined when calling updateFundingMember.');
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
      path: `/v1/funding/members/{memberUserId}`.replace(`{${"memberUserId"}}`, encodeURIComponent(String(requestParameters.memberUserId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateFundingMemberRequestToJSON(requestParameters.updateFundingMemberRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateFundingMemberResponseFromJSON(jsonValue));
  }

  /**
   * Set a team member’s funding limit (per draw or per month).
   */
  async updateFundingMember(requestParameters: UpdateFundingMemberOperationRequest, initOverrides?: RequestInit): Promise<UpdateFundingMemberResponse> {
    const response = await this.updateFundingMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
