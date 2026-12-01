import * as runtime from '../runtime.ts';
import {
  CreateWorldEarningPayoutAccountOnboardResponse,
  CreateWorldEarningPayoutAccountOnboardResponseFromJSON,
  CreateWorldEarningPayoutAccountOnboardResponseToJSON,
  CreateWorldExperienceDropTableRequest,
  CreateWorldExperienceDropTableRequestFromJSON,
  CreateWorldExperienceDropTableRequestToJSON,
  CreateWorldExperienceDropTableResponse,
  CreateWorldExperienceDropTableResponseFromJSON,
  CreateWorldExperienceDropTableResponseToJSON,
  CreateWorldExperienceProductRequest,
  CreateWorldExperienceProductRequestFromJSON,
  CreateWorldExperienceProductRequestToJSON,
  CreateWorldExperiencePurchaseRequest,
  CreateWorldExperiencePurchaseRequestFromJSON,
  CreateWorldExperiencePurchaseRequestToJSON,
  CreateWorldExperiencePurchaseResponse,
  CreateWorldExperiencePurchaseResponseFromJSON,
  CreateWorldExperiencePurchaseResponseToJSON,
  CreateWorldExperienceReceiptAckResponse,
  CreateWorldExperienceReceiptAckResponseFromJSON,
  CreateWorldExperienceReceiptAckResponseToJSON,
  CreateWorldMeReceiptRefundResponse,
  CreateWorldMeReceiptRefundResponseFromJSON,
  CreateWorldMeReceiptRefundResponseToJSON,
  CreateWorldMeSubscriptionCancelResponse,
  CreateWorldMeSubscriptionCancelResponseFromJSON,
  CreateWorldMeSubscriptionCancelResponseToJSON,
  CreateWorldMeSubscriptionPrivateServerCodeResponse,
  CreateWorldMeSubscriptionPrivateServerCodeResponseFromJSON,
  CreateWorldMeSubscriptionPrivateServerCodeResponseToJSON,
  CreateWorldSpaceJoinResponse,
  CreateWorldSpaceJoinResponseFromJSON,
  CreateWorldSpaceJoinResponseToJSON,
  GetWorldEarningPayoutAccountResponse,
  GetWorldEarningPayoutAccountResponseFromJSON,
  GetWorldEarningPayoutAccountResponseToJSON,
  GetWorldEarningResponse,
  GetWorldEarningResponseFromJSON,
  GetWorldEarningResponseToJSON,
  GetWorldEconomyResponse,
  GetWorldEconomyResponseFromJSON,
  GetWorldEconomyResponseToJSON,
  GetWorldExperienceRevenueResponse,
  GetWorldExperienceRevenueResponseFromJSON,
  GetWorldExperienceRevenueResponseToJSON,
  GetWorldExperienceStoreResponse,
  GetWorldExperienceStoreResponseFromJSON,
  GetWorldExperienceStoreResponseToJSON,
  GetWorldPurchaseResponse,
  GetWorldPurchaseResponseFromJSON,
  GetWorldPurchaseResponseToJSON,
  ListWorldEarningAffiliateResponse,
  ListWorldEarningAffiliateResponseFromJSON,
  ListWorldEarningAffiliateResponseToJSON,
  ListWorldEarningLedgerResponse,
  ListWorldEarningLedgerResponseFromJSON,
  ListWorldEarningLedgerResponseToJSON,
  ListWorldEarningPayoutsResponse,
  ListWorldEarningPayoutsResponseFromJSON,
  ListWorldEarningPayoutsResponseToJSON,
  ListWorldExperienceDropTablesResponse,
  ListWorldExperienceDropTablesResponseFromJSON,
  ListWorldExperienceDropTablesResponseToJSON,
  ListWorldExperienceProductsResponse,
  ListWorldExperienceProductsResponseFromJSON,
  ListWorldExperienceProductsResponseToJSON,
  ListWorldExperienceReceiptsResponse,
  ListWorldExperienceReceiptsResponseFromJSON,
  ListWorldExperienceReceiptsResponseToJSON,
  ListWorldMeSubscriptionsResponse,
  ListWorldMeSubscriptionsResponseFromJSON,
  ListWorldMeSubscriptionsResponseToJSON,
  UpdateWorldExperienceProductRequest,
  UpdateWorldExperienceProductRequestFromJSON,
  UpdateWorldExperienceProductRequestToJSON,
  WorldExperienceProductResponse,
  WorldExperienceProductResponseFromJSON,
  WorldExperienceProductResponseToJSON,
} from '../models/index.ts';

