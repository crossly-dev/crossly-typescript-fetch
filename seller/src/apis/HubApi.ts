import * as runtime from '../runtime.ts';
import {
  CreateHubAgentChangeApplyResponse,
  CreateHubAgentChangeApplyResponseFromJSON,
  CreateHubAgentChangeApplyResponseToJSON,
  CreateHubAgentChangeRequest,
  CreateHubAgentChangeRequestFromJSON,
  CreateHubAgentChangeRequestToJSON,
  GetHubAgentGuardrailResponse,
  GetHubAgentGuardrailResponseFromJSON,
  GetHubAgentGuardrailResponseToJSON,
  HubAgentChangeResponse,
  HubAgentChangeResponseFromJSON,
  HubAgentChangeResponseToJSON,
  ListHubAgentChangesResponse,
  ListHubAgentChangesResponseFromJSON,
  ListHubAgentChangesResponseToJSON,
} from '../models/index.ts';

export interface CreateHubAgentChangeOperationRequest {
  createHubAgentChangeRequest?: CreateHubAgentChangeRequest;
}

export interface CreateHubAgentChangeApplyRequest {
  id: string;
}

export interface CreateHubAgentChangeWithdrawRequest {
  id: string;
}

export interface GetHubAgentChangeRequest {
  id: string;
}

export interface ListHubAgentChangesRequest {
  status?: ListHubAgentChangesStatusEnum;
  page?: number;
  pageSize?: number;
}

export class HubApi extends runtime.BaseAPI {

