import * as runtime from '../runtime.ts';
import {
  AutomationResponse,
  AutomationResponseFromJSON,
  AutomationResponseToJSON,
  AutomationSharingScheduleResponse,
  AutomationSharingScheduleResponseFromJSON,
  AutomationSharingScheduleResponseToJSON,
  CreateAutomationPauseRequest,
  CreateAutomationPauseRequestFromJSON,
  CreateAutomationPauseRequestToJSON,
  CreateAutomationRuleImportRequest,
  CreateAutomationRuleImportRequestFromJSON,
  CreateAutomationRuleImportRequestToJSON,
  CreateAutomationRuleImportResponse,
  CreateAutomationRuleImportResponseFromJSON,
  CreateAutomationRuleImportResponseToJSON,
  CreateAutomationRuleRunNowResponse,
  CreateAutomationRuleRunNowResponseFromJSON,
  CreateAutomationRuleRunNowResponseToJSON,
  CreateAutomationRuleValidateRecipeRequest,
  CreateAutomationRuleValidateRecipeRequestFromJSON,
  CreateAutomationRuleValidateRecipeRequestToJSON,
  CreateAutomationRuleValidateRecipeResponse,
  CreateAutomationRuleValidateRecipeResponseFromJSON,
  CreateAutomationRuleValidateRecipeResponseToJSON,
  CreateAutomationSharingScheduleRequest,
  CreateAutomationSharingScheduleRequestFromJSON,
  CreateAutomationSharingScheduleRequestToJSON,
  CreateAutomationSharingScheduleRunResponse,
  CreateAutomationSharingScheduleRunResponseFromJSON,
  CreateAutomationSharingScheduleRunResponseToJSON,
  CreateRepriceEventSkipResponse,
  CreateRepriceEventSkipResponseFromJSON,
  CreateRepriceEventSkipResponseToJSON,
  CreateRepricingAssignmentRequest,
  CreateRepricingAssignmentRequestFromJSON,
  CreateRepricingAssignmentRequestToJSON,
  CreateRepricingAssignmentResponse,
  CreateRepricingAssignmentResponseFromJSON,
  CreateRepricingAssignmentResponseToJSON,
  DeleteStoryResponse,
  DeleteStoryResponseFromJSON,
  DeleteStoryResponseToJSON,
  GetAutomationActivityOutcomeResponse,
  GetAutomationActivityOutcomeResponseFromJSON,
  GetAutomationActivityOutcomeResponseToJSON,
  GetAutomationActivityResponse,
  GetAutomationActivityResponseFromJSON,
  GetAutomationActivityResponseToJSON,
  GetAutomationCatalogResponse,
  GetAutomationCatalogResponseFromJSON,
  GetAutomationCatalogResponseToJSON,
  GetAutomationGuardrailUsageResponse,
  GetAutomationGuardrailUsageResponseFromJSON,
  GetAutomationGuardrailUsageResponseToJSON,
  GetAutomationRuleExportByIdResponse,
  GetAutomationRuleExportByIdResponseFromJSON,
  GetAutomationRuleExportByIdResponseToJSON,
  GetAutomationRuleExportResponse,
  GetAutomationRuleExportResponseFromJSON,
  GetAutomationRuleExportResponseToJSON,
  GetAutomationRuleResponse,
  GetAutomationRuleResponseFromJSON,
  GetAutomationRuleResponseToJSON,
  GetRepricingStrategyResponse,
  GetRepricingStrategyResponseFromJSON,
  GetRepricingStrategyResponseToJSON,
  ListAutomationActivityEventsResponse,
  ListAutomationActivityEventsResponseFromJSON,
  ListAutomationActivityEventsResponseToJSON,
  ListAutomationRulesItem,
  ListAutomationRulesItemFromJSON,
  ListAutomationRulesItemToJSON,
  ListAutomationRulesResponse,
  ListAutomationRulesResponseFromJSON,
  ListAutomationRulesResponseToJSON,
  ListAutomationRunsResponse,
  ListAutomationRunsResponseFromJSON,
  ListAutomationRunsResponseToJSON,
  ListAutomationSharingScheduleOptionsResponse,
  ListAutomationSharingScheduleOptionsResponseFromJSON,
  ListAutomationSharingScheduleOptionsResponseToJSON,
  ListAutomationSharingSchedulesResponse,
  ListAutomationSharingSchedulesResponseFromJSON,
  ListAutomationSharingSchedulesResponseToJSON,
  ListRepriceEventsResponse,
  ListRepriceEventsResponseFromJSON,
  ListRepriceEventsResponseToJSON,
  ListRepricingAssignmentsResponse,
  ListRepricingAssignmentsResponseFromJSON,
  ListRepricingAssignmentsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  UpdateAutomationGuardrailRequest,
  UpdateAutomationGuardrailRequestFromJSON,
  UpdateAutomationGuardrailRequestToJSON,
  UpdateAutomationSharingScheduleRequest,
  UpdateAutomationSharingScheduleRequestFromJSON,
  UpdateAutomationSharingScheduleRequestToJSON,
  UpdateRepricingAssignmentRequest,
  UpdateRepricingAssignmentRequestFromJSON,
  UpdateRepricingAssignmentRequestToJSON,
} from '../models/index.ts';