export interface CreateWorldExperienceDropTableOperationRequest {
  experienceId: string;
  createWorldExperienceDropTableRequest?: CreateWorldExperienceDropTableRequest;
}

export interface CreateWorldExperienceProductOperationRequest {
  experienceId: string;
  createWorldExperienceProductRequest?: CreateWorldExperienceProductRequest;
}

export interface CreateWorldExperienceProductArchiveRequest {
  experienceId: string;
  productId: string;
}

export interface CreateWorldExperiencePurchaseOperationRequest {
  experienceId: string;
  createWorldExperiencePurchaseRequest?: CreateWorldExperiencePurchaseRequest;
}

export interface CreateWorldExperienceReceiptAckRequest {
  experienceId: string;
  orderId: string;
}

export interface CreateWorldMeReceiptRefundRequest {
  receiptId: string;
}

export interface CreateWorldMeSubscriptionCancelRequest {
  id: string;
}

export interface CreateWorldMeSubscriptionPrivateServerCodeRequest {
  id: string;
}

export interface CreateWorldPurchaseCancelRequest {
  intentId: string;
}

export interface GetWorldExperienceRevenueRequest {
  experienceId: string;
}

export interface GetWorldExperienceStoreRequest {
  experienceId: string;
}

export interface GetWorldPurchaseRequest {
  intentId: string;
}

export interface ListWorldEarningLedgerRequest {
  cursor?: string;
  limit?: number;
}

export interface ListWorldExperienceDropTablesRequest {
  experienceId: string;
}

export interface ListWorldExperienceProductsRequest {
  experienceId: string;
}

export interface ListWorldExperienceReceiptsRequest {
  experienceId: string;
  cursor?: string;
  limit?: number;
  since?: string;
}

export interface UpdateWorldExperienceProductOperationRequest {
  experienceId: string;
  productId: string;
  updateWorldExperienceProductRequest?: UpdateWorldExperienceProductRequest;
}

export class WorldsMoneyApi extends runtime.BaseAPI {

