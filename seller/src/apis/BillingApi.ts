import * as runtime from '../runtime.ts';
import {
  CreateBillingUpgradeRequest,
  CreateBillingUpgradeRequestFromJSON,
  CreateBillingUpgradeRequestToJSON,
  CreateBillingUpgradeResponse,
  CreateBillingUpgradeResponseFromJSON,
  CreateBillingUpgradeResponseToJSON,
  GetBillingUsagePolicyResponse,
  GetBillingUsagePolicyResponseFromJSON,
  GetBillingUsagePolicyResponseToJSON,
  GetBillingUsageResponse,
  GetBillingUsageResponseFromJSON,
  GetBillingUsageResponseToJSON,
  ListBillingAppAllowancesResponse,
  ListBillingAppAllowancesResponseFromJSON,
  ListBillingAppAllowancesResponseToJSON,
  ListBillingInvoicesResponse,
  ListBillingInvoicesResponseFromJSON,
  ListBillingInvoicesResponseToJSON,
  ListBillingPlansResponse,
  ListBillingPlansResponseFromJSON,
  ListBillingPlansResponseToJSON,
  UpdateBillingUsagePolicyRequest,
  UpdateBillingUsagePolicyRequestFromJSON,
  UpdateBillingUsagePolicyRequestToJSON,
} from '../models/index.ts';

export interface CreateBillingUpgradeOperationRequest {
  createBillingUpgradeRequest: CreateBillingUpgradeRequest;
}

export interface ListBillingInvoicesRequest {
  cursor?: string;
  status?: ListBillingInvoicesStatusEnum;
  from?: string;
  to?: string;
  min?: number;
  max?: number;
  q?: string;
  limit?: number;
}

export interface UpdateBillingUsagePolicyOperationRequest {
  updateBillingUsagePolicyRequest: UpdateBillingUsagePolicyRequest;
}

export class BillingApi extends runtime.BaseAPI {

