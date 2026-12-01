import * as runtime from '../runtime.ts';
import {
  CreatePayoutConnectOnboardRequest,
  CreatePayoutConnectOnboardRequestFromJSON,
  CreatePayoutConnectOnboardRequestToJSON,
  CreatePayoutConnectOnboardResponse,
  CreatePayoutConnectOnboardResponseFromJSON,
  CreatePayoutConnectOnboardResponseToJSON,
  CreatePayoutIdentityLinkResponse,
  CreatePayoutIdentityLinkResponseFromJSON,
  CreatePayoutIdentityLinkResponseToJSON,
  CreatePayoutPayoutRequest,
  CreatePayoutPayoutRequestFromJSON,
  CreatePayoutPayoutRequestToJSON,
  CreatePayoutPayoutResponse,
  CreatePayoutPayoutResponseFromJSON,
  CreatePayoutPayoutResponseToJSON,
  GetPayoutConnectResponse,
  GetPayoutConnectResponseFromJSON,
  GetPayoutConnectResponseToJSON,
  GetPayoutEstimateResponse,
  GetPayoutEstimateResponseFromJSON,
  GetPayoutEstimateResponseToJSON,
  GetPayoutGrossForNetResponse,
  GetPayoutGrossForNetResponseFromJSON,
  GetPayoutGrossForNetResponseToJSON,
  GetPayoutIdentityResponse,
  GetPayoutIdentityResponseFromJSON,
  GetPayoutIdentityResponseToJSON,
  GetPayoutWalletResponse,
  GetPayoutWalletResponseFromJSON,
  GetPayoutWalletResponseToJSON,
  ListPayoutCompareResponse,
  ListPayoutCompareResponseFromJSON,
  ListPayoutCompareResponseToJSON,
  UpdatePayoutScheduleRequest,
  UpdatePayoutScheduleRequestFromJSON,
  UpdatePayoutScheduleRequestToJSON,
  UpdatePayoutScheduleResponse,
  UpdatePayoutScheduleResponseFromJSON,
  UpdatePayoutScheduleResponseToJSON,
} from '../models/index.ts';

export interface CreatePayoutConnectOnboardOperationRequest {
  createPayoutConnectOnboardRequest: CreatePayoutConnectOnboardRequest;
}

export interface CreatePayoutIdentityLinkRequest {
  createPayoutConnectOnboardRequest: CreatePayoutConnectOnboardRequest;
}

export interface CreatePayoutPayoutOperationRequest {
  createPayoutPayoutRequest: CreatePayoutPayoutRequest;
}

export interface GetPayoutEstimateRequest {
  platform: string;
  priceCents: number;
  shippingCents?: number;
  shippingPaidBy?: GetPayoutEstimateShippingPaidByEnum;
  weightOz?: number;
}

export interface GetPayoutIdentityRequest {
  fresh?: GetPayoutIdentityFreshEnum;
}

export interface UpdatePayoutScheduleOperationRequest {
  updatePayoutScheduleRequest: UpdatePayoutScheduleRequest;
}

export class PayoutApi extends runtime.BaseAPI {

