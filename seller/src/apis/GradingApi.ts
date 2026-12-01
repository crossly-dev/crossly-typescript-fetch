import * as runtime from '../runtime.ts';
import {
  CreateGradingRunReserveRequest,
  CreateGradingRunReserveRequestFromJSON,
  CreateGradingRunReserveRequestToJSON,
  CreateGradingSubmissionShippedRequest,
  CreateGradingSubmissionShippedRequestFromJSON,
  CreateGradingSubmissionShippedRequestToJSON,
  CreateGradingVerifyCertRequest,
  CreateGradingVerifyCertRequestFromJSON,
  CreateGradingVerifyCertRequestToJSON,
  CreateGradingVerifyCertResponse,
  CreateGradingVerifyCertResponseFromJSON,
  CreateGradingVerifyCertResponseToJSON,
  CreateVaultMarketGradingOrderPayConfirmRequest,
  CreateVaultMarketGradingOrderPayConfirmRequestFromJSON,
  CreateVaultMarketGradingOrderPayConfirmRequestToJSON,
  CreateVaultMarketGradingOrderPayRequest,
  CreateVaultMarketGradingOrderPayRequestFromJSON,
  CreateVaultMarketGradingOrderPayRequestToJSON,
  CreateVaultMarketGradingOrderPayResponse,
  CreateVaultMarketGradingOrderPayResponseFromJSON,
  CreateVaultMarketGradingOrderPayResponseToJSON,
  CreateVaultMarketGradingOrderRequest,
  CreateVaultMarketGradingOrderRequestFromJSON,
  CreateVaultMarketGradingOrderRequestToJSON,
  CreateVaultMarketGradingOrderResponse,
  CreateVaultMarketGradingOrderResponseFromJSON,
  CreateVaultMarketGradingOrderResponseToJSON,
  GetGradingPriceBookResponse,
  GetGradingPriceBookResponseFromJSON,
  GetGradingPriceBookResponseToJSON,
  GetGradingSettingResponse,
  GetGradingSettingResponseFromJSON,
  GetGradingSettingResponseToJSON,
  GetGradingWorthResponse,
  GetGradingWorthResponseFromJSON,
  GetGradingWorthResponseToJSON,
  GetVaultMarketGradingOrderResponse,
  GetVaultMarketGradingOrderResponseFromJSON,
  GetVaultMarketGradingOrderResponseToJSON,
  IdResponse,
  IdResponseFromJSON,
  IdResponseToJSON,
  ListGradingRateCardResponse,
  ListGradingRateCardResponseFromJSON,
  ListGradingRateCardResponseToJSON,
  ListGradingRunsResponse,
  ListGradingRunsResponseFromJSON,
  ListGradingRunsResponseToJSON,
  ListGradingSubmissionsResponse,
  ListGradingSubmissionsResponseFromJSON,
  ListGradingSubmissionsResponseToJSON,
  ListVaultMarketGradingCandidatesResponse,
  ListVaultMarketGradingCandidatesResponseFromJSON,
  ListVaultMarketGradingCandidatesResponseToJSON,
  ListVaultMarketGradingOrdersResponse,
  ListVaultMarketGradingOrdersResponseFromJSON,
  ListVaultMarketGradingOrdersResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  StatusResponse,
  StatusResponseFromJSON,
  StatusResponseToJSON,
  UpdateGradingSettingRequest,
  UpdateGradingSettingRequestFromJSON,
  UpdateGradingSettingRequestToJSON,
} from '../models/index.ts';

export interface CreateGradingRunReserveOperationRequest {
  id: string;
  createGradingRunReserveRequest?: CreateGradingRunReserveRequest;
}

export interface CreateGradingSubmissionCancelRequest {
  id: string;
}

export interface CreateGradingSubmissionShippedOperationRequest {
  id: string;
  createGradingSubmissionShippedRequest?: CreateGradingSubmissionShippedRequest;
}

export interface CreateGradingVerifyCertOperationRequest {
  createGradingVerifyCertRequest?: CreateGradingVerifyCertRequest;
}