  /**
   * Start or resume Stripe onboarding for your creator payout account. Returns a one-time Stripe URL. Body: { country? } (fixed once the account exists).
   */
  async createWorldEarningPayoutAccountOnboardRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldEarningPayoutAccountOnboardResponse>> {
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
      path: `/v1/worlds/earnings/payout-account/onboard`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldEarningPayoutAccountOnboardResponseFromJSON(jsonValue));
  }

  /**
   * Start or resume Stripe onboarding for your creator payout account. Returns a one-time Stripe URL. Body: { country? } (fixed once the account exists).
   */
  async createWorldEarningPayoutAccountOnboard(initOverrides?: RequestInit): Promise<CreateWorldEarningPayoutAccountOnboardResponse> {
    const response = await this.createWorldEarningPayoutAccountOnboardRaw(initOverrides);
    return await response.value();
  }

  /**
   * Declare a drop table for a paid random item: cosmetic or in-experience outcomes only. Crossly pre-simulates and hashes it.
   */
  async createWorldExperienceDropTableRaw(requestParameters: CreateWorldExperienceDropTableOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceDropTableResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceDropTable.');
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
      path: `/v1/worlds/experiences/{experienceId}/drop-tables`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceDropTableRequestToJSON(requestParameters.createWorldExperienceDropTableRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceDropTableResponseFromJSON(jsonValue));
  }

  /**
   * Declare a drop table for a paid random item: cosmetic or in-experience outcomes only. Crossly pre-simulates and hashes it.
   */
  async createWorldExperienceDropTable(requestParameters: CreateWorldExperienceDropTableOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceDropTableResponse> {
    const response = await this.createWorldExperienceDropTableRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a product: price 50-100,000 cents (a private server may be free), optional per-country prices. Paid random items need an approved drop table and are never tradeable.
   */
  async createWorldExperienceProductRaw(requestParameters: CreateWorldExperienceProductOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceProductResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceProduct.');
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
      path: `/v1/worlds/experiences/{experienceId}/products`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceProductRequestToJSON(requestParameters.createWorldExperienceProductRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceProductResponseFromJSON(jsonValue));
  }

  /**
   * Create a product: price 50-100,000 cents (a private server may be free), optional per-country prices. Paid random items need an approved drop table and are never tradeable.
   */
  async createWorldExperienceProduct(requestParameters: CreateWorldExperienceProductOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceProductResponse> {
    const response = await this.createWorldExperienceProductRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take a product off sale for good. Owned passes and running subscriptions keep working.
   */
  async createWorldExperienceProductArchiveRaw(requestParameters: CreateWorldExperienceProductArchiveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceProductResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceProductArchive.');
    }

    if (requestParameters.productId === null || requestParameters.productId === undefined) {
      throw new runtime.RequiredError('productId','Required parameter requestParameters.productId was null or undefined when calling createWorldExperienceProductArchive.');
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
      path: `/v1/worlds/experiences/{experienceId}/products/{productId}/archive`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"productId"}}`, encodeURIComponent(String(requestParameters.productId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceProductResponseFromJSON(jsonValue));
  }

  /**
   * Take a product off sale for good. Owned passes and running subscriptions keep working.
   */
  async createWorldExperienceProductArchive(requestParameters: CreateWorldExperienceProductArchiveRequest, initOverrides?: RequestInit): Promise<WorldExperienceProductResponse> {
    const response = await this.createWorldExperienceProductArchiveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open a purchase sheet for a product (paid access, a pass…). Returns checkoutPath: the player pays only in the Crossly checkout.
   */
  async createWorldExperiencePurchaseRaw(requestParameters: CreateWorldExperiencePurchaseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePurchaseResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePurchase.');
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
      path: `/v1/worlds/experiences/{experienceId}/purchases`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePurchaseRequestToJSON(requestParameters.createWorldExperiencePurchaseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePurchaseResponseFromJSON(jsonValue));
  }

  /**
   * Open a purchase sheet for a product (paid access, a pass…). Returns checkoutPath: the player pays only in the Crossly checkout.
   */
  async createWorldExperiencePurchase(requestParameters: CreateWorldExperiencePurchaseOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePurchaseResponse> {
    const response = await this.createWorldExperiencePurchaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Acknowledge a grant your back-end made off-server. Idempotent: a second ack reports duplicate.
   */
  async createWorldExperienceReceiptAckRaw(requestParameters: CreateWorldExperienceReceiptAckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceReceiptAckResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceReceiptAck.');
    }

    if (requestParameters.orderId === null || requestParameters.orderId === undefined) {
      throw new runtime.RequiredError('orderId','Required parameter requestParameters.orderId was null or undefined when calling createWorldExperienceReceiptAck.');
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
      path: `/v1/worlds/experiences/{experienceId}/receipts/{orderId}/ack`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"orderId"}}`, encodeURIComponent(String(requestParameters.orderId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceReceiptAckResponseFromJSON(jsonValue));
  }

  /**
   * Acknowledge a grant your back-end made off-server. Idempotent: a second ack reports duplicate.
   */
  async createWorldExperienceReceiptAck(requestParameters: CreateWorldExperienceReceiptAckRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceReceiptAckResponse> {
    const response = await this.createWorldExperienceReceiptAckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Refund a developer product bought by mistake: within the self-refund window and before the experience granted it.
   */
  async createWorldMeReceiptRefundRaw(requestParameters: CreateWorldMeReceiptRefundRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldMeReceiptRefundResponse>> {
    if (requestParameters.receiptId === null || requestParameters.receiptId === undefined) {
      throw new runtime.RequiredError('receiptId','Required parameter requestParameters.receiptId was null or undefined when calling createWorldMeReceiptRefund.');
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
      path: `/v1/worlds/me/receipts/{receiptId}/refund`.replace(`{${"receiptId"}}`, encodeURIComponent(String(requestParameters.receiptId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldMeReceiptRefundResponseFromJSON(jsonValue));
  }

  /**
   * Refund a developer product bought by mistake: within the self-refund window and before the experience granted it.
   */
  async createWorldMeReceiptRefund(requestParameters: CreateWorldMeReceiptRefundRequest, initOverrides?: RequestInit): Promise<CreateWorldMeReceiptRefundResponse> {
    const response = await this.createWorldMeReceiptRefundRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel: no more charges; the benefit lasts to the end of the paid month.
   */
  async createWorldMeSubscriptionCancelRaw(requestParameters: CreateWorldMeSubscriptionCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldMeSubscriptionCancelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldMeSubscriptionCancel.');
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
      path: `/v1/worlds/me/subscriptions/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldMeSubscriptionCancelResponseFromJSON(jsonValue));
  }

  /**
   * Cancel: no more charges; the benefit lasts to the end of the paid month.
   */
  async createWorldMeSubscriptionCancel(requestParameters: CreateWorldMeSubscriptionCancelRequest, initOverrides?: RequestInit): Promise<CreateWorldMeSubscriptionCancelResponse> {
    const response = await this.createWorldMeSubscriptionCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A fresh access code for your private server (the previous one stops working). Join with reservedCode.
   */
  async createWorldMeSubscriptionPrivateServerCodeRaw(requestParameters: CreateWorldMeSubscriptionPrivateServerCodeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldMeSubscriptionPrivateServerCodeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWorldMeSubscriptionPrivateServerCode.');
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
      path: `/v1/worlds/me/subscriptions/{id}/private-server-code`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldMeSubscriptionPrivateServerCodeResponseFromJSON(jsonValue));
  }

  /**
   * A fresh access code for your private server (the previous one stops working). Join with reservedCode.
   */
  async createWorldMeSubscriptionPrivateServerCode(requestParameters: CreateWorldMeSubscriptionPrivateServerCodeRequest, initOverrides?: RequestInit): Promise<CreateWorldMeSubscriptionPrivateServerCodeResponse> {
    const response = await this.createWorldMeSubscriptionPrivateServerCodeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel an unpaid purchase sheet.
   */
  async createWorldPurchaseCancelRaw(requestParameters: CreateWorldPurchaseCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldSpaceJoinResponse>> {
    if (requestParameters.intentId === null || requestParameters.intentId === undefined) {
      throw new runtime.RequiredError('intentId','Required parameter requestParameters.intentId was null or undefined when calling createWorldPurchaseCancel.');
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
      path: `/v1/worlds/purchases/{intentId}/cancel`.replace(`{${"intentId"}}`, encodeURIComponent(String(requestParameters.intentId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldSpaceJoinResponseFromJSON(jsonValue));
  }

  /**
   * Cancel an unpaid purchase sheet.
   */
  async createWorldPurchaseCancel(requestParameters: CreateWorldPurchaseCancelRequest, initOverrides?: RequestInit): Promise<CreateWorldSpaceJoinResponse> {
    const response = await this.createWorldPurchaseCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly Carnival earnings: pending, available, held, paid; next payout; what cashing out still needs.
   */
  async getWorldEarningRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldEarningResponse>> {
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
      path: `/v1/worlds/earnings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldEarningResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly Carnival earnings: pending, available, held, paid; next payout; what cashing out still needs.
   */
  async getWorldEarning(initOverrides?: RequestInit): Promise<GetWorldEarningResponse> {
    const response = await this.getWorldEarningRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your creator payout account (your own, separate from any store payout account): not_started, pending, restricted, active or payouts_unavailable.
   */
  async getWorldEarningPayoutAccountRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldEarningPayoutAccountResponse>> {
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
      path: `/v1/worlds/earnings/payout-account`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldEarningPayoutAccountResponseFromJSON(jsonValue));
  }

  /**
   * Your creator payout account (your own, separate from any store payout account): not_started, pending, restricted, active or payouts_unavailable.
   */
  async getWorldEarningPayoutAccount(initOverrides?: RequestInit): Promise<GetWorldEarningPayoutAccountResponse> {
    const response = await this.getWorldEarningPayoutAccountRaw(initOverrides);
    return await response.value();
  }

  /**
   * The published payout formula: splits, thresholds, scheduled changes (90-day notice) and guarantees.
   */
  async getWorldEconomyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldEconomyResponse>> {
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
      path: `/v1/worlds/economy`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldEconomyResponseFromJSON(jsonValue));
  }

  /**
   * The published payout formula: splits, thresholds, scheduled changes (90-day notice) and guarantees.
   */
  async getWorldEconomy(initOverrides?: RequestInit): Promise<GetWorldEconomyResponse> {
    const response = await this.getWorldEconomyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Gross, tax, refunds, chargebacks, net and your share per product, plus pending / available / paid.
   */
  async getWorldExperienceRevenueRaw(requestParameters: GetWorldExperienceRevenueRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceRevenueResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceRevenue.');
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
      path: `/v1/worlds/experiences/{experienceId}/revenue`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceRevenueResponseFromJSON(jsonValue));
  }

  /**
   * Gross, tax, refunds, chargebacks, net and your share per product, plus pending / available / paid.
   */
  async getWorldExperienceRevenue(requestParameters: GetWorldExperienceRevenueRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceRevenueResponse> {
    const response = await this.getWorldExperienceRevenueRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * An experience\'s store as you see it: your regional price, odds for paid random items, what you own.
   */
  async getWorldExperienceStoreRaw(requestParameters: GetWorldExperienceStoreRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceStoreResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceStore.');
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
      path: `/v1/worlds/experiences/{experienceId}/store`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceStoreResponseFromJSON(jsonValue));
  }

  /**
   * An experience\'s store as you see it: your regional price, odds for paid random items, what you own.
   */
  async getWorldExperienceStore(requestParameters: GetWorldExperienceStoreRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceStoreResponse> {
    const response = await this.getWorldExperienceStoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A purchase sheet: item, price, tax, total, odds, status.
   */
  async getWorldPurchaseRaw(requestParameters: GetWorldPurchaseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPurchaseResponse>> {
    if (requestParameters.intentId === null || requestParameters.intentId === undefined) {
      throw new runtime.RequiredError('intentId','Required parameter requestParameters.intentId was null or undefined when calling getWorldPurchase.');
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
      path: `/v1/worlds/purchases/{intentId}`.replace(`{${"intentId"}}`, encodeURIComponent(String(requestParameters.intentId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPurchaseResponseFromJSON(jsonValue));
  }

  /**
   * A purchase sheet: item, price, tax, total, odds, status.
   */
  async getWorldPurchase(requestParameters: GetWorldPurchaseRequest, initOverrides?: RequestInit): Promise<GetWorldPurchaseResponse> {
    const response = await this.getWorldPurchaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Real-goods orders attributed to your games: the fee, your 20% share, and whether it is posted.
   */
  async listWorldEarningAffiliateRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldEarningAffiliateResponse>> {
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
      path: `/v1/worlds/earnings/affiliate`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldEarningAffiliateResponseFromJSON(jsonValue));
  }

  /**
   * Real-goods orders attributed to your games: the fee, your 20% share, and whether it is posted.
   */
  async listWorldEarningAffiliate(initOverrides?: RequestInit): Promise<ListWorldEarningAffiliateResponse> {
    const response = await this.listWorldEarningAffiliateRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your creator ledger, newest first: every earning and reversal. Cursor-paged.
   */
  async listWorldEarningLedgerRaw(requestParameters: ListWorldEarningLedgerRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldEarningLedgerResponse>> {
    const queryParameters: any = {};

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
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
      path: `/v1/worlds/earnings/ledger`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldEarningLedgerResponseFromJSON(jsonValue));
  }

  /**
   * Your creator ledger, newest first: every earning and reversal. Cursor-paged.
   */
  async listWorldEarningLedger(requestParameters: ListWorldEarningLedgerRequest = {}, initOverrides?: RequestInit): Promise<ListWorldEarningLedgerResponse> {
    const response = await this.listWorldEarningLedgerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your monthly Crossly Carnival payouts.
   */
  async listWorldEarningPayoutsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldEarningPayoutsResponse>> {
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
      path: `/v1/worlds/earnings/payouts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldEarningPayoutsResponseFromJSON(jsonValue));
  }

  /**
   * Your monthly Crossly Carnival payouts.
   */
  async listWorldEarningPayouts(initOverrides?: RequestInit): Promise<ListWorldEarningPayoutsResponse> {
    const response = await this.listWorldEarningPayoutsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Declared drop tables with their odds, simulation (10^6 draws) and hash.
   */
  async listWorldExperienceDropTablesRaw(requestParameters: ListWorldExperienceDropTablesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceDropTablesResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceDropTables.');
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
      path: `/v1/worlds/experiences/{experienceId}/drop-tables`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceDropTablesResponseFromJSON(jsonValue));
  }

  /**
   * Declared drop tables with their odds, simulation (10^6 draws) and hash.
   */
  async listWorldExperienceDropTables(requestParameters: ListWorldExperienceDropTablesRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceDropTablesResponse> {
    const response = await this.listWorldExperienceDropTablesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What an experience sells: passes, developer products, subscriptions, private servers, paid access (?includeArchived=true).
   */
  async listWorldExperienceProductsRaw(requestParameters: ListWorldExperienceProductsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceProductsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceProducts.');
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
      path: `/v1/worlds/experiences/{experienceId}/products`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceProductsResponseFromJSON(jsonValue));
  }

  /**
   * What an experience sells: passes, developer products, subscriptions, private servers, paid access (?includeArchived=true).
   */
  async listWorldExperienceProducts(requestParameters: ListWorldExperienceProductsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceProductsResponse> {
    const response = await this.listWorldExperienceProductsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every purchase: orderId, sub, product, price, net, state (paid/delivered/granted/refunded/revoked). Cursor-paged; ?since=.
   */
  async listWorldExperienceReceiptsRaw(requestParameters: ListWorldExperienceReceiptsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceReceiptsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceReceipts.');
    }

    const queryParameters: any = {};

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.since !== undefined) {
      queryParameters['since'] = requestParameters.since;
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
      path: `/v1/worlds/experiences/{experienceId}/receipts`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceReceiptsResponseFromJSON(jsonValue));
  }

  /**
   * Every purchase: orderId, sub, product, price, net, state (paid/delivered/granted/refunded/revoked). Cursor-paged; ?since=.
   */
  async listWorldExperienceReceipts(requestParameters: ListWorldExperienceReceiptsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceReceiptsResponse> {
    const response = await this.listWorldExperienceReceiptsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your experience subscriptions and private servers.
   */
  async listWorldMeSubscriptionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldMeSubscriptionsResponse>> {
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
      path: `/v1/worlds/me/subscriptions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldMeSubscriptionsResponseFromJSON(jsonValue));
  }

  /**
   * Your experience subscriptions and private servers.
   */
  async listWorldMeSubscriptions(initOverrides?: RequestInit): Promise<ListWorldMeSubscriptionsResponse> {
    const response = await this.listWorldMeSubscriptionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Edit a product: name, description, icon, price, regional prices, hourly limit, on/off sale. Kind and place never change.
   */
  async updateWorldExperienceProductRaw(requestParameters: UpdateWorldExperienceProductOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceProductResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceProduct.');
    }

    if (requestParameters.productId === null || requestParameters.productId === undefined) {
      throw new runtime.RequiredError('productId','Required parameter requestParameters.productId was null or undefined when calling updateWorldExperienceProduct.');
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
      path: `/v1/worlds/experiences/{experienceId}/products/{productId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"productId"}}`, encodeURIComponent(String(requestParameters.productId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceProductRequestToJSON(requestParameters.updateWorldExperienceProductRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceProductResponseFromJSON(jsonValue));
  }

  /**
   * Edit a product: name, description, icon, price, regional prices, hourly limit, on/off sale. Kind and place never change.
   */
  async updateWorldExperienceProduct(requestParameters: UpdateWorldExperienceProductOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceProductResponse> {
    const response = await this.updateWorldExperienceProductRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