export interface CreateAutomationPauseOperationRequest {
  createAutomationPauseRequest?: CreateAutomationPauseRequest;
}

export interface CreateAutomationRuleImportOperationRequest {
  createAutomationRuleImportRequest: CreateAutomationRuleImportRequest;
  activate?: boolean;
}

export interface CreateAutomationRuleRunNowRequest {
  id: string;
}

export interface CreateAutomationRuleToggleRequest {
  id: string;
}

export interface CreateAutomationRuleValidateRecipeOperationRequest {
  createAutomationRuleValidateRecipeRequest: CreateAutomationRuleValidateRecipeRequest;
}

export interface CreateAutomationSharingScheduleOperationRequest {
  createAutomationSharingScheduleRequest?: CreateAutomationSharingScheduleRequest;
}

export interface CreateAutomationSharingScheduleRunRequest {
  id: string;
}

export interface CreateRepriceEventApproveRequest {
  id: string;
}

export interface CreateRepriceEventSkipRequest {
  id: string;
}

export interface CreateRepricingAssignmentOperationRequest {
  createRepricingAssignmentRequest?: CreateRepricingAssignmentRequest;
}

export interface DeleteAutomationRuleRequest {
  id: string;
}

export interface DeleteAutomationSharingScheduleRequest {
  id: string;
}

export interface DeleteRepricingAssignmentRequest {
  id: string;
}

export interface GetAutomationActivityRequest {
  range?: GetAutomationActivityRangeEnum;
}

export interface GetAutomationActivityOutcomeRequest {
  range?: GetAutomationActivityOutcomeRangeEnum;
}

export interface GetAutomationRuleRequest {
  id: string;
}

export interface GetAutomationRuleExportByIdRequest {
  id: string;
}

export interface GetAutomationSharingScheduleRequest {
  id: string;
}

export interface ListAutomationActivityEventsRequest {
  range?: ListAutomationActivityEventsRangeEnum;
  view?: ListAutomationActivityEventsViewEnum;
  action?: ListAutomationActivityEventsActionEnum;
  platform?: string;
  status?: ListAutomationActivityEventsStatusEnum;
  workflowId?: string;
  page?: number;
  limit?: number;
}

export interface ListAutomationRunsRequest {
  ruleId?: string;
  chainId?: string;
  limit?: number;
}

export interface ListRepriceEventsRequest {
  pending?: ListRepriceEventsPendingEnum;
  listingId?: string;
  limit?: number;
}

export interface UpdateAutomationGuardrailOperationRequest {
  updateAutomationGuardrailRequest?: UpdateAutomationGuardrailRequest;
}

export interface UpdateAutomationRuleRequest {
  id: string;
}

export interface UpdateAutomationSharingScheduleOperationRequest {
  id: string;
  updateAutomationSharingScheduleRequest?: UpdateAutomationSharingScheduleRequest;
}

export interface UpdateRepricingAssignmentOperationRequest {
  id: string;
  updateRepricingAssignmentRequest?: UpdateRepricingAssignmentRequest;
}

export class AutomationApi extends runtime.BaseAPI {