export interface CreateVaultMarketGradingOrderOperationRequest {
  createVaultMarketGradingOrderRequest?: CreateVaultMarketGradingOrderRequest;
}

export interface CreateVaultMarketGradingOrderCancelRequest {
  id: string;
}

export interface CreateVaultMarketGradingOrderPayOperationRequest {
  id: string;
  createVaultMarketGradingOrderPayRequest?: CreateVaultMarketGradingOrderPayRequest;
}

export interface CreateVaultMarketGradingOrderPayConfirmOperationRequest {
  id: string;
  createVaultMarketGradingOrderPayConfirmRequest?: CreateVaultMarketGradingOrderPayConfirmRequest;
}

export interface GetGradingWorthRequest {
  inventoryItemId: string;
}

export interface GetVaultMarketGradingOrderRequest {
  id: string;
}

export interface ListGradingSubmissionsRequest {
  active?: ListGradingSubmissionsActiveEnum;
}

export interface ListVaultMarketGradingCandidatesRequest {
  q?: string;
}

export interface ListVaultMarketGradingOrdersRequest {
  status?: ListVaultMarketGradingOrdersStatusEnum;
  active?: ListVaultMarketGradingOrdersActiveEnum;
  grader?: string;
  tier?: string;
  q?: string;
  from?: string;
  to?: string;
  limit?: number;
  offset?: number;
}

export interface UpdateGradingSettingOperationRequest {
  updateGradingSettingRequest?: UpdateGradingSettingRequest;
}

export class GradingApi extends runtime.BaseAPI {

  /**
   * Hold a slot in a Grading Run. Free now; charged on your saved card only if the run locks. Full-access token and Idempotency-Key required.
   */
  async createGradingRunReserveRaw(requestParameters: CreateGradingRunReserveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<IdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createGradingRunReserve.');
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
      path: `/v1/grading/runs/{id}/reserve`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateGradingRunReserveRequestToJSON(requestParameters.createGradingRunReserveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IdResponseFromJSON(jsonValue));
  }