  /**
   * Stage a Hub write for the seller to approve instead of running it: `tool` (discount_code_create, discount_code_update, discount_code_archive, promo_rule_create, sale_create, sale_end, drop_create, drop_schedule, live_show_create, campaign_send, gift_card_issue, review_reply, brand_kit_update, wholesale_lot_create, campaigns_create, campaigns_send), `params` (path ids the tool needs), `fields` (the body its own /v1 route takes), `summary` (one line the seller reads) and `reason`. Refused (400 agent_guardrail) past the store’s agent guardrails. The seller is asked on their phone; apply it once approved.
   */
  async createHubAgentChangeRaw(requestParameters: CreateHubAgentChangeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<HubAgentChangeResponse>> {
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
      path: `/v1/hub/agent-changes`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateHubAgentChangeRequestToJSON(requestParameters.createHubAgentChangeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => HubAgentChangeResponseFromJSON(jsonValue));
  }

  /**
   * Stage a Hub write for the seller to approve instead of running it: `tool` (discount_code_create, discount_code_update, discount_code_archive, promo_rule_create, sale_create, sale_end, drop_create, drop_schedule, live_show_create, campaign_send, gift_card_issue, review_reply, brand_kit_update, wholesale_lot_create, campaigns_create, campaigns_send), `params` (path ids the tool needs), `fields` (the body its own /v1 route takes), `summary` (one line the seller reads) and `reason`. Refused (400 agent_guardrail) past the store’s agent guardrails. The seller is asked on their phone; apply it once approved.
   */
  async createHubAgentChange(requestParameters: CreateHubAgentChangeOperationRequest = {}, initOverrides?: RequestInit): Promise<HubAgentChangeResponse> {
    const response = await this.createHubAgentChangeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Run an APPROVED agent change: its /v1 route runs now with this token (only the token that staged it). `statusCode` and `response` are that route’s answer; a 4xx marks the change failed, a 5xx leaves it approved to try again. 409 agent_change_state while it is not approved.
   */
  async createHubAgentChangeApplyRaw(requestParameters: CreateHubAgentChangeApplyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateHubAgentChangeApplyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createHubAgentChangeApply.');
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
      path: `/v1/hub/agent-changes/{id}/apply`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateHubAgentChangeApplyResponseFromJSON(jsonValue));
  }

  /**
   * Run an APPROVED agent change: its /v1 route runs now with this token (only the token that staged it). `statusCode` and `response` are that route’s answer; a 4xx marks the change failed, a 5xx leaves it approved to try again. 409 agent_change_state while it is not approved.
   */
  async createHubAgentChangeApply(requestParameters: CreateHubAgentChangeApplyRequest, initOverrides?: RequestInit): Promise<CreateHubAgentChangeApplyResponse> {
    const response = await this.createHubAgentChangeApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Withdraw an agent change nobody applied yet (pending or approved): it never runs.
   */
  async createHubAgentChangeWithdrawRaw(requestParameters: CreateHubAgentChangeWithdrawRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<HubAgentChangeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createHubAgentChangeWithdraw.');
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
      path: `/v1/hub/agent-changes/{id}/withdraw`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => HubAgentChangeResponseFromJSON(jsonValue));
  }

  /**
   * Withdraw an agent change nobody applied yet (pending or approved): it never runs.
   */
  async createHubAgentChangeWithdraw(requestParameters: CreateHubAgentChangeWithdrawRequest, initOverrides?: RequestInit): Promise<HubAgentChangeResponse> {
    const response = await this.createHubAgentChangeWithdrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One agent change: what it does, its status, the decision and, once applied, the route’s answer.
   */
  async getHubAgentChangeRaw(requestParameters: GetHubAgentChangeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<HubAgentChangeResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getHubAgentChange.');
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
      path: `/v1/hub/agent-changes/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => HubAgentChangeResponseFromJSON(jsonValue));
  }

  /**
   * One agent change: what it does, its status, the decision and, once applied, the route’s answer.
   */
  async getHubAgentChange(requestParameters: GetHubAgentChangeRequest, initOverrides?: RequestInit): Promise<HubAgentChangeResponse> {
    const response = await this.getHubAgentChangeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store’s agent guardrails: `maxDiscountPct` (the biggest discount an agent may stage), `offerFloorPct` (no price under this % of list), `maxBatchItems` (most items one change touches), `expiryHours` (how long a change waits for a decision). The seller sets them in the app.
   */
  async getHubAgentGuardrailRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetHubAgentGuardrailResponse>> {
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
      path: `/v1/hub/agent-guardrails`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetHubAgentGuardrailResponseFromJSON(jsonValue));
  }

  /**
   * The store’s agent guardrails: `maxDiscountPct` (the biggest discount an agent may stage), `offerFloorPct` (no price under this % of list), `maxBatchItems` (most items one change touches), `expiryHours` (how long a change waits for a decision). The seller sets them in the app.
   */
  async getHubAgentGuardrail(initOverrides?: RequestInit): Promise<GetHubAgentGuardrailResponse> {
    const response = await this.getHubAgentGuardrailRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store’s agent changes, newest first: `status` open (pending + approved, default) | all | pending | approved | rejected | applied | failed | cancelled | expired; `page`, `pageSize` (≤ 100). This is the Hub’s attention queue for agents.
   */
  async listHubAgentChangesRaw(requestParameters: ListHubAgentChangesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListHubAgentChangesResponse>> {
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
      path: `/v1/hub/agent-changes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListHubAgentChangesResponseFromJSON(jsonValue));
  }

  /**
   * The store’s agent changes, newest first: `status` open (pending + approved, default) | all | pending | approved | rejected | applied | failed | cancelled | expired; `page`, `pageSize` (≤ 100). This is the Hub’s attention queue for agents.
   */
  async listHubAgentChanges(requestParameters: ListHubAgentChangesRequest = {}, initOverrides?: RequestInit): Promise<ListHubAgentChangesResponse> {
    const response = await this.listHubAgentChangesRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListHubAgentChangesStatusEnum {
  All = 'all',
  Expired = 'expired',
  Pending = 'pending',
  Cancelled = 'cancelled',
  Open = 'open',
  Failed = 'failed',
  Applied = 'applied',
  Rejected = 'rejected',
  Approved = 'approved'
}