  /**
   * Runs still start and queue, but every step that shares, follows, relists, sends offers or changes prices skips with \"Paused\". `until` (ISO time) lifts the pause by itself; without it the pause holds until resumed.
   * Pause every automation of the store.
   */
  async createAutomationPauseRaw(requestParameters: CreateAutomationPauseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<AutomationResponse>> {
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
      path: `/v1/automation/pause`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAutomationPauseRequestToJSON(requestParameters.createAutomationPauseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => AutomationResponseFromJSON(jsonValue));
  }

  /**
   * Runs still start and queue, but every step that shares, follows, relists, sends offers or changes prices skips with \"Paused\". `until` (ISO time) lifts the pause by itself; without it the pause holds until resumed.
   * Pause every automation of the store.
   */
  async createAutomationPause(requestParameters: CreateAutomationPauseOperationRequest = {}, initOverrides?: RequestInit): Promise<AutomationResponse> {
    const response = await this.createAutomationPauseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Lifts the pause.
   * Resume the store\'s automations.
   */
  async createAutomationResumeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<AutomationResponse>> {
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
      path: `/v1/automation/resume`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => AutomationResponseFromJSON(jsonValue));
  }

  /**
   * Lifts the pause.
   * Resume the store\'s automations.
   */
  async createAutomationResume(initOverrides?: RequestInit): Promise<AutomationResponse> {
    const response = await this.createAutomationResumeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Create an automation rule.
   */
  async createAutomationRuleRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAutomationRulesItem>> {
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
      path: `/v1/automation/rules`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAutomationRulesItemFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Create an automation rule.
   */
  async createAutomationRule(initOverrides?: RequestInit): Promise<ListAutomationRulesItem> {
    const response = await this.createAutomationRuleRaw(initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Import one or more rules from recipe JSON (single or bundle).
   */
  async createAutomationRuleImportRaw(requestParameters: CreateAutomationRuleImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAutomationRuleImportResponse>> {
    if (requestParameters.createAutomationRuleImportRequest === null || requestParameters.createAutomationRuleImportRequest === undefined) {
      throw new runtime.RequiredError('createAutomationRuleImportRequest','Required parameter requestParameters.createAutomationRuleImportRequest was null or undefined when calling createAutomationRuleImport.');
    }

    const queryParameters: any = {};

    if (requestParameters.activate !== undefined) {
      queryParameters['activate'] = requestParameters.activate;
    }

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
      path: `/v1/automation/rules/import`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAutomationRuleImportRequestToJSON(requestParameters.createAutomationRuleImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAutomationRuleImportResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Import one or more rules from recipe JSON (single or bundle).
   */
  async createAutomationRuleImport(requestParameters: CreateAutomationRuleImportOperationRequest, initOverrides?: RequestInit): Promise<CreateAutomationRuleImportResponse> {
    const response = await this.createAutomationRuleImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Fire an automation rule immediately.
   */
  async createAutomationRuleRunNowRaw(requestParameters: CreateAutomationRuleRunNowRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAutomationRuleRunNowResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createAutomationRuleRunNow.');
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
      path: `/v1/automation/rules/{id}/run-now`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAutomationRuleRunNowResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Fire an automation rule immediately.
   */
  async createAutomationRuleRunNow(requestParameters: CreateAutomationRuleRunNowRequest, initOverrides?: RequestInit): Promise<CreateAutomationRuleRunNowResponse> {
    const response = await this.createAutomationRuleRunNowRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Flip an automation rule between active and inactive.
   */
  async createAutomationRuleToggleRaw(requestParameters: CreateAutomationRuleToggleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAutomationRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createAutomationRuleToggle.');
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
      path: `/v1/automation/rules/{id}/toggle`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAutomationRuleResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Flip an automation rule between active and inactive.
   */
  async createAutomationRuleToggle(requestParameters: CreateAutomationRuleToggleRequest, initOverrides?: RequestInit): Promise<GetAutomationRuleResponse> {
    const response = await this.createAutomationRuleToggleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Dry-run validate one or more recipes against the live catalog.
   */
  async createAutomationRuleValidateRecipeRaw(requestParameters: CreateAutomationRuleValidateRecipeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAutomationRuleValidateRecipeResponse>> {
    if (requestParameters.createAutomationRuleValidateRecipeRequest === null || requestParameters.createAutomationRuleValidateRecipeRequest === undefined) {
      throw new runtime.RequiredError('createAutomationRuleValidateRecipeRequest','Required parameter requestParameters.createAutomationRuleValidateRecipeRequest was null or undefined when calling createAutomationRuleValidateRecipe.');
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
      path: `/v1/automation/rules/validate-recipe`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAutomationRuleValidateRecipeRequestToJSON(requestParameters.createAutomationRuleValidateRecipeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAutomationRuleValidateRecipeResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Dry-run validate one or more recipes against the live catalog.
   */
  async createAutomationRuleValidateRecipe(requestParameters: CreateAutomationRuleValidateRecipeOperationRequest, initOverrides?: RequestInit): Promise<CreateAutomationRuleValidateRecipeResponse> {
    const response = await this.createAutomationRuleValidateRecipeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a sharing schedule for one marketplace: action (share | bump), source (closet | party with partyIds), order, pace, perRunCap, dailyCap, window { start, end }, days (0 = Sunday), roundsPerDay, timezone, filters, followBack, returnShare. Unsent settings default; it starts on unless enabled is false.
   */
  async createAutomationSharingScheduleRaw(requestParameters: CreateAutomationSharingScheduleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<AutomationSharingScheduleResponse>> {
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
      path: `/v1/automation/sharing-schedules`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAutomationSharingScheduleRequestToJSON(requestParameters.createAutomationSharingScheduleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => AutomationSharingScheduleResponseFromJSON(jsonValue));
  }

  /**
   * Create a sharing schedule for one marketplace: action (share | bump), source (closet | party with partyIds), order, pace, perRunCap, dailyCap, window { start, end }, days (0 = Sunday), roundsPerDay, timezone, filters, followBack, returnShare. Unsent settings default; it starts on unless enabled is false.
   */
  async createAutomationSharingSchedule(requestParameters: CreateAutomationSharingScheduleOperationRequest = {}, initOverrides?: RequestInit): Promise<AutomationSharingScheduleResponse> {
    const response = await this.createAutomationSharingScheduleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Share now: run one round of the schedule right away (the store\'s automation guardrails still apply).
   */
  async createAutomationSharingScheduleRunRaw(requestParameters: CreateAutomationSharingScheduleRunRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAutomationSharingScheduleRunResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createAutomationSharingScheduleRun.');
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
      path: `/v1/automation/sharing-schedules/{id}/run`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAutomationSharingScheduleRunResponseFromJSON(jsonValue));
  }

  /**
   * Share now: run one round of the schedule right away (the store\'s automation guardrails still apply).
   */
  async createAutomationSharingScheduleRun(requestParameters: CreateAutomationSharingScheduleRunRequest, initOverrides?: RequestInit): Promise<CreateAutomationSharingScheduleRunResponse> {
    const response = await this.createAutomationSharingScheduleRunRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply a pending reprice proposal: the recorded price goes to the recorded platform listing. Proposals older than three days expire instead.
   */
  async createRepriceEventApproveRaw(requestParameters: CreateRepriceEventApproveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRepriceEventSkipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRepriceEventApprove.');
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
      path: `/v1/reprice-events/{id}/approve`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRepriceEventSkipResponseFromJSON(jsonValue));
  }

  /**
   * Apply a pending reprice proposal: the recorded price goes to the recorded platform listing. Proposals older than three days expire instead.
   */
  async createRepriceEventApprove(requestParameters: CreateRepriceEventApproveRequest, initOverrides?: RequestInit): Promise<CreateRepriceEventSkipResponse> {
    const response = await this.createRepriceEventApproveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Skip a pending reprice proposal; the price stays as it is.
   */
  async createRepriceEventSkipRaw(requestParameters: CreateRepriceEventSkipRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRepriceEventSkipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRepriceEventSkip.');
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
      path: `/v1/reprice-events/{id}/skip`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRepriceEventSkipResponseFromJSON(jsonValue));
  }

  /**
   * Skip a pending reprice proposal; the price stays as it is.
   */
  async createRepriceEventSkip(requestParameters: CreateRepriceEventSkipRequest, initOverrides?: RequestInit): Promise<CreateRepriceEventSkipResponse> {
    const response = await this.createRepriceEventSkipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reprice a listing set, a saved listings view or a category with one strategy. The floor is never breached (breakEvenFloor raises it to cover cost); approvalMode \"ask\" records each change for approval instead of applying it.
   */
  async createRepricingAssignmentRaw(requestParameters: CreateRepricingAssignmentOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRepricingAssignmentResponse>> {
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
      path: `/v1/repricing/assignments`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateRepricingAssignmentRequestToJSON(requestParameters.createRepricingAssignmentRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRepricingAssignmentResponseFromJSON(jsonValue));
  }

  /**
   * Reprice a listing set, a saved listings view or a category with one strategy. The floor is never breached (breakEvenFloor raises it to cover cost); approvalMode \"ask\" records each change for approval instead of applying it.
   */
  async createRepricingAssignment(requestParameters: CreateRepricingAssignmentOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateRepricingAssignmentResponse> {
    const response = await this.createRepricingAssignmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Delete an automation rule.
   */
  async deleteAutomationRuleRaw(requestParameters: DeleteAutomationRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteAutomationRule.');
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
      path: `/v1/automation/rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Delete an automation rule.
   */
  async deleteAutomationRule(requestParameters: DeleteAutomationRuleRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteAutomationRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a sharing schedule. Its workflow is archived; its runs stay readable.
   */
  async deleteAutomationSharingScheduleRaw(requestParameters: DeleteAutomationSharingScheduleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteAutomationSharingSchedule.');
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
      path: `/v1/automation/sharing-schedules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteStoryResponseFromJSON(jsonValue));
  }

  /**
   * Remove a sharing schedule. Its workflow is archived; its runs stay readable.
   */
  async deleteAutomationSharingSchedule(requestParameters: DeleteAutomationSharingScheduleRequest, initOverrides?: RequestInit): Promise<DeleteStoryResponse> {
    const response = await this.deleteAutomationSharingScheduleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop a repricing assignment. Its past decisions stay in /v1/reprice-events.
   */
  async deleteRepricingAssignmentRaw(requestParameters: DeleteRepricingAssignmentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteRepricingAssignment.');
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
      path: `/v1/repricing/assignments/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteStoryResponseFromJSON(jsonValue));
  }

  /**
   * Stop a repricing assignment. Its past decisions stay in /v1/reprice-events.
   */
  async deleteRepricingAssignment(requestParameters: DeleteRepricingAssignmentRequest, initOverrides?: RequestInit): Promise<DeleteStoryResponse> {
    const response = await this.deleteRepricingAssignmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `summary`: per marketplace, how many closet / community / party shares, relists, bumps, offers sent, follows and unfollows went out in the range (`counts`), with `failed` and `skipped`. `next`: the next scheduled fires of the workflows that take those actions. `caps`: today\'s counters against the daily limits (`used` / `cap`). `summary.partial` is true when the range held more steps than one read covers.
   * What your sharing and engagement bots did, what runs next, and today\'s cap usage.
   */
  async getAutomationActivityRaw(requestParameters: GetAutomationActivityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAutomationActivityResponse>> {
    const queryParameters: any = {};

    if (requestParameters.range !== undefined) {
      queryParameters['range'] = requestParameters.range;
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
      path: `/v1/automation/activity`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAutomationActivityResponseFromJSON(jsonValue));
  }

  /**
   * `summary`: per marketplace, how many closet / community / party shares, relists, bumps, offers sent, follows and unfollows went out in the range (`counts`), with `failed` and `skipped`. `next`: the next scheduled fires of the workflows that take those actions. `caps`: today\'s counters against the daily limits (`used` / `cap`). `summary.partial` is true when the range held more steps than one read covers.
   * What your sharing and engagement bots did, what runs next, and today\'s cap usage.
   */
  async getAutomationActivity(requestParameters: GetAutomationActivityRequest = {}, initOverrides?: RequestInit): Promise<GetAutomationActivityResponse> {
    const response = await this.getAutomationActivityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `treated`: listings shared, relisted or bumped in the range, with likes, offers and sales `per` action in the 72 hours after it (`byKind` splits share / relist / bump). `untreated`: listings live somewhere with none of those in the range, `per` listing per 72 hours. `lift` = treated ÷ untreated (null when there is nothing to compare).
   * What sharing and relisting earned: likes, offers and sales in the 72 hours after.
   */
  async getAutomationActivityOutcomeRaw(requestParameters: GetAutomationActivityOutcomeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAutomationActivityOutcomeResponse>> {
    const queryParameters: any = {};

    if (requestParameters.range !== undefined) {
      queryParameters['range'] = requestParameters.range;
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
      path: `/v1/automation/activity/outcomes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAutomationActivityOutcomeResponseFromJSON(jsonValue));
  }

  /**
   * `treated`: listings shared, relisted or bumped in the range, with likes, offers and sales `per` action in the 72 hours after it (`byKind` splits share / relist / bump). `untreated`: listings live somewhere with none of those in the range, `per` listing per 72 hours. `lift` = treated ÷ untreated (null when there is nothing to compare).
   * What sharing and relisting earned: likes, offers and sales in the 72 hours after.
   */
  async getAutomationActivityOutcome(requestParameters: GetAutomationActivityOutcomeRequest = {}, initOverrides?: RequestInit): Promise<GetAutomationActivityOutcomeResponse> {
    const response = await this.getAutomationActivityOutcomeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Supported triggerType / actionType / conditionType values for automation rules.
   */
  async getAutomationCatalogRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAutomationCatalogResponse>> {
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
      path: `/v1/automation/catalog`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAutomationCatalogResponseFromJSON(jsonValue));
  }

  /**
   * Supported triggerType / actionType / conditionType values for automation rules.
   */
  async getAutomationCatalog(initOverrides?: RequestInit): Promise<GetAutomationCatalogResponse> {
    const response = await this.getAutomationCatalogRaw(initOverrides);
    return await response.value();
  }

  /**
   * `paused` / `pausedUntil` (and `pausedNow`, whether the pause is in force), `quietHours` ({ start, end, tz, days }), `platformCaps` (the seller\'s own daily limits; missing = recommended), `limits` (every daily limit in force with its recommended value), and price safety: `maxSingleDropBps`, `maxDropPer30dBps`, `protectedTags`, `minMarginBps` (basis points; null = off). `timezone` is the zone days and quiet hours are counted in.
   * Get the store\'s automation guardrails.
   */
  async getAutomationGuardrailRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<AutomationResponse>> {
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
      path: `/v1/automation/guardrails`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => AutomationResponseFromJSON(jsonValue));
  }

  /**
   * `paused` / `pausedUntil` (and `pausedNow`, whether the pause is in force), `quietHours` ({ start, end, tz, days }), `platformCaps` (the seller\'s own daily limits; missing = recommended), `limits` (every daily limit in force with its recommended value), and price safety: `maxSingleDropBps`, `maxDropPer30dBps`, `protectedTags`, `minMarginBps` (basis points; null = off). `timezone` is the zone days and quiet hours are counted in.
   * Get the store\'s automation guardrails.
   */
  async getAutomationGuardrail(initOverrides?: RequestInit): Promise<AutomationResponse> {
    const response = await this.getAutomationGuardrailRaw(initOverrides);
    return await response.value();
  }

  /**
   * One row per marketplace and action (`shares`, `follows`, `relists`, `offers`, `price_changes`) with `used` today, the `cap` in force and the `recommended` value. `day` is the local day in `timezone`; counters reset at local midnight.
   * Get today\'s automation usage against the daily limits.
   */
  async getAutomationGuardrailUsageRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAutomationGuardrailUsageResponse>> {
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
      path: `/v1/automation/guardrails/usage`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAutomationGuardrailUsageResponseFromJSON(jsonValue));
  }

  /**
   * One row per marketplace and action (`shares`, `follows`, `relists`, `offers`, `price_changes`) with `used` today, the `cap` in force and the `recommended` value. `day` is the local day in `timezone`; counters reset at local midnight.
   * Get today\'s automation usage against the daily limits.
   */
  async getAutomationGuardrailUsage(initOverrides?: RequestInit): Promise<GetAutomationGuardrailUsageResponse> {
    const response = await this.getAutomationGuardrailUsageRaw(initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Get a single automation rule.
   */
  async getAutomationRuleRaw(requestParameters: GetAutomationRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAutomationRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getAutomationRule.');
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
      path: `/v1/automation/rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAutomationRuleResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Get a single automation rule.
   */
  async getAutomationRule(requestParameters: GetAutomationRuleRequest, initOverrides?: RequestInit): Promise<GetAutomationRuleResponse> {
    const response = await this.getAutomationRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Export the user\'s full rule library as a portable recipe bundle.
   */
  async getAutomationRuleExportRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAutomationRuleExportResponse>> {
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
      path: `/v1/automation/rules/export`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAutomationRuleExportResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Export the user\'s full rule library as a portable recipe bundle.
   */
  async getAutomationRuleExport(initOverrides?: RequestInit): Promise<GetAutomationRuleExportResponse> {
    const response = await this.getAutomationRuleExportRaw(initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Export a single automation rule as a portable recipe.
   */
  async getAutomationRuleExportByIdRaw(requestParameters: GetAutomationRuleExportByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAutomationRuleExportByIdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getAutomationRuleExportById.');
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
      path: `/v1/automation/rules/{id}/export`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAutomationRuleExportByIdResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Export a single automation rule as a portable recipe.
   */
  async getAutomationRuleExportById(requestParameters: GetAutomationRuleExportByIdRequest, initOverrides?: RequestInit): Promise<GetAutomationRuleExportByIdResponse> {
    const response = await this.getAutomationRuleExportByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One sharing schedule.
   */
  async getAutomationSharingScheduleRaw(requestParameters: GetAutomationSharingScheduleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<AutomationSharingScheduleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getAutomationSharingSchedule.');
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
      path: `/v1/automation/sharing-schedules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => AutomationSharingScheduleResponseFromJSON(jsonValue));
  }

  /**
   * One sharing schedule.
   */
  async getAutomationSharingSchedule(requestParameters: GetAutomationSharingScheduleRequest, initOverrides?: RequestInit): Promise<AutomationSharingScheduleResponse> {
    const response = await this.getAutomationSharingScheduleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The repricing strategies with the settings each takes, the settings every strategy takes, how often an assignment can check, and the approval modes.
   */
  async getRepricingStrategyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetRepricingStrategyResponse>> {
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
      path: `/v1/repricing/strategies`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetRepricingStrategyResponseFromJSON(jsonValue));
  }

  /**
   * The repricing strategies with the settings each takes, the settings every strategy takes, how often an assignment can check, and the approval modes.
   */
  async getRepricingStrategy(initOverrides?: RequestInit): Promise<GetRepricingStrategyResponse> {
    const response = await this.getRepricingStrategyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Newest first. Each row: `at`, `platform`, `action`, `status` (done | failed | skipped), the `listingId` and `listingTitle` (or the follow `target`), `reason` + `reasonLabel` when skipped (excluded by filter, daily cap reached, likers got an offer recently…), `error` when failed, and the workflow and run.
   * The activity tracker: every share, relist, bump, offer and follow your automations made.
   */
  async listAutomationActivityEventsRaw(requestParameters: ListAutomationActivityEventsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAutomationActivityEventsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.range !== undefined) {
      queryParameters['range'] = requestParameters.range;
    }

    if (requestParameters.view !== undefined) {
      queryParameters['view'] = requestParameters.view;
    }

    if (requestParameters.action !== undefined) {
      queryParameters['action'] = requestParameters.action;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.workflowId !== undefined) {
      queryParameters['workflowId'] = requestParameters.workflowId;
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
      path: `/v1/automation/activity/events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAutomationActivityEventsResponseFromJSON(jsonValue));
  }

  /**
   * Newest first. Each row: `at`, `platform`, `action`, `status` (done | failed | skipped), the `listingId` and `listingTitle` (or the follow `target`), `reason` + `reasonLabel` when skipped (excluded by filter, daily cap reached, likers got an offer recently…), `error` when failed, and the workflow and run.
   * The activity tracker: every share, relist, bump, offer and follow your automations made.
   */
  async listAutomationActivityEvents(requestParameters: ListAutomationActivityEventsRequest = {}, initOverrides?: RequestInit): Promise<ListAutomationActivityEventsResponse> {
    const response = await this.listAutomationActivityEventsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * List automation rules.
   */
  async listAutomationRulesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAutomationRulesResponse>> {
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
      path: `/v1/automation/rules`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAutomationRulesResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * List automation rules.
   */
  async listAutomationRules(initOverrides?: RequestInit): Promise<ListAutomationRulesResponse> {
    const response = await this.listAutomationRulesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: use /v1/workflow-runs.
   * Per-fire history for automation rules and workflow chain runs.
   */
  async listAutomationRunsRaw(requestParameters: ListAutomationRunsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAutomationRunsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.ruleId !== undefined) {
      queryParameters['ruleId'] = requestParameters.ruleId;
    }

    if (requestParameters.chainId !== undefined) {
      queryParameters['chainId'] = requestParameters.chainId;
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
      path: `/v1/automation/runs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAutomationRunsResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: use /v1/workflow-runs.
   * Per-fire history for automation rules and workflow chain runs.
   */
  async listAutomationRuns(requestParameters: ListAutomationRunsRequest = {}, initOverrides?: RequestInit): Promise<ListAutomationRunsResponse> {
    const response = await this.listAutomationRunsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every marketplace a sharing schedule can run on, with what it supports: share and/or bump, parties, follow-back and return shares.
   */
  async listAutomationSharingScheduleOptionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAutomationSharingScheduleOptionsResponse>> {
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
      path: `/v1/automation/sharing-schedules/options`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAutomationSharingScheduleOptionsResponseFromJSON(jsonValue));
  }

  /**
   * Every marketplace a sharing schedule can run on, with what it supports: share and/or bump, parties, follow-back and return shares.
   */
  async listAutomationSharingScheduleOptions(initOverrides?: RequestInit): Promise<ListAutomationSharingScheduleOptionsResponse> {
    const response = await this.listAutomationSharingScheduleOptionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Sharing schedules: per marketplace, what is shared or bumped, in which order and pace, in which active window, how many rounds a day, with on/off, the last and the next run.
   */
  async listAutomationSharingSchedulesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAutomationSharingSchedulesResponse>> {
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
      path: `/v1/automation/sharing-schedules`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAutomationSharingSchedulesResponseFromJSON(jsonValue));
  }

  /**
   * Sharing schedules: per marketplace, what is shared or bumped, in which order and pace, in which active window, how many rounds a day, with on/off, the last and the next run.
   */
  async listAutomationSharingSchedules(initOverrides?: RequestInit): Promise<ListAutomationSharingSchedulesResponse> {
    const response = await this.listAutomationSharingSchedulesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Reprice decisions, newest first: applied, held at a floor, or pending approval (pending=true for only those waiting).
   */
  async listRepriceEventsRaw(requestParameters: ListRepriceEventsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListRepriceEventsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.pending !== undefined) {
      queryParameters['pending'] = requestParameters.pending;
    }

    if (requestParameters.listingId !== undefined) {
      queryParameters['listingId'] = requestParameters.listingId;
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
      path: `/v1/reprice-events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListRepriceEventsResponseFromJSON(jsonValue));
  }

  /**
   * Reprice decisions, newest first: applied, held at a floor, or pending approval (pending=true for only those waiting).
   */
  async listRepriceEvents(requestParameters: ListRepriceEventsRequest = {}, initOverrides?: RequestInit): Promise<ListRepriceEventsResponse> {
    const response = await this.listRepriceEventsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Repricing assignments: which listings are repriced with which strategy, floor and approval mode, with the last price moved, the next check and how many changes wait for approval.
   */
  async listRepricingAssignmentsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListRepricingAssignmentsResponse>> {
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
      path: `/v1/repricing/assignments`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListRepricingAssignmentsResponseFromJSON(jsonValue));
  }

  /**
   * Repricing assignments: which listings are repriced with which strategy, floor and approval mode, with the last price moved, the next check and how many changes wait for approval.
   */
  async listRepricingAssignments(initOverrides?: RequestInit): Promise<ListRepricingAssignmentsResponse> {
    const response = await this.listRepricingAssignmentsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Only the fields sent change. `platformCaps` replaces the seller\'s own daily limits (`{ poshmark: { shares: 6000 } }`; a missing action uses the recommended limit, max 100000). `quietHours` is `{ start: \"HH:MM\", end: \"HH:MM\", tz?, days? }` (days 0 = Sunday) or null. Price safety is in basis points (2500 = 25%), null = off. Returns the guardrails.
   * Update the store\'s automation guardrails.
   */
  async updateAutomationGuardrailRaw(requestParameters: UpdateAutomationGuardrailOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<AutomationResponse>> {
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
      path: `/v1/automation/guardrails`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateAutomationGuardrailRequestToJSON(requestParameters.updateAutomationGuardrailRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => AutomationResponseFromJSON(jsonValue));
  }

  /**
   * Only the fields sent change. `platformCaps` replaces the seller\'s own daily limits (`{ poshmark: { shares: 6000 } }`; a missing action uses the recommended limit, max 100000). `quietHours` is `{ start: \"HH:MM\", end: \"HH:MM\", tz?, days? }` (days 0 = Sunday) or null. Price safety is in basis points (2500 = 25%), null = off. Returns the guardrails.
   * Update the store\'s automation guardrails.
   */
  async updateAutomationGuardrail(requestParameters: UpdateAutomationGuardrailOperationRequest = {}, initOverrides?: RequestInit): Promise<AutomationResponse> {
    const response = await this.updateAutomationGuardrailRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Update an automation rule (full replace).
   */
  async updateAutomationRuleRaw(requestParameters: UpdateAutomationRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAutomationRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateAutomationRule.');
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
      path: `/v1/automation/rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAutomationRuleResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated: automation rules are workflows now. Use /v1/workflows.
   * Update an automation rule (full replace).
   */
  async updateAutomationRule(requestParameters: UpdateAutomationRuleRequest, initOverrides?: RequestInit): Promise<GetAutomationRuleResponse> {
    const response = await this.updateAutomationRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a sharing schedule (any setting; the marketplace is fixed), or pause / resume it with enabled.
   */
  async updateAutomationSharingScheduleRaw(requestParameters: UpdateAutomationSharingScheduleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<AutomationSharingScheduleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateAutomationSharingSchedule.');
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
      path: `/v1/automation/sharing-schedules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateAutomationSharingScheduleRequestToJSON(requestParameters.updateAutomationSharingScheduleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => AutomationSharingScheduleResponseFromJSON(jsonValue));
  }

  /**
   * Change a sharing schedule (any setting; the marketplace is fixed), or pause / resume it with enabled.
   */
  async updateAutomationSharingSchedule(requestParameters: UpdateAutomationSharingScheduleOperationRequest, initOverrides?: RequestInit): Promise<AutomationSharingScheduleResponse> {
    const response = await this.updateAutomationSharingScheduleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a repricing assignment (any field; a new strategy starts from the params sent with it), or pause / resume it with enabled.
   */
  async updateRepricingAssignmentRaw(requestParameters: UpdateRepricingAssignmentOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRepricingAssignmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateRepricingAssignment.');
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
      path: `/v1/repricing/assignments/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateRepricingAssignmentRequestToJSON(requestParameters.updateRepricingAssignmentRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRepricingAssignmentResponseFromJSON(jsonValue));
  }

  /**
   * Change a repricing assignment (any field; a new strategy starts from the params sent with it), or pause / resume it with enabled.
   */
  async updateRepricingAssignment(requestParameters: UpdateRepricingAssignmentOperationRequest, initOverrides?: RequestInit): Promise<CreateRepricingAssignmentResponse> {
    const response = await this.updateRepricingAssignmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetAutomationActivityRangeEnum {
  _24h = '24h',
  _7d = '7d',
  _30d = '30d'
}
export enum GetAutomationActivityOutcomeRangeEnum {
  _24h = '24h',
  _7d = '7d',
  _30d = '30d'
}
export enum ListAutomationActivityEventsRangeEnum {
  _24h = '24h',
  _7d = '7d',
  _30d = '30d'
}
export enum ListAutomationActivityEventsViewEnum {
  Shares = 'shares',
  Relists = 'relists',
  Offers = 'offers',
  Follows = 'follows'
}
export enum ListAutomationActivityEventsActionEnum {
  SelfShare = 'self_share',
  CommunityShare = 'community_share',
  PartyShare = 'party_share',
  Relist = 'relist',
  Bump = 'bump',
  OfferSent = 'offer_sent',
  Follow = 'follow',
  Unfollow = 'unfollow'
}
export enum ListAutomationActivityEventsStatusEnum {
  Done = 'done',
  Failed = 'failed',
  Skipped = 'skipped'
}
export enum ListRepriceEventsPendingEnum {
  True = 'true',
  False = 'false'
}