  /**
   * country (ISO 3166-1 alpha-2) defaults to the storefront ship-from country, then US. Fixed once the account exists. Nothing is set up until a person completes the link.
   * Start or resume payout-account onboarding; returns a Stripe-hosted URL.
   */
  async createPayoutConnectOnboardRaw(requestParameters: CreatePayoutConnectOnboardOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePayoutConnectOnboardResponse>> {
    if (requestParameters.createPayoutConnectOnboardRequest === null || requestParameters.createPayoutConnectOnboardRequest === undefined) {
      throw new runtime.RequiredError('createPayoutConnectOnboardRequest','Required parameter requestParameters.createPayoutConnectOnboardRequest was null or undefined when calling createPayoutConnectOnboard.');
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
      path: `/v1/payout/connect/onboard`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePayoutConnectOnboardRequestToJSON(requestParameters.createPayoutConnectOnboardRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePayoutConnectOnboardResponseFromJSON(jsonValue));
  }

  /**
   * country (ISO 3166-1 alpha-2) defaults to the storefront ship-from country, then US. Fixed once the account exists. Nothing is set up until a person completes the link.
   * Start or resume payout-account onboarding; returns a Stripe-hosted URL.
   */
  async createPayoutConnectOnboard(requestParameters: CreatePayoutConnectOnboardOperationRequest, initOverrides?: RequestInit): Promise<CreatePayoutConnectOnboardResponse> {
    const response = await this.createPayoutConnectOnboardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Creates the payout account first when there is none (country: ISO alpha-2, default the ship-from country). type is account_onboarding (Stripe shows only what is outstanding) or account_update. The link expires in minutes; ask for a new one rather than storing it. Nothing changes until a person completes it.
   * Continue with Stripe: a one-time Stripe-hosted link that collects what Stripe needs.
   */
  async createPayoutIdentityLinkRaw(requestParameters: CreatePayoutIdentityLinkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePayoutIdentityLinkResponse>> {
    if (requestParameters.createPayoutConnectOnboardRequest === null || requestParameters.createPayoutConnectOnboardRequest === undefined) {
      throw new runtime.RequiredError('createPayoutConnectOnboardRequest','Required parameter requestParameters.createPayoutConnectOnboardRequest was null or undefined when calling createPayoutIdentityLink.');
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
      path: `/v1/payouts/identity/link`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePayoutConnectOnboardRequestToJSON(requestParameters.createPayoutConnectOnboardRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePayoutIdentityLinkResponseFromJSON(jsonValue));
  }

  /**
   * Creates the payout account first when there is none (country: ISO alpha-2, default the ship-from country). type is account_onboarding (Stripe shows only what is outstanding) or account_update. The link expires in minutes; ask for a new one rather than storing it. Nothing changes until a person completes it.
   * Continue with Stripe: a one-time Stripe-hosted link that collects what Stripe needs.
   */
  async createPayoutIdentityLink(requestParameters: CreatePayoutIdentityLinkRequest, initOverrides?: RequestInit): Promise<CreatePayoutIdentityLinkResponse> {
    const response = await this.createPayoutIdentityLinkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * amountCents defaults to everything eligible. Pass idempotencyKey so a retry is the same payout. Returns { payout, feeCents }. 409 when the account cannot be paid or instant is unavailable.
   * Pay out now: instant (fee, minutes, to an eligible card/bank) or standard (free, manual schedule only).
   */
  async createPayoutPayoutRaw(requestParameters: CreatePayoutPayoutOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePayoutPayoutResponse>> {
    if (requestParameters.createPayoutPayoutRequest === null || requestParameters.createPayoutPayoutRequest === undefined) {
      throw new runtime.RequiredError('createPayoutPayoutRequest','Required parameter requestParameters.createPayoutPayoutRequest was null or undefined when calling createPayoutPayout.');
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
      path: `/v1/payout/payouts`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePayoutPayoutRequestToJSON(requestParameters.createPayoutPayoutRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePayoutPayoutResponseFromJSON(jsonValue));
  }

  /**
   * amountCents defaults to everything eligible. Pass idempotencyKey so a retry is the same payout. Returns { payout, feeCents }. 409 when the account cannot be paid or instant is unavailable.
   * Pay out now: instant (fee, minutes, to an eligible card/bank) or standard (free, manual schedule only).
   */
  async createPayoutPayout(requestParameters: CreatePayoutPayoutOperationRequest, initOverrides?: RequestInit): Promise<CreatePayoutPayoutResponse> {
    const response = await this.createPayoutPayoutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * status is not_started (with defaultCountry), pending, active, restricted or payouts_unavailable. Only active can be paid; payouts_unavailable means Stripe offers no payout path to the account\'s country yet.
   * Your Stripe payout account: status, country, agreement and payout currency.
   */
  async getPayoutConnectRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPayoutConnectResponse>> {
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
      path: `/v1/payout/connect`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPayoutConnectResponseFromJSON(jsonValue));
  }

  /**
   * status is not_started (with defaultCountry), pending, active, restricted or payouts_unavailable. Only active can be paid; payouts_unavailable means Stripe offers no payout path to the account\'s country yet.
   * Your Stripe payout account: status, country, agreement and payout currency.
   */
  async getPayoutConnect(initOverrides?: RequestInit): Promise<GetPayoutConnectResponse> {
    const response = await this.getPayoutConnectRaw(initOverrides);
    return await response.value();
  }

  /**
   * What one platform nets at a given price, after fees and shipping.
   */
  async getPayoutEstimateRaw(requestParameters: GetPayoutEstimateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPayoutEstimateResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getPayoutEstimate.');
    }

    if (requestParameters.priceCents === null || requestParameters.priceCents === undefined) {
      throw new runtime.RequiredError('priceCents','Required parameter requestParameters.priceCents was null or undefined when calling getPayoutEstimate.');
    }

    const queryParameters: any = {};

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.priceCents !== undefined) {
      queryParameters['priceCents'] = requestParameters.priceCents;
    }

    if (requestParameters.shippingCents !== undefined) {
      queryParameters['shippingCents'] = requestParameters.shippingCents;
    }

    if (requestParameters.shippingPaidBy !== undefined) {
      queryParameters['shippingPaidBy'] = requestParameters.shippingPaidBy;
    }

    if (requestParameters.weightOz !== undefined) {
      queryParameters['weightOz'] = requestParameters.weightOz;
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
      path: `/v1/payout/estimate`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPayoutEstimateResponseFromJSON(jsonValue));
  }

  /**
   * What one platform nets at a given price, after fees and shipping.
   */
  async getPayoutEstimate(requestParameters: GetPayoutEstimateRequest, initOverrides?: RequestInit): Promise<GetPayoutEstimateResponse> {
    const response = await this.getPayoutEstimateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The gross price needed to clear a target net on one platform.
   */
  async getPayoutGrossForNetRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPayoutGrossForNetResponse>> {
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
      path: `/v1/payout/gross-for-net`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPayoutGrossForNetResponseFromJSON(jsonValue));
  }

  /**
   * The gross price needed to clear a target net on one platform.
   */
  async getPayoutGrossForNet(initOverrides?: RequestInit): Promise<GetPayoutGrossForNetResponse> {
    const response = await this.getPayoutGrossForNetRaw(initOverrides);
    return await response.value();
  }

  /**
   * status is not_started, pending (Stripe is checking), action_required (dueNow lists what to add), verified (payouts on) or restricted (disabledReasonText says why). dueNow / dueLater / inReview are Stripe\'s requirement keys as plain-words lines ({ keys, label }); errors carry Stripe\'s reason. Cached up to 60 s; fresh=1 re-reads Stripe. Payouts are gated on payoutsEnabled only.
   * Stripe\'s verification of your payout account: status and what Stripe still needs, in plain words.
   */
  async getPayoutIdentityRaw(requestParameters: GetPayoutIdentityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPayoutIdentityResponse>> {
    const queryParameters: any = {};

    if (requestParameters.fresh !== undefined) {
      queryParameters['fresh'] = requestParameters.fresh;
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
      path: `/v1/payouts/identity`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPayoutIdentityResponseFromJSON(jsonValue));
  }

  /**
   * status is not_started, pending (Stripe is checking), action_required (dueNow lists what to add), verified (payouts on) or restricted (disabledReasonText says why). dueNow / dueLater / inReview are Stripe\'s requirement keys as plain-words lines ({ keys, label }); errors carry Stripe\'s reason. Cached up to 60 s; fresh=1 re-reads Stripe. Payouts are gated on payoutsEnabled only.
   * Stripe\'s verification of your payout account: status and what Stripe still needs, in plain words.
   */
  async getPayoutIdentity(requestParameters: GetPayoutIdentityRequest = {}, initOverrides?: RequestInit): Promise<GetPayoutIdentityResponse> {
    const response = await this.getPayoutIdentityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * connected:false (with defaultCountry) before onboarding. balance has availableCents, pendingCents and instantAvailableCents in the account currency. instant.available says whether an instant payout can be made now, with feeCents/netCents for the full instant-available amount and reason when not.
   * Your payout wallet: balances, schedule, next payout, instant-payout quote, methods, payouts, transactions.
   */
  async getPayoutWalletRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPayoutWalletResponse>> {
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
      path: `/v1/payout/wallet`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPayoutWalletResponseFromJSON(jsonValue));
  }

  /**
   * connected:false (with defaultCountry) before onboarding. balance has availableCents, pendingCents and instantAvailableCents in the account currency. instant.available says whether an instant payout can be made now, with feeCents/netCents for the full instant-available amount and reason when not.
   * Your payout wallet: balances, schedule, next payout, instant-payout quote, methods, payouts, transactions.
   */
  async getPayoutWallet(initOverrides?: RequestInit): Promise<GetPayoutWalletResponse> {
    const response = await this.getPayoutWalletRaw(initOverrides);
    return await response.value();
  }

  /**
   * Rank platforms by what they net at a given price. Defaults to connected ones.
   */
  async listPayoutCompareRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPayoutCompareResponse>> {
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
      path: `/v1/payout/compare`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPayoutCompareResponseFromJSON(jsonValue));
  }

  /**
   * Rank platforms by what they net at a given price. Defaults to connected ones.
   */
  async listPayoutCompare(initOverrides?: RequestInit): Promise<ListPayoutCompareResponse> {
    const response = await this.listPayoutCompareRaw(initOverrides);
    return await response.value();
  }

  /**
   * Change the automatic payout schedule.
   */
  async updatePayoutScheduleRaw(requestParameters: UpdatePayoutScheduleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdatePayoutScheduleResponse>> {
    if (requestParameters.updatePayoutScheduleRequest === null || requestParameters.updatePayoutScheduleRequest === undefined) {
      throw new runtime.RequiredError('updatePayoutScheduleRequest','Required parameter requestParameters.updatePayoutScheduleRequest was null or undefined when calling updatePayoutSchedule.');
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
      path: `/v1/payout/schedule`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdatePayoutScheduleRequestToJSON(requestParameters.updatePayoutScheduleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdatePayoutScheduleResponseFromJSON(jsonValue));
  }

  /**
   * Change the automatic payout schedule.
   */
  async updatePayoutSchedule(requestParameters: UpdatePayoutScheduleOperationRequest, initOverrides?: RequestInit): Promise<UpdatePayoutScheduleResponse> {
    const response = await this.updatePayoutScheduleRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetPayoutEstimateShippingPaidByEnum {
  Buyer = 'buyer',
  Seller = 'seller'
}
export enum GetPayoutIdentityFreshEnum {
  _0 = '0',
  _1 = '1'
}