  /**
   * Hold a slot in a Grading Run. Free now; charged on your saved card only if the run locks. Full-access token and Idempotency-Key required.
   */
  async createGradingRunReserve(requestParameters: CreateGradingRunReserveOperationRequest, initOverrides?: RequestInit): Promise<IdResponse> {
    const response = await this.createGradingRunReserveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pull a reserved card out of its run. Only while it is reserved; nothing was charged.
   */
  async createGradingSubmissionCancelRaw(requestParameters: CreateGradingSubmissionCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createGradingSubmissionCancel.');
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
      path: `/v1/grading/submissions/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Pull a reserved card out of its run. Only while it is reserved; nothing was charged.
   */
  async createGradingSubmissionCancel(requestParameters: CreateGradingSubmissionCancelRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createGradingSubmissionCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Say you mailed a charged card to the hub, with optional tracking.
   */
  async createGradingSubmissionShippedRaw(requestParameters: CreateGradingSubmissionShippedOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createGradingSubmissionShipped.');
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
      path: `/v1/grading/submissions/{id}/shipped`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateGradingSubmissionShippedRequestToJSON(requestParameters.createGradingSubmissionShippedRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Say you mailed a charged card to the hub, with optional tracking.
   */
  async createGradingSubmissionShipped(requestParameters: CreateGradingSubmissionShippedOperationRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createGradingSubmissionShippedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Look a cert number up with its grader. found=false when the grader has no record.
   */
  async createGradingVerifyCertRaw(requestParameters: CreateGradingVerifyCertOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateGradingVerifyCertResponse>> {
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
      path: `/v1/grading/verify-cert`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateGradingVerifyCertRequestToJSON(requestParameters.createGradingVerifyCertRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateGradingVerifyCertResponseFromJSON(jsonValue));
  }

  /**
   * Look a cert number up with its grader. found=false when the grader has no record.
   */
  async createGradingVerifyCert(requestParameters: CreateGradingVerifyCertOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateGradingVerifyCertResponse> {
    const response = await this.createGradingVerifyCertRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a grading submission: cards (vault units or inventory items) to one grader at one service. Priced from the price book; vault units are held. Nothing is charged until you pay.
   */
  async createVaultMarketGradingOrderRaw(requestParameters: CreateVaultMarketGradingOrderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVaultMarketGradingOrderResponse>> {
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
      path: `/v1/vault-markets/grading/orders`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVaultMarketGradingOrderRequestToJSON(requestParameters.createVaultMarketGradingOrderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVaultMarketGradingOrderResponseFromJSON(jsonValue));
  }

  /**
   * Start a grading submission: cards (vault units or inventory items) to one grader at one service. Priced from the price book; vault units are held. Nothing is charged until you pay.
   */
  async createVaultMarketGradingOrder(requestParameters: CreateVaultMarketGradingOrderOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateVaultMarketGradingOrderResponse> {
    const response = await this.createVaultMarketGradingOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a draft submission; its vault units go back on their shelf. A paid submission cannot be cancelled here.
   */
  async createVaultMarketGradingOrderCancelRaw(requestParameters: CreateVaultMarketGradingOrderCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StatusResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createVaultMarketGradingOrderCancel.');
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
      path: `/v1/vault-markets/grading/orders/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StatusResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a draft submission; its vault units go back on their shelf. A paid submission cannot be cancelled here.
   */
  async createVaultMarketGradingOrderCancel(requestParameters: CreateVaultMarketGradingOrderCancelRequest, initOverrides?: RequestInit): Promise<StatusResponse> {
    const response = await this.createVaultMarketGradingOrderCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pay for a draft submission. savedCard: true charges your saved card (paid, or requires_action with a client secret for 3-D Secure). Full-access token and Idempotency-Key required.
   */
  async createVaultMarketGradingOrderPayRaw(requestParameters: CreateVaultMarketGradingOrderPayOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVaultMarketGradingOrderPayResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createVaultMarketGradingOrderPay.');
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
      path: `/v1/vault-markets/grading/orders/{id}/pay`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVaultMarketGradingOrderPayRequestToJSON(requestParameters.createVaultMarketGradingOrderPayRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVaultMarketGradingOrderPayResponseFromJSON(jsonValue));
  }

  /**
   * Pay for a draft submission. savedCard: true charges your saved card (paid, or requires_action with a client secret for 3-D Secure). Full-access token and Idempotency-Key required.
   */
  async createVaultMarketGradingOrderPay(requestParameters: CreateVaultMarketGradingOrderPayOperationRequest, initOverrides?: RequestInit): Promise<CreateVaultMarketGradingOrderPayResponse> {
    const response = await this.createVaultMarketGradingOrderPayRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * After a 3-D Secure step or a card form: confirm the PaymentIntent with Stripe and mark the submission paid.
   */
  async createVaultMarketGradingOrderPayConfirmRaw(requestParameters: CreateVaultMarketGradingOrderPayConfirmOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StatusResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createVaultMarketGradingOrderPayConfirm.');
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
      path: `/v1/vault-markets/grading/orders/{id}/pay/confirm`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVaultMarketGradingOrderPayConfirmRequestToJSON(requestParameters.createVaultMarketGradingOrderPayConfirmRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StatusResponseFromJSON(jsonValue));
  }

  /**
   * After a 3-D Secure step or a card form: confirm the PaymentIntent with Stripe and mark the submission paid.
   */
  async createVaultMarketGradingOrderPayConfirm(requestParameters: CreateVaultMarketGradingOrderPayConfirmOperationRequest, initOverrides?: RequestInit): Promise<StatusResponse> {
    const response = await this.createVaultMarketGradingOrderPayConfirmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The grading price book: every grader, its services (per-card price, minimum cards, max declared value, turnaround) and add-ons, plus Crossly handling. The same data the dashboard prices from.
   */
  async getGradingPriceBookRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetGradingPriceBookResponse>> {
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
      path: `/v1/grading/price-book`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetGradingPriceBookResponseFromJSON(jsonValue));
  }

  /**
   * The grading price book: every grader, its services (per-card price, minimum cards, max declared value, turnaround) and add-ons, plus Crossly handling. The same data the dashboard prices from.
   */
  async getGradingPriceBook(initOverrides?: RequestInit): Promise<GetGradingPriceBookResponse> {
    const response = await this.getGradingPriceBookRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your grading defaults: defaultGrader (null = ask each time), defaultMissMode (roll_over | release, if a run does not fill), defaultReturnMode (always vault: every graded card goes into your vault) and defaultPrescreen.
   */
  async getGradingSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetGradingSettingResponse>> {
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
      path: `/v1/grading/settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetGradingSettingResponseFromJSON(jsonValue));
  }

  /**
   * Your grading defaults: defaultGrader (null = ask each time), defaultMissMode (roll_over | release, if a run does not fill), defaultReturnMode (always vault: every graded card goes into your vault) and defaultPrescreen.
   */
  async getGradingSetting(initOverrides?: RequestInit): Promise<GetGradingSettingResponse> {
    const response = await this.getGradingSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Worth grading? Raw value vs what each grade is worth at each grader, against the cost. Never predicts the grade.
   */
  async getGradingWorthRaw(requestParameters: GetGradingWorthRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetGradingWorthResponse>> {
    if (requestParameters.inventoryItemId === null || requestParameters.inventoryItemId === undefined) {
      throw new runtime.RequiredError('inventoryItemId','Required parameter requestParameters.inventoryItemId was null or undefined when calling getGradingWorth.');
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
      path: `/v1/grading/worth/{inventoryItemId}`.replace(`{${"inventoryItemId"}}`, encodeURIComponent(String(requestParameters.inventoryItemId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetGradingWorthResponseFromJSON(jsonValue));
  }

  /**
   * Worth grading? Raw value vs what each grade is worth at each grader, against the cost. Never predicts the grade.
   */
  async getGradingWorth(requestParameters: GetGradingWorthRequest, initOverrides?: RequestInit): Promise<GetGradingWorthResponse> {
    const response = await this.getGradingWorthRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One grading submission: its timeline, every card with its grade, cert number and photos, the costs and the tracking.
   */
  async getVaultMarketGradingOrderRaw(requestParameters: GetVaultMarketGradingOrderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetVaultMarketGradingOrderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getVaultMarketGradingOrder.');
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
      path: `/v1/vault-markets/grading/orders/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetVaultMarketGradingOrderResponseFromJSON(jsonValue));
  }

  /**
   * One grading submission: its timeline, every card with its grade, cert number and photos, the costs and the tracking.
   */
  async getVaultMarketGradingOrder(requestParameters: GetVaultMarketGradingOrderRequest, initOverrides?: RequestInit): Promise<GetVaultMarketGradingOrderResponse> {
    const response = await this.getVaultMarketGradingOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every grader and tier Crossly can send to, with the per-card price in cents (null = paused at the grader).
   */
  async listGradingRateCardRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListGradingRateCardResponse>> {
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
      path: `/v1/grading/rate-card`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListGradingRateCardResponseFromJSON(jsonValue));
  }

  /**
   * Every grader and tier Crossly can send to, with the per-card price in cents (null = paused at the grader).
   */
  async listGradingRateCard(initOverrides?: RequestInit): Promise<ListGradingRateCardResponse> {
    const response = await this.listGradingRateCardRaw(initOverrides);
    return await response.value();
  }

  /**
   * Grading Runs taking reservations now, soonest cutoff first. meta.open is false while runs are switched off.
   */
  async listGradingRunsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListGradingRunsResponse>> {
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
      path: `/v1/grading/runs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListGradingRunsResponseFromJSON(jsonValue));
  }

  /**
   * Grading Runs taking reservations now, soonest cutoff first. meta.open is false while runs are switched off.
   */
  async listGradingRuns(initOverrides?: RequestInit): Promise<ListGradingRunsResponse> {
    const response = await this.listGradingRunsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your cards out for grading (runs and Direct), newest first. active=1 keeps only the ones still in flight.
   */
  async listGradingSubmissionsRaw(requestParameters: ListGradingSubmissionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListGradingSubmissionsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.active !== undefined) {
      queryParameters['active'] = requestParameters.active;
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
      path: `/v1/grading/submissions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListGradingSubmissionsResponseFromJSON(jsonValue));
  }

  /**
   * Your cards out for grading (runs and Direct), newest first. active=1 keeps only the ones still in flight.
   */
  async listGradingSubmissions(requestParameters: ListGradingSubmissionsRequest = {}, initOverrides?: RequestInit): Promise<ListGradingSubmissionsResponse> {
    const response = await this.listGradingSubmissionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What you can send to grading: raw units already in your vault and inventory items, each with a declared value to start from and the reason when one cannot go.
   */
  async listVaultMarketGradingCandidatesRaw(requestParameters: ListVaultMarketGradingCandidatesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListVaultMarketGradingCandidatesResponse>> {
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
      path: `/v1/vault-markets/grading/candidates`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListVaultMarketGradingCandidatesResponseFromJSON(jsonValue));
  }

  /**
   * What you can send to grading: raw units already in your vault and inventory items, each with a declared value to start from and the reason when one cannot go.
   */
  async listVaultMarketGradingCandidates(requestParameters: ListVaultMarketGradingCandidatesRequest = {}, initOverrides?: RequestInit): Promise<ListVaultMarketGradingCandidatesResponse> {
    const response = await this.listVaultMarketGradingCandidatesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your grading submissions, newest first. Filter by status, active, grader, tier and dates; q searches the number, card names and cert numbers.
   */
  async listVaultMarketGradingOrdersRaw(requestParameters: ListVaultMarketGradingOrdersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListVaultMarketGradingOrdersResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.active !== undefined) {
      queryParameters['active'] = requestParameters.active;
    }

    if (requestParameters.grader !== undefined) {
      queryParameters['grader'] = requestParameters.grader;
    }

    if (requestParameters.tier !== undefined) {
      queryParameters['tier'] = requestParameters.tier;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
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
      path: `/v1/vault-markets/grading/orders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListVaultMarketGradingOrdersResponseFromJSON(jsonValue));
  }

  /**
   * Your grading submissions, newest first. Filter by status, active, grader, tier and dates; q searches the number, card names and cert numbers.
   */
  async listVaultMarketGradingOrders(requestParameters: ListVaultMarketGradingOrdersRequest = {}, initOverrides?: RequestInit): Promise<ListVaultMarketGradingOrdersResponse> {
    const response = await this.listVaultMarketGradingOrdersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change your grading defaults (any of defaultGrader, defaultMissMode, defaultPrescreen; defaultReturnMode is always vault, and an old \"return\" is saved as vault). Logged to Activity. Returns the saved defaults.
   */
  async updateGradingSettingRaw(requestParameters: UpdateGradingSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetGradingSettingResponse>> {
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
      path: `/v1/grading/settings`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateGradingSettingRequestToJSON(requestParameters.updateGradingSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetGradingSettingResponseFromJSON(jsonValue));
  }

  /**
   * Change your grading defaults (any of defaultGrader, defaultMissMode, defaultPrescreen; defaultReturnMode is always vault, and an old \"return\" is saved as vault). Logged to Activity. Returns the saved defaults.
   */
  async updateGradingSetting(requestParameters: UpdateGradingSettingOperationRequest = {}, initOverrides?: RequestInit): Promise<GetGradingSettingResponse> {
    const response = await this.updateGradingSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListGradingSubmissionsActiveEnum {
  _0 = '0',
  _1 = '1',
  True = 'true',
  False = 'false'
}
export enum ListVaultMarketGradingOrdersStatusEnum {
  Draft = 'draft',
  Grading = 'grading',
  Cancelled = 'cancelled',
  Paid = 'paid',
  Received = 'received',
  Graded = 'graded',
  Returned = 'returned',
  ShippedToGrader = 'shipped_to_grader'
}
export enum ListVaultMarketGradingOrdersActiveEnum {
  _0 = '0',
  _1 = '1',
  True = 'true',
  False = 'false'
}
