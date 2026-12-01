import * as runtime from '../runtime.ts';
import {
  GetCreatorRewardFormulaResponse,
  GetCreatorRewardFormulaResponseFromJSON,
  GetCreatorRewardFormulaResponseToJSON,
  GetCreatorRewardMeResponse,
  GetCreatorRewardMeResponseFromJSON,
  GetCreatorRewardMeResponseToJSON,
  GetPublicCreatorRewardReconciliationResponse,
  GetPublicCreatorRewardReconciliationResponseFromJSON,
  GetPublicCreatorRewardReconciliationResponseToJSON,
  ListCreatorRewardMeResponse,
  ListCreatorRewardMeResponseFromJSON,
  ListCreatorRewardMeResponseToJSON,
  ListCreatorRewardMonthsResponse,
  ListCreatorRewardMonthsResponseFromJSON,
  ListCreatorRewardMonthsResponseToJSON,
} from '../models/index.ts';

export interface GetCreatorRewardMeRequest {
  month: string;
}

export interface GetPublicCreatorRewardReconciliationRequest {
  limit?: number;
}

export class CreatorRewardsApi extends runtime.BaseAPI {

  /**
   * The Creator Rewards formula: the pool\'s share of Crossly\'s Crossly Carnival take in force, the counting rules, and any scheduled change (announced at least 90 days ahead).
   */
  async getCreatorRewardFormulaRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorRewardFormulaResponse>> {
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
      path: `/v1/creator-rewards/formula`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorRewardFormulaResponseFromJSON(jsonValue));
  }

  /**
   * The Creator Rewards formula: the pool\'s share of Crossly\'s Crossly Carnival take in force, the counting rules, and any scheduled change (announced at least 90 days ahead).
   */
  async getCreatorRewardFormula(initOverrides?: RequestInit): Promise<GetCreatorRewardFormulaResponse> {
    const response = await this.getCreatorRewardFormulaRaw(initOverrides);
    return await response.value();
  }

  /**
   * One month of your Creator Rewards (YYYY-MM).
   */
  async getCreatorRewardMeRaw(requestParameters: GetCreatorRewardMeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorRewardMeResponse>> {
    if (requestParameters.month === null || requestParameters.month === undefined) {
      throw new runtime.RequiredError('month','Required parameter requestParameters.month was null or undefined when calling getCreatorRewardMe.');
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
      path: `/v1/creator-rewards/me/{month}`.replace(`{${"month"}}`, encodeURIComponent(String(requestParameters.month))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorRewardMeResponseFromJSON(jsonValue));
  }

  /**
   * One month of your Creator Rewards (YYYY-MM).
   */
  async getCreatorRewardMe(requestParameters: GetCreatorRewardMeRequest, initOverrides?: RequestInit): Promise<GetCreatorRewardMeResponse> {
    const response = await this.getCreatorRewardMeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Public monthly reconciliation of Creator Rewards (no auth): per month the pool funded from Crossly\'s take, carried in, distributed, paid (from the ledger), carried over, the formula version and weights, eligible experiences and every check; plus the formula in force and scheduled changes (90-day notice).
   */
  async getPublicCreatorRewardReconciliationRaw(requestParameters: GetPublicCreatorRewardReconciliationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPublicCreatorRewardReconciliationResponse>> {
    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    const response = await this.request({
      path: `/v1/public/creator-rewards/reconciliation`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPublicCreatorRewardReconciliationResponseFromJSON(jsonValue));
  }

  /**
   * Public monthly reconciliation of Creator Rewards (no auth): per month the pool funded from Crossly\'s take, carried in, distributed, paid (from the ledger), carried over, the formula version and weights, eligible experiences and every check; plus the formula in force and scheduled changes (90-day notice).
   */
  async getPublicCreatorRewardReconciliation(requestParameters: GetPublicCreatorRewardReconciliationRequest = {}, initOverrides?: RequestInit): Promise<GetPublicCreatorRewardReconciliationResponse> {
    const response = await this.getPublicCreatorRewardReconciliationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your Creator Rewards: each month, each experience you own or are paid for (counted minutes and players, exclusions, its amount, your part).
   */
  async listCreatorRewardMeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorRewardMeResponse>> {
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
      path: `/v1/creator-rewards/me`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorRewardMeResponseFromJSON(jsonValue));
  }

  /**
   * Your Creator Rewards: each month, each experience you own or are paid for (counted minutes and players, exclusions, its amount, your part).
   */
  async listCreatorRewardMe(initOverrides?: RequestInit): Promise<ListCreatorRewardMeResponse> {
    const response = await this.listCreatorRewardMeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every calculated month: Crossly\'s take, the funded share, the pool, what was distributed and carried, counted minutes and exclusions by reason.
   */
  async listCreatorRewardMonthsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorRewardMonthsResponse>> {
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
      path: `/v1/creator-rewards/months`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorRewardMonthsResponseFromJSON(jsonValue));
  }

  /**
   * Every calculated month: Crossly\'s take, the funded share, the pool, what was distributed and carried, counted minutes and exclusions by reason.
   */
  async listCreatorRewardMonths(initOverrides?: RequestInit): Promise<ListCreatorRewardMonthsResponse> {
    const response = await this.listCreatorRewardMonthsRaw(initOverrides);
    return await response.value();
  }

}