  /**
   * Returns a Stripe Checkout URL. Nothing is charged by this call — a person completes the payment. Downgrades and cancellation are not available to a token at all; they stay with the account owner. Every store has its own plan: the store is `X-Storefront-Id` (omitted: the default store). A store already on a plan answers 409 (change it in Billing); a store sharing a grandfathered plan can pass `separate: true` to take its own.
   * Start an upgrade of a store\'s plan.
   */
  async createBillingUpgradeRaw(requestParameters: CreateBillingUpgradeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBillingUpgradeResponse>> {
    if (requestParameters.createBillingUpgradeRequest === null || requestParameters.createBillingUpgradeRequest === undefined) {
      throw new runtime.RequiredError('createBillingUpgradeRequest','Required parameter requestParameters.createBillingUpgradeRequest was null or undefined when calling createBillingUpgrade.');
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
      path: `/v1/billing/upgrade`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBillingUpgradeRequestToJSON(requestParameters.createBillingUpgradeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBillingUpgradeResponseFromJSON(jsonValue));
  }

  /**
   * Returns a Stripe Checkout URL. Nothing is charged by this call — a person completes the payment. Downgrades and cancellation are not available to a token at all; they stay with the account owner. Every store has its own plan: the store is `X-Storefront-Id` (omitted: the default store). A store already on a plan answers 409 (change it in Billing); a store sharing a grandfathered plan can pass `separate: true` to take its own.
   * Start an upgrade of a store\'s plan.
   */
  async createBillingUpgrade(requestParameters: CreateBillingUpgradeOperationRequest, initOverrides?: RequestInit): Promise<CreateBillingUpgradeResponse> {
    const response = await this.createBillingUpgradeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store is `X-Storefront-Id` (omitted: the default store). `pooled` is true when one plan covers several stores and its limits are shared by them; `used` is then the sum across those stores. A null `limit` means no cap. `upgradeTier` is the cheapest plan that raises a limit; `resetsAt` is when a monthly count starts again (null for a standing count). A teammate\'s token needs a billing grant on that store.
   * A store\'s plan and its usage against the plan\'s limits (used of limit, per metered limit).
   */
  async getBillingUsageRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBillingUsageResponse>> {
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
      path: `/v1/billing/usage`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBillingUsageResponseFromJSON(jsonValue));
  }

  /**
   * The store is `X-Storefront-Id` (omitted: the default store). `pooled` is true when one plan covers several stores and its limits are shared by them; `used` is then the sum across those stores. A null `limit` means no cap. `upgradeTier` is the cheapest plan that raises a limit; `resetsAt` is when a monthly count starts again (null for a standing count). A teammate\'s token needs a billing grant on that store.
   * A store\'s plan and its usage against the plan\'s limits (used of limit, per metered limit).
   */
  async getBillingUsage(initOverrides?: RequestInit): Promise<GetBillingUsageResponse> {
    const response = await this.getBillingUsageRaw(initOverrides);
    return await response.value();
  }

  /**
   * `atLimit` is `notify` (tell me only, the default) or `pause_low_priority` (workflows tagged `low-priority` wait until the monthly count resets or the limit goes up). `pausedUntil` is set while they are held, with the limit that caused it in `pausedBy`. The store is `X-Storefront-Id` (omitted: the default store).
   * A store\'s usage policy: what happens at 100% of a monthly plan limit.
   */
  async getBillingUsagePolicyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBillingUsagePolicyResponse>> {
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
      path: `/v1/billing/usage-policy`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBillingUsagePolicyResponseFromJSON(jsonValue));
  }

  /**
   * `atLimit` is `notify` (tell me only, the default) or `pause_low_priority` (workflows tagged `low-priority` wait until the monthly count resets or the limit goes up). `pausedUntil` is set while they are held, with the limit that caused it in `pausedBy`. The store is `X-Storefront-Id` (omitted: the default store).
   * A store\'s usage policy: what happens at 100% of a monthly plan limit.
   */
  async getBillingUsagePolicy(initOverrides?: RequestInit): Promise<GetBillingUsagePolicyResponse> {
    const response = await this.getBillingUsagePolicyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Staff can let an OAuth app list above a seller\'s plan, counted apart from the plan\'s itemsPerMonth and only on the allowance\'s platforms. `label` is the sentence to show (12 of 10,000 managed by Infinity; ... this month via Infinity (resets Dec 1); or counts toward your plan for limitMode shared).
   * Your listing allowances through OAuth apps (used of limit, per app, with its platform scope).
   */
  async listBillingAppAllowancesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBillingAppAllowancesResponse>> {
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
      path: `/v1/billing/app-allowances`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBillingAppAllowancesResponseFromJSON(jsonValue));
  }

  /**
   * Staff can let an OAuth app list above a seller\'s plan, counted apart from the plan\'s itemsPerMonth and only on the allowance\'s platforms. `label` is the sentence to show (12 of 10,000 managed by Infinity; ... this month via Infinity (resets Dec 1); or counts toward your plan for limitMode shared).
   * Your listing allowances through OAuth apps (used of limit, per app, with its platform scope).
   */
  async listBillingAppAllowances(initOverrides?: RequestInit): Promise<ListBillingAppAllowancesResponse> {
    const response = await this.listBillingAppAllowancesRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store is `X-Storefront-Id` (omitted: the default store). Filters: `status`, `from`/`to` (YYYY-MM-DD, inclusive, UTC), `min`/`max` (amount in cents), `q` (part of the invoice number). Paged by `cursor`: pass `pagination.nextCursor` (also in `meta.nextCursor`) of the previous page; null means the last page. Amounts are cents in `currency`.
   * List a store\'s plan invoices, newest first, with search and filters.
   */
  async listBillingInvoicesRaw(requestParameters: ListBillingInvoicesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBillingInvoicesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
    }

    if (requestParameters.min !== undefined) {
      queryParameters['min'] = requestParameters.min;
    }

    if (requestParameters.max !== undefined) {
      queryParameters['max'] = requestParameters.max;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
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
      path: `/v1/billing/invoices`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBillingInvoicesResponseFromJSON(jsonValue));
  }

  /**
   * The store is `X-Storefront-Id` (omitted: the default store). Filters: `status`, `from`/`to` (YYYY-MM-DD, inclusive, UTC), `min`/`max` (amount in cents), `q` (part of the invoice number). Paged by `cursor`: pass `pagination.nextCursor` (also in `meta.nextCursor`) of the previous page; null means the last page. Amounts are cents in `currency`.
   * List a store\'s plan invoices, newest first, with search and filters.
   */
  async listBillingInvoices(requestParameters: ListBillingInvoicesRequest = {}, initOverrides?: RequestInit): Promise<ListBillingInvoicesResponse> {
    const response = await this.listBillingInvoicesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Prices are the Stripe Prices checkout charges (whole USD). A null limit means no cap.
   * List the plans with their prices, limits and features.
   */
  async listBillingPlansRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBillingPlansResponse>> {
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
      path: `/v1/billing/plans`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBillingPlansResponseFromJSON(jsonValue));
  }

  /**
   * Prices are the Stripe Prices checkout charges (whole USD). A null limit means no cap.
   * List the plans with their prices, limits and features.
   */
  async listBillingPlans(initOverrides?: RequestInit): Promise<ListBillingPlansResponse> {
    const response = await this.listBillingPlansRaw(initOverrides);
    return await response.value();
  }

  /**
   * `notify` tells the seller only (75%, 90% and 100% notices and the `billing.usage_threshold` event); `pause_low_priority` also holds workflows tagged `low-priority` until the count resets on the 1st or the limit goes up. Switching to `notify` releases a hold at once. The store is `X-Storefront-Id`.
   * Set a store\'s usage policy: what happens at 100% of a monthly plan limit.
   */
  async updateBillingUsagePolicyRaw(requestParameters: UpdateBillingUsagePolicyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBillingUsagePolicyResponse>> {
    if (requestParameters.updateBillingUsagePolicyRequest === null || requestParameters.updateBillingUsagePolicyRequest === undefined) {
      throw new runtime.RequiredError('updateBillingUsagePolicyRequest','Required parameter requestParameters.updateBillingUsagePolicyRequest was null or undefined when calling updateBillingUsagePolicy.');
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
      path: `/v1/billing/usage-policy`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBillingUsagePolicyRequestToJSON(requestParameters.updateBillingUsagePolicyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBillingUsagePolicyResponseFromJSON(jsonValue));
  }

  /**
   * `notify` tells the seller only (75%, 90% and 100% notices and the `billing.usage_threshold` event); `pause_low_priority` also holds workflows tagged `low-priority` until the count resets on the 1st or the limit goes up. Switching to `notify` releases a hold at once. The store is `X-Storefront-Id`.
   * Set a store\'s usage policy: what happens at 100% of a monthly plan limit.
   */
  async updateBillingUsagePolicy(requestParameters: UpdateBillingUsagePolicyOperationRequest, initOverrides?: RequestInit): Promise<GetBillingUsagePolicyResponse> {
    const response = await this.updateBillingUsagePolicyRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListBillingInvoicesStatusEnum {
  Draft = 'draft',
  Open = 'open',
  Paid = 'paid',
  Uncollectible = 'uncollectible',
  Void = 'void'
}
