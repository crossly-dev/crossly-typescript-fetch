import * as runtime from '../runtime.ts';
import {
  CreateActionLogExportRequest,
  CreateActionLogExportRequestFromJSON,
  CreateActionLogExportRequestToJSON,
  CreateActionLogSearchTranslateRequest,
  CreateActionLogSearchTranslateRequestFromJSON,
  CreateActionLogSearchTranslateRequestToJSON,
  CreateActionLogSearchTranslateResponse,
  CreateActionLogSearchTranslateResponseFromJSON,
  CreateActionLogSearchTranslateResponseToJSON,
  CreateDetectedEventEventConfirmRequest,
  CreateDetectedEventEventConfirmRequestFromJSON,
  CreateDetectedEventEventConfirmRequestToJSON,
  CreateDetectedEventEventDismissRequest,
  CreateDetectedEventEventDismissRequestFromJSON,
  CreateDetectedEventEventDismissRequestToJSON,
  CreateDetectedEventEventRejectRequest,
  CreateDetectedEventEventRejectRequestFromJSON,
  CreateDetectedEventEventRejectRequestToJSON,
  CreateDetectedEventRuleCopyRequest,
  CreateDetectedEventRuleCopyRequestFromJSON,
  CreateDetectedEventRuleCopyRequestToJSON,
  CreateDetectedEventRuleCopyResponse,
  CreateDetectedEventRuleCopyResponseFromJSON,
  CreateDetectedEventRuleCopyResponseToJSON,
  CreateDetectedEventRulePlaceRequest,
  CreateDetectedEventRulePlaceRequestFromJSON,
  CreateDetectedEventRulePlaceRequestToJSON,
  CreateDetectedEventRulePlaceResponse,
  CreateDetectedEventRulePlaceResponseFromJSON,
  CreateDetectedEventRulePlaceResponseToJSON,
  CreateDetectedEventRuleReorderRequest,
  CreateDetectedEventRuleReorderRequestFromJSON,
  CreateDetectedEventRuleReorderRequestToJSON,
  CreateDetectedEventRuleReorderResponse,
  CreateDetectedEventRuleReorderResponseFromJSON,
  CreateDetectedEventRuleReorderResponseToJSON,
  CreateDetectedEventRuleRequest,
  CreateDetectedEventRuleRequestFromJSON,
  CreateDetectedEventRuleRequestToJSON,
  CreateDetectedEventRuleResetDefaultRequest,
  CreateDetectedEventRuleResetDefaultRequestFromJSON,
  CreateDetectedEventRuleResetDefaultRequestToJSON,
  CreateDetectedEventRuleResponse,
  CreateDetectedEventRuleResponseFromJSON,
  CreateDetectedEventRuleResponseToJSON,
  CreateDetectedEventSimulateImpactRequest,
  CreateDetectedEventSimulateImpactRequestFromJSON,
  CreateDetectedEventSimulateImpactRequestToJSON,
  CreateDetectedEventSimulateImpactResponse,
  CreateDetectedEventSimulateImpactResponseFromJSON,
  CreateDetectedEventSimulateImpactResponseToJSON,
  CreateDetectedEventSimulateRequest,
  CreateDetectedEventSimulateRequestFromJSON,
  CreateDetectedEventSimulateRequestToJSON,
  CreateDetectedEventSimulateResponse,
  CreateDetectedEventSimulateResponseFromJSON,
  CreateDetectedEventSimulateResponseToJSON,
  CreateDetectedEventStartingPointPreviewResponse,
  CreateDetectedEventStartingPointPreviewResponseFromJSON,
  CreateDetectedEventStartingPointPreviewResponseToJSON,
  CreateEmailEventConfirmRequest,
  CreateEmailEventConfirmRequestFromJSON,
  CreateEmailEventConfirmRequestToJSON,
  CreateEmailEventConfirmResponse,
  CreateEmailEventConfirmResponseFromJSON,
  CreateEmailEventConfirmResponseToJSON,
  CreateEventPolicyDecisionConfirmResponse,
  CreateEventPolicyDecisionConfirmResponseFromJSON,
  CreateEventPolicyDecisionConfirmResponseToJSON,
  DeleteStoryResponse,
  DeleteStoryResponseFromJSON,
  DeleteStoryResponseToJSON,
  DetectedEventEventResponse,
  DetectedEventEventResponseFromJSON,
  DetectedEventEventResponseToJSON,
  GetActionLogExportDownloadResponse,
  GetActionLogExportDownloadResponseFromJSON,
  GetActionLogExportDownloadResponseToJSON,
  GetActionLogExportResponse,
  GetActionLogExportResponseFromJSON,
  GetActionLogExportResponseToJSON,
  GetActionLogFacetResponse,
  GetActionLogFacetResponseFromJSON,
  GetActionLogFacetResponseToJSON,
  GetDetectedEventEventResponse,
  GetDetectedEventEventResponseFromJSON,
  GetDetectedEventEventResponseToJSON,
  GetDetectedEventOverviewResponse,
  GetDetectedEventOverviewResponseFromJSON,
  GetDetectedEventOverviewResponseToJSON,
  GetDetectedEventRuleResponse,
  GetDetectedEventRuleResponseFromJSON,
  GetDetectedEventRuleResponseToJSON,
  GetDetectedEventStartingPointResponse,
  GetDetectedEventStartingPointResponseFromJSON,
  GetDetectedEventStartingPointResponseToJSON,
  GetEmailEventPreviewResponse,
  GetEmailEventPreviewResponseFromJSON,
  GetEmailEventPreviewResponseToJSON,
  GetEmailEventResponse,
  GetEmailEventResponseFromJSON,
  GetEmailEventResponseToJSON,
  GetEventPolicyResponse,
  GetEventPolicyResponseFromJSON,
  GetEventPolicyResponseToJSON,
  IdStatusResponse,
  IdStatusResponseFromJSON,
  IdStatusResponseToJSON,
  ListActionLogCallsResponse,
  ListActionLogCallsResponseFromJSON,
  ListActionLogCallsResponseToJSON,
  ListActionLogHistogramResponse,
  ListActionLogHistogramResponseFromJSON,
  ListActionLogHistogramResponseToJSON,
  ListActionLogItem,
  ListActionLogItemFromJSON,
  ListActionLogItemToJSON,
  ListActionLogResponse,
  ListActionLogResponseFromJSON,
  ListActionLogResponseToJSON,
  ListDetectedEventEventsResponse,
  ListDetectedEventEventsResponseFromJSON,
  ListDetectedEventEventsResponseToJSON,
  ListDetectedEventRulesResponse,
  ListDetectedEventRulesResponseFromJSON,
  ListDetectedEventRulesResponseToJSON,
  ListDetectedEventSituationsResponse,
  ListDetectedEventSituationsResponseFromJSON,
  ListDetectedEventSituationsResponseToJSON,
  ListEmailEventsResponse,
  ListEmailEventsResponseFromJSON,
  ListEmailEventsResponseToJSON,
  ListEventPolicyDecisionsResponse,
  ListEventPolicyDecisionsResponseFromJSON,
  ListEventPolicyDecisionsResponseToJSON,
  UpdateDetectedEventStartingPointRequest,
  UpdateDetectedEventStartingPointRequestFromJSON,
  UpdateDetectedEventStartingPointRequestToJSON,
  UpdateEventPolicyRuleRequest,
  UpdateEventPolicyRuleRequestFromJSON,
  UpdateEventPolicyRuleRequestToJSON,
  UpdateEventPolicyRuleResponse,
  UpdateEventPolicyRuleResponseFromJSON,
  UpdateEventPolicyRuleResponseToJSON,
} from '../models/index.ts';

export interface CreateActionLogExportOperationRequest {
  createActionLogExportRequest: CreateActionLogExportRequest;
}

export interface CreateActionLogSearchTranslateOperationRequest {
  createActionLogSearchTranslateRequest: CreateActionLogSearchTranslateRequest;
}

export interface CreateDetectedEventEventConfirmOperationRequest {
  id: string;
  createDetectedEventEventConfirmRequest: CreateDetectedEventEventConfirmRequest;
}

export interface CreateDetectedEventEventDismissOperationRequest {
  id: string;
  createDetectedEventEventDismissRequest: CreateDetectedEventEventDismissRequest;
}

export interface CreateDetectedEventEventRejectOperationRequest {
  id: string;
  createDetectedEventEventRejectRequest: CreateDetectedEventEventRejectRequest;
}

export interface CreateDetectedEventEventUndoRequest {
  id: string;
}

export interface CreateDetectedEventRuleOperationRequest {
  createDetectedEventRuleRequest: CreateDetectedEventRuleRequest;
}

export interface CreateDetectedEventRuleCopyOperationRequest {
  ref: string;
  createDetectedEventRuleCopyRequest: CreateDetectedEventRuleCopyRequest;
}

export interface CreateDetectedEventRulePlaceOperationRequest {
  createDetectedEventRulePlaceRequest: CreateDetectedEventRulePlaceRequest;
}

export interface CreateDetectedEventRuleReorderOperationRequest {
  createDetectedEventRuleReorderRequest: CreateDetectedEventRuleReorderRequest;
}

export interface CreateDetectedEventRuleResetDefaultOperationRequest {
  createDetectedEventRuleResetDefaultRequest: CreateDetectedEventRuleResetDefaultRequest;
}

export interface CreateDetectedEventSimulateOperationRequest {
  createDetectedEventSimulateRequest: CreateDetectedEventSimulateRequest;
}

export interface CreateDetectedEventSimulateImpactOperationRequest {
  createDetectedEventSimulateImpactRequest: CreateDetectedEventSimulateImpactRequest;
}

export interface CreateDetectedEventStartingPointPreviewRequest {
  updateDetectedEventStartingPointRequest: UpdateDetectedEventStartingPointRequest;
}

export interface CreateEmailEventConfirmOperationRequest {
  id: string;
  createEmailEventConfirmRequest: CreateEmailEventConfirmRequest;
}

export interface CreateEmailEventDismissRequest {
  id: string;
}

export interface CreateEmailEventReprocessRequest {
  id: string;
}

export interface CreateEventPolicyDecisionConfirmRequest {
  id: string;
}

export interface DeleteDetectedEventRuleRequest {
  id: string;
}

export interface DeleteEventPolicyRuleRequest {
  id: string;
}

export interface GetActionLogRequest {
  id: string;
}

export interface GetActionLogExportRequest {
  exportId: string;
}

export interface GetActionLogExportDownloadRequest {
  exportId: string;
}

export interface GetDetectedEventEventRequest {
  id: string;
}

export interface GetDetectedEventRuleRequest {
  ref: string;
}

export interface GetEmailEventRequest {
  id: string;
}

export interface GetEmailEventPreviewRequest {
  id: string;
}

export interface GetEventPolicyRequest {
  platform?: string;
  appId?: string;
}

export interface ListActionLogRequest {
  platform?: string;
  action?: string;
  category?: string;
  area?: ListActionLogAreaEnum;
  status?: ListActionLogStatusEnum;
  source?: string;
  targetType?: string;
  targetId?: string;
  actorUserId?: string;
  q?: string;
  since?: Date;
  until?: Date;
  at?: Date;
  cursor?: string;
  limit?: number;
  offset?: number;
}

export interface ListActionLogCallsRequest {
  id: string;
}

export interface ListActionLogHistogramRequest {
  platform?: string;
  action?: string;
  category?: string;
  area?: ListActionLogHistogramAreaEnum;
  status?: ListActionLogHistogramStatusEnum;
  source?: string;
  targetType?: string;
  targetId?: string;
  actorUserId?: string;
  q?: string;
  since?: Date;
  until?: Date;
}

export interface ListDetectedEventEventsRequest {
  kinds?: string;
  platforms?: string;
  accounts?: string;
  statuses?: string;
  channels?: string;
  itemId?: string;
  listingId?: string;
  orderId?: string;
  ruleId?: string;
  ownership?: string;
  since?: Date;
  cursor?: string;
  limit?: number;
}

export interface ListEmailEventsRequest {
  status?: ListEmailEventsStatusEnum;
}

export interface ListEventPolicyDecisionsRequest {
  cursor?: string;
  limit?: number;
  event?: ListEventPolicyDecisionsEventEnum;
  ownership?: ListEventPolicyDecisionsOwnershipEnum;
  platform?: string;
  outcome?: ListEventPolicyDecisionsOutcomeEnum;
}

export interface UpdateDetectedEventRuleRequest {
  id: string;
  createDetectedEventRuleRequest: CreateDetectedEventRuleRequest;
}

export interface UpdateDetectedEventStartingPointOperationRequest {
  updateDetectedEventStartingPointRequest: UpdateDetectedEventStartingPointRequest;
}

export interface UpdateEventPolicyRuleOperationRequest {
  updateEventPolicyRuleRequest: UpdateEventPolicyRuleRequest;
}

export class ActivityApi extends runtime.BaseAPI {

  /**
   * Queue an export of the Activity Log: every event (csv, ndjson, pdf) or a summary report (pdf, ndjson). Poll GET /api/v1/action-log/exports/{exportId}, then download it. Exports never contain IP addresses.
   */
  async createActionLogExportRaw(requestParameters: CreateActionLogExportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetActionLogExportResponse>> {
    if (requestParameters.createActionLogExportRequest === null || requestParameters.createActionLogExportRequest === undefined) {
      throw new runtime.RequiredError('createActionLogExportRequest','Required parameter requestParameters.createActionLogExportRequest was null or undefined when calling createActionLogExport.');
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
      path: `/v1/action-log/exports`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateActionLogExportRequestToJSON(requestParameters.createActionLogExportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetActionLogExportResponseFromJSON(jsonValue));
  }

  /**
   * Queue an export of the Activity Log: every event (csv, ndjson, pdf) or a summary report (pdf, ndjson). Poll GET /api/v1/action-log/exports/{exportId}, then download it. Exports never contain IP addresses.
   */
  async createActionLogExport(requestParameters: CreateActionLogExportOperationRequest, initOverrides?: RequestInit): Promise<GetActionLogExportResponse> {
    const response = await this.createActionLogExportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn a question in words (\"failed delists on Mercari last week\") into an Activity Log search: pass the returned `q` to GET /api/v1/action-log (or the histogram and csv/ndjson exports). Nothing is run. A 404 with details.code `not_enabled` means natural-language search is off for this account.
   */
  async createActionLogSearchTranslateRaw(requestParameters: CreateActionLogSearchTranslateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateActionLogSearchTranslateResponse>> {
    if (requestParameters.createActionLogSearchTranslateRequest === null || requestParameters.createActionLogSearchTranslateRequest === undefined) {
      throw new runtime.RequiredError('createActionLogSearchTranslateRequest','Required parameter requestParameters.createActionLogSearchTranslateRequest was null or undefined when calling createActionLogSearchTranslate.');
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
      path: `/v1/action-log/search/translate`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateActionLogSearchTranslateRequestToJSON(requestParameters.createActionLogSearchTranslateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateActionLogSearchTranslateResponseFromJSON(jsonValue));
  }

  /**
   * Turn a question in words (\"failed delists on Mercari last week\") into an Activity Log search: pass the returned `q` to GET /api/v1/action-log (or the histogram and csv/ndjson exports). Nothing is run. A 404 with details.code `not_enabled` means natural-language search is off for this account.
   */
  async createActionLogSearchTranslate(requestParameters: CreateActionLogSearchTranslateOperationRequest, initOverrides?: RequestInit): Promise<CreateActionLogSearchTranslateResponse> {
    const response = await this.createActionLogSearchTranslateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Answer an open ask (canConfirm true): optionally which item it is (itemId, one of the match candidates) and which actions to run instead of the ask\'s preselected ones. Returns the event. 409 ask_not_open when the event is not waiting. A legacy review decision from before the rules update (History, legacy: true) confirms here too: it runs what its setting would have done, once (item and actions are ignored).
   */
  async createDetectedEventEventConfirmRaw(requestParameters: CreateDetectedEventEventConfirmOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DetectedEventEventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDetectedEventEventConfirm.');
    }

    if (requestParameters.createDetectedEventEventConfirmRequest === null || requestParameters.createDetectedEventEventConfirmRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventEventConfirmRequest','Required parameter requestParameters.createDetectedEventEventConfirmRequest was null or undefined when calling createDetectedEventEventConfirm.');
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
      path: `/v1/detected-events/events/{id}/confirm`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventEventConfirmRequestToJSON(requestParameters.createDetectedEventEventConfirmRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DetectedEventEventResponseFromJSON(jsonValue));
  }

  /**
   * Answer an open ask (canConfirm true): optionally which item it is (itemId, one of the match candidates) and which actions to run instead of the ask\'s preselected ones. Returns the event. 409 ask_not_open when the event is not waiting. A legacy review decision from before the rules update (History, legacy: true) confirms here too: it runs what its setting would have done, once (item and actions are ignored).
   */
  async createDetectedEventEventConfirm(requestParameters: CreateDetectedEventEventConfirmOperationRequest, initOverrides?: RequestInit): Promise<DetectedEventEventResponse> {
    const response = await this.createDetectedEventEventConfirmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Close an open ask without acting (status dismissed): nothing runs and nothing is recorded for the event. reason is kept with it. Returns the event. 409 ask_not_open when the event is not waiting.
   */
  async createDetectedEventEventDismissRaw(requestParameters: CreateDetectedEventEventDismissOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DetectedEventEventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDetectedEventEventDismiss.');
    }

    if (requestParameters.createDetectedEventEventDismissRequest === null || requestParameters.createDetectedEventEventDismissRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventEventDismissRequest','Required parameter requestParameters.createDetectedEventEventDismissRequest was null or undefined when calling createDetectedEventEventDismiss.');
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
      path: `/v1/detected-events/events/{id}/dismiss`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventEventDismissRequestToJSON(requestParameters.createDetectedEventEventDismissRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DetectedEventEventResponseFromJSON(jsonValue));
  }

  /**
   * Close an open ask without acting (status dismissed): nothing runs and nothing is recorded for the event. reason is kept with it. Returns the event. 409 ask_not_open when the event is not waiting.
   */
  async createDetectedEventEventDismiss(requestParameters: CreateDetectedEventEventDismissOperationRequest, initOverrides?: RequestInit): Promise<DetectedEventEventResponse> {
    const response = await this.createDetectedEventEventDismissRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * \"Not this item\": drop the suggested match of an open ask (itemId: just that candidate; omitted: every candidate). The ask stays open with the remaining candidates, or asks which item it is. Returns the event.
   */
  async createDetectedEventEventRejectRaw(requestParameters: CreateDetectedEventEventRejectOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DetectedEventEventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDetectedEventEventReject.');
    }

    if (requestParameters.createDetectedEventEventRejectRequest === null || requestParameters.createDetectedEventEventRejectRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventEventRejectRequest','Required parameter requestParameters.createDetectedEventEventRejectRequest was null or undefined when calling createDetectedEventEventReject.');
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
      path: `/v1/detected-events/events/{id}/reject`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventEventRejectRequestToJSON(requestParameters.createDetectedEventEventRejectRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DetectedEventEventResponseFromJSON(jsonValue));
  }

  /**
   * \"Not this item\": drop the suggested match of an open ask (itemId: just that candidate; omitted: every candidate). The ask stays open with the remaining candidates, or asks which item it is. Returns the event.
   */
  async createDetectedEventEventReject(requestParameters: CreateDetectedEventEventRejectOperationRequest, initOverrides?: RequestInit): Promise<DetectedEventEventResponse> {
    const response = await this.createDetectedEventEventRejectRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Undo what Crossly did for an event (canUndo true): every executed action\'s stored inverse runs, newest first (restore stock, relist, unlink…). Returns the event. 409 nothing_to_undo when nothing is reversible.
   */
  async createDetectedEventEventUndoRaw(requestParameters: CreateDetectedEventEventUndoRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DetectedEventEventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDetectedEventEventUndo.');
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
      path: `/v1/detected-events/events/{id}/undo`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DetectedEventEventResponseFromJSON(jsonValue));
  }

  /**
   * Undo what Crossly did for an event (canUndo true): every executed action\'s stored inverse runs, newest first (restore stock, relist, unlink…). Returns the event. 409 nothing_to_undo when nothing is reversible.
   */
  async createDetectedEventEventUndo(requestParameters: CreateDetectedEventEventUndoRequest, initOverrides?: RequestInit): Promise<DetectedEventEventResponse> {
    const response = await this.createDetectedEventEventUndoRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a detection rule: which detected events it applies to (filter + optional condition over any event axis) and what Crossly does then (and else). Without order it is placed most-specific-first, above the default set. Returns the stored rule with its id.
   */
  async createDetectedEventRuleRaw(requestParameters: CreateDetectedEventRuleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDetectedEventRuleResponse>> {
    if (requestParameters.createDetectedEventRuleRequest === null || requestParameters.createDetectedEventRuleRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventRuleRequest','Required parameter requestParameters.createDetectedEventRuleRequest was null or undefined when calling createDetectedEventRule.');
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
      path: `/v1/detected-events/rules`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventRuleRequestToJSON(requestParameters.createDetectedEventRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDetectedEventRuleResponseFromJSON(jsonValue));
  }

  /**
   * Create a detection rule: which detected events it applies to (filter + optional condition over any event axis) and what Crossly does then (and else). Without order it is placed most-specific-first, above the default set. Returns the stored rule with its id.
   */
  async createDetectedEventRule(requestParameters: CreateDetectedEventRuleOperationRequest, initOverrides?: RequestInit): Promise<CreateDetectedEventRuleResponse> {
    const response = await this.createDetectedEventRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Copy one rule (a stored id, or default.<key> for the store\'s effective rule of a situation) into other stores of yours, at the same relative position. A target store that already has its own rule for that situation keeps it unless overwrite is true. Returns what was copied (and whether it replaced a rule) and what was skipped, and why.
   */
  async createDetectedEventRuleCopyRaw(requestParameters: CreateDetectedEventRuleCopyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDetectedEventRuleCopyResponse>> {
    if (requestParameters.ref === null || requestParameters.ref === undefined) {
      throw new runtime.RequiredError('ref','Required parameter requestParameters.ref was null or undefined when calling createDetectedEventRuleCopy.');
    }

    if (requestParameters.createDetectedEventRuleCopyRequest === null || requestParameters.createDetectedEventRuleCopyRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventRuleCopyRequest','Required parameter requestParameters.createDetectedEventRuleCopyRequest was null or undefined when calling createDetectedEventRuleCopy.');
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
      path: `/v1/detected-events/rules/{ref}/copy`.replace(`{${"ref"}}`, encodeURIComponent(String(requestParameters.ref))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventRuleCopyRequestToJSON(requestParameters.createDetectedEventRuleCopyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDetectedEventRuleCopyResponseFromJSON(jsonValue));
  }

  /**
   * Copy one rule (a stored id, or default.<key> for the store\'s effective rule of a situation) into other stores of yours, at the same relative position. A target store that already has its own rule for that situation keeps it unless overwrite is true. Returns what was copied (and whether it replaced a rule) and what was skipped, and why.
   */
  async createDetectedEventRuleCopy(requestParameters: CreateDetectedEventRuleCopyOperationRequest, initOverrides?: RequestInit): Promise<CreateDetectedEventRuleCopyResponse> {
    const response = await this.createDetectedEventRuleCopyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save one rule and the whole evaluation order in one transaction: rule.id is an existing id (replace) or any new client id (create); ids is every rule id top-down, naming the rule by that id. Returns the stored rule and the list.
   */
  async createDetectedEventRulePlaceRaw(requestParameters: CreateDetectedEventRulePlaceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDetectedEventRulePlaceResponse>> {
    if (requestParameters.createDetectedEventRulePlaceRequest === null || requestParameters.createDetectedEventRulePlaceRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventRulePlaceRequest','Required parameter requestParameters.createDetectedEventRulePlaceRequest was null or undefined when calling createDetectedEventRulePlace.');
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
      path: `/v1/detected-events/rules/place`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventRulePlaceRequestToJSON(requestParameters.createDetectedEventRulePlaceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDetectedEventRulePlaceResponseFromJSON(jsonValue));
  }

  /**
   * Save one rule and the whole evaluation order in one transaction: rule.id is an existing id (replace) or any new client id (create); ids is every rule id top-down, naming the rule by that id. Returns the stored rule and the list.
   */
  async createDetectedEventRulePlace(requestParameters: CreateDetectedEventRulePlaceOperationRequest, initOverrides?: RequestInit): Promise<CreateDetectedEventRulePlaceResponse> {
    const response = await this.createDetectedEventRulePlaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the evaluation order: ids top-down, defaults included (ids from the rules list). Rules are re-numbered 10, 20, 30…; a default moved above one of your rules is stored as your edit. Returns the list.
   */
  async createDetectedEventRuleReorderRaw(requestParameters: CreateDetectedEventRuleReorderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDetectedEventRuleReorderResponse>> {
    if (requestParameters.createDetectedEventRuleReorderRequest === null || requestParameters.createDetectedEventRuleReorderRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventRuleReorderRequest','Required parameter requestParameters.createDetectedEventRuleReorderRequest was null or undefined when calling createDetectedEventRuleReorder.');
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
      path: `/v1/detected-events/rules/reorder`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventRuleReorderRequestToJSON(requestParameters.createDetectedEventRuleReorderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDetectedEventRuleReorderResponseFromJSON(jsonValue));
  }

  /**
   * Set the evaluation order: ids top-down, defaults included (ids from the rules list). Rules are re-numbered 10, 20, 30…; a default moved above one of your rules is stored as your edit. Returns the list.
   */
  async createDetectedEventRuleReorder(requestParameters: CreateDetectedEventRuleReorderOperationRequest, initOverrides?: RequestInit): Promise<CreateDetectedEventRuleReorderResponse> {
    const response = await this.createDetectedEventRuleReorderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Drop your edits of the shipped default rules (keys, or all when omitted). Returns the list.
   */
  async createDetectedEventRuleResetDefaultRaw(requestParameters: CreateDetectedEventRuleResetDefaultOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDetectedEventRuleReorderResponse>> {
    if (requestParameters.createDetectedEventRuleResetDefaultRequest === null || requestParameters.createDetectedEventRuleResetDefaultRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventRuleResetDefaultRequest','Required parameter requestParameters.createDetectedEventRuleResetDefaultRequest was null or undefined when calling createDetectedEventRuleResetDefault.');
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
      path: `/v1/detected-events/rules/reset-defaults`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventRuleResetDefaultRequestToJSON(requestParameters.createDetectedEventRuleResetDefaultRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDetectedEventRuleReorderResponseFromJSON(jsonValue));
  }

  /**
   * Drop your edits of the shipped default rules (keys, or all when omitted). Returns the list.
   */
  async createDetectedEventRuleResetDefault(requestParameters: CreateDetectedEventRuleResetDefaultOperationRequest, initOverrides?: RequestInit): Promise<CreateDetectedEventRuleReorderResponse> {
    const response = await this.createDetectedEventRuleResetDefaultRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Run one event through the rules without acting: the winning rule, rules it shadowed, the trace, the guards that held actions back and the plan per target with how it would run (direct / relay / ask / skip). event needs only kind; every axis left out takes its default. rules = an unsaved draft list.
   */
  async createDetectedEventSimulateRaw(requestParameters: CreateDetectedEventSimulateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDetectedEventSimulateResponse>> {
    if (requestParameters.createDetectedEventSimulateRequest === null || requestParameters.createDetectedEventSimulateRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventSimulateRequest','Required parameter requestParameters.createDetectedEventSimulateRequest was null or undefined when calling createDetectedEventSimulate.');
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
      path: `/v1/detected-events/simulate`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventSimulateRequestToJSON(requestParameters.createDetectedEventSimulateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDetectedEventSimulateResponseFromJSON(jsonValue));
  }

  /**
   * Run one event through the rules without acting: the winning rule, rules it shadowed, the trace, the guards that held actions back and the plan per target with how it would run (direct / relay / ask / skip). event needs only kind; every axis left out takes its default. rules = an unsaved draft list.
   */
  async createDetectedEventSimulate(requestParameters: CreateDetectedEventSimulateOperationRequest, initOverrides?: RequestInit): Promise<CreateDetectedEventSimulateResponse> {
    const response = await this.createDetectedEventSimulateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What a rule edit would change: your detected events of the last days (default 30, at most 500) re-resolved against the draft rules and against the stored ones. Per event: winning rule and actions before and after, and whether it changed. Nothing runs.
   */
  async createDetectedEventSimulateImpactRaw(requestParameters: CreateDetectedEventSimulateImpactOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDetectedEventSimulateImpactResponse>> {
    if (requestParameters.createDetectedEventSimulateImpactRequest === null || requestParameters.createDetectedEventSimulateImpactRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventSimulateImpactRequest','Required parameter requestParameters.createDetectedEventSimulateImpactRequest was null or undefined when calling createDetectedEventSimulateImpact.');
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
      path: `/v1/detected-events/simulate/impact`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventSimulateImpactRequestToJSON(requestParameters.createDetectedEventSimulateImpactRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDetectedEventSimulateImpactResponseFromJSON(jsonValue));
  }

  /**
   * What a rule edit would change: your detected events of the last days (default 30, at most 500) re-resolved against the draft rules and against the stored ones. Per event: winning rule and actions before and after, and whether it changed. Nothing runs.
   */
  async createDetectedEventSimulateImpact(requestParameters: CreateDetectedEventSimulateImpactOperationRequest, initOverrides?: RequestInit): Promise<CreateDetectedEventSimulateImpactResponse> {
    const response = await this.createDetectedEventSimulateImpactRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What applying a starting point would change, nothing saved: per situation its title, the outcome now and after, and whether it would overwrite a default you edited by hand (those are kept: a starting point only rewrites untouched defaults, never your own rules).
   */
  async createDetectedEventStartingPointPreviewRaw(requestParameters: CreateDetectedEventStartingPointPreviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDetectedEventStartingPointPreviewResponse>> {
    if (requestParameters.updateDetectedEventStartingPointRequest === null || requestParameters.updateDetectedEventStartingPointRequest === undefined) {
      throw new runtime.RequiredError('updateDetectedEventStartingPointRequest','Required parameter requestParameters.updateDetectedEventStartingPointRequest was null or undefined when calling createDetectedEventStartingPointPreview.');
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
      path: `/v1/detected-events/starting-point/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateDetectedEventStartingPointRequestToJSON(requestParameters.updateDetectedEventStartingPointRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDetectedEventStartingPointPreviewResponseFromJSON(jsonValue));
  }

  /**
   * What applying a starting point would change, nothing saved: per situation its title, the outcome now and after, and whether it would overwrite a default you edited by hand (those are kept: a starting point only rewrites untouched defaults, never your own rules).
   */
  async createDetectedEventStartingPointPreview(requestParameters: CreateDetectedEventStartingPointPreviewRequest, initOverrides?: RequestInit): Promise<CreateDetectedEventStartingPointPreviewResponse> {
    const response = await this.createDetectedEventStartingPointPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Confirm an email-detected event: re-run it as certain (a possible sale records the sale and delists the item elsewhere). When several listings could be meant, pass platformListingDbId to choose one.
   */
  async createEmailEventConfirmRaw(requestParameters: CreateEmailEventConfirmOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateEmailEventConfirmResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createEmailEventConfirm.');
    }

    if (requestParameters.createEmailEventConfirmRequest === null || requestParameters.createEmailEventConfirmRequest === undefined) {
      throw new runtime.RequiredError('createEmailEventConfirmRequest','Required parameter requestParameters.createEmailEventConfirmRequest was null or undefined when calling createEmailEventConfirm.');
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
      path: `/v1/email-events/{id}/confirm`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateEmailEventConfirmRequestToJSON(requestParameters.createEmailEventConfirmRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateEmailEventConfirmResponseFromJSON(jsonValue));
  }

  /**
   * Confirm an email-detected event: re-run it as certain (a possible sale records the sale and delists the item elsewhere). When several listings could be meant, pass platformListingDbId to choose one.
   */
  async createEmailEventConfirm(requestParameters: CreateEmailEventConfirmOperationRequest, initOverrides?: RequestInit): Promise<CreateEmailEventConfirmResponse> {
    const response = await this.createEmailEventConfirmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Dismiss an email-detected event (\"not a sale\"): closes the card without acting.
   */
  async createEmailEventDismissRaw(requestParameters: CreateEmailEventDismissRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<IdStatusResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createEmailEventDismiss.');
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
      path: `/v1/email-events/{id}/dismiss`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IdStatusResponseFromJSON(jsonValue));
  }

  /**
   * Dismiss an email-detected event (\"not a sale\"): closes the card without acting.
   */
  async createEmailEventDismiss(requestParameters: CreateEmailEventDismissRequest, initOverrides?: RequestInit): Promise<IdStatusResponse> {
    const response = await this.createEmailEventDismissRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Re-process a marketplace email with the current templates (one Crossly did not recognise, could not finish, or ignored). Refused (409) for an email that already changed something, or once its 30-day copy is gone.
   */
  async createEmailEventReprocessRaw(requestParameters: CreateEmailEventReprocessRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetEmailEventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createEmailEventReprocess.');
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
      path: `/v1/email-events/{id}/reprocess`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetEmailEventResponseFromJSON(jsonValue));
  }

  /**
   * Re-process a marketplace email with the current templates (one Crossly did not recognise, could not finish, or ignored). Refused (409) for an email that already changed something, or once its 30-day copy is gone.
   */
  async createEmailEventReprocess(requestParameters: CreateEmailEventReprocessRequest, initOverrides?: RequestInit): Promise<GetEmailEventResponse> {
    const response = await this.createEmailEventReprocessRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Confirm a review decision from a webhook, order poller or app relay (canConfirm true): the event runs again with the seller confirmed, so a review rule runs the strongest allowed non-review action for that cell, once. Returns the decision itself (detail.confirmedAction says what ran; no new decision is written). Prefer POST /api/v1/detected-events/events/{id}/confirm, which takes the same id. 409 when the decision was already confirmed or is not confirmable (email review decisions are confirmed on their review card).
   */
  async createEventPolicyDecisionConfirmRaw(requestParameters: CreateEventPolicyDecisionConfirmRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateEventPolicyDecisionConfirmResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createEventPolicyDecisionConfirm.');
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
      path: `/v1/event-policies/decisions/{id}/confirm`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateEventPolicyDecisionConfirmResponseFromJSON(jsonValue));
  }

  /**
   * Confirm a review decision from a webhook, order poller or app relay (canConfirm true): the event runs again with the seller confirmed, so a review rule runs the strongest allowed non-review action for that cell, once. Returns the decision itself (detail.confirmedAction says what ran; no new decision is written). Prefer POST /api/v1/detected-events/events/{id}/confirm, which takes the same id. 409 when the decision was already confirmed or is not confirmable (email review decisions are confirmed on their review card).
   */
  async createEventPolicyDecisionConfirm(requestParameters: CreateEventPolicyDecisionConfirmRequest, initOverrides?: RequestInit): Promise<CreateEventPolicyDecisionConfirmResponse> {
    const response = await this.createEventPolicyDecisionConfirmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a detection rule. Deleting your edit of a default (its id, or default:<key>) brings the shipped default back; deleting a translated event-policy rule deletes that policy rule too.
   */
  async deleteDetectedEventRuleRaw(requestParameters: DeleteDetectedEventRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteDetectedEventRule.');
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
      path: `/v1/detected-events/rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteStoryResponseFromJSON(jsonValue));
  }

  /**
   * Delete a detection rule. Deleting your edit of a default (its id, or default:<key>) brings the shipped default back; deleting a translated event-policy rule deletes that policy rule too.
   */
  async deleteDetectedEventRule(requestParameters: DeleteDetectedEventRuleRequest, initOverrides?: RequestInit): Promise<DeleteStoryResponse> {
    const response = await this.deleteDetectedEventRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a rule: its cell falls back to the next scope (platform → global → the built-in default).
   */
  async deleteEventPolicyRuleRaw(requestParameters: DeleteEventPolicyRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteEventPolicyRule.');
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
      path: `/v1/event-policies/rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteStoryResponseFromJSON(jsonValue));
  }

  /**
   * Delete a rule: its cell falls back to the next scope (platform → global → the built-in default).
   */
  async deleteEventPolicyRule(requestParameters: DeleteEventPolicyRuleRequest, initOverrides?: RequestInit): Promise<DeleteStoryResponse> {
    const response = await this.deleteEventPolicyRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One Activity Log event by id, with `view` including its steps and, for bulk jobs, its children.
   */
  async getActionLogRaw(requestParameters: GetActionLogRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListActionLogItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getActionLog.');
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
      path: `/v1/action-log/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListActionLogItemFromJSON(jsonValue));
  }

  /**
   * One Activity Log event by id, with `view` including its steps and, for bulk jobs, its children.
   */
  async getActionLog(requestParameters: GetActionLogRequest, initOverrides?: RequestInit): Promise<ListActionLogItem> {
    const response = await this.getActionLogRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The state of one Activity Log export.
   */
  async getActionLogExportRaw(requestParameters: GetActionLogExportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetActionLogExportResponse>> {
    if (requestParameters.exportId === null || requestParameters.exportId === undefined) {
      throw new runtime.RequiredError('exportId','Required parameter requestParameters.exportId was null or undefined when calling getActionLogExport.');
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
      path: `/v1/action-log/exports/{exportId}`.replace(`{${"exportId"}}`, encodeURIComponent(String(requestParameters.exportId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetActionLogExportResponseFromJSON(jsonValue));
  }

  /**
   * The state of one Activity Log export.
   */
  async getActionLogExport(requestParameters: GetActionLogExportRequest, initOverrides?: RequestInit): Promise<GetActionLogExportResponse> {
    const response = await this.getActionLogExportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Download a finished Activity Log export (for 24 hours after it completes).
   */
  async getActionLogExportDownloadRaw(requestParameters: GetActionLogExportDownloadRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetActionLogExportDownloadResponse>> {
    if (requestParameters.exportId === null || requestParameters.exportId === undefined) {
      throw new runtime.RequiredError('exportId','Required parameter requestParameters.exportId was null or undefined when calling getActionLogExportDownload.');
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
      path: `/v1/action-log/exports/{exportId}/download`.replace(`{${"exportId"}}`, encodeURIComponent(String(requestParameters.exportId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetActionLogExportDownloadResponseFromJSON(jsonValue));
  }

  /**
   * Download a finished Activity Log export (for 24 hours after it completes).
   */
  async getActionLogExportDownload(requestParameters: GetActionLogExportDownloadRequest, initOverrides?: RequestInit): Promise<GetActionLogExportDownloadResponse> {
    const response = await this.getActionLogExportDownloadRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Filter options of the caller\'s Activity Log (last 90 days): areas with their actions and counts, the team members who acted, platforms and outcomes.
   */
  async getActionLogFacetRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetActionLogFacetResponse>> {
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
      path: `/v1/action-log/facets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetActionLogFacetResponseFromJSON(jsonValue));
  }

  /**
   * Filter options of the caller\'s Activity Log (last 90 days): areas with their actions and counts, the team members who acted, platforms and outcomes.
   */
  async getActionLogFacet(initOverrides?: RequestInit): Promise<GetActionLogFacetResponse> {
    const response = await this.getActionLogFacetRaw(initOverrides);
    return await response.value();
  }

  /**
   * One detected event with every report of it (first + corroborations, with correlation and contradiction), the guards that held actions back, the plan and each executed action\'s outcome and reversibility.
   */
  async getDetectedEventEventRaw(requestParameters: GetDetectedEventEventRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDetectedEventEventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getDetectedEventEvent.');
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
      path: `/v1/detected-events/events/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDetectedEventEventResponseFromJSON(jsonValue));
  }

  /**
   * One detected event with every report of it (first + corroborations, with correlation and contradiction), the guards that held actions back, the plan and each executed action\'s outcome and reversibility.
   */
  async getDetectedEventEvent(requestParameters: GetDetectedEventEventRequest, initOverrides?: RequestInit): Promise<GetDetectedEventEventResponse> {
    const response = await this.getDetectedEventEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What Crossly does today in each situation for the store, computed from the store\'s real rules the way the engine decides: per situation its topic, title, the outcome in words, the rule ref that decides it, whether it differs from the recommended default, and narrower rules (one marketplace, account or app) that decide it differently there. Also the headline situations per topic, the starting point (hands_on / balanced / hands_off / custom), how many rules are your own and how many events wait for you. The store is X-Storefront-Id (omitted: the default store).
   */
  async getDetectedEventOverviewRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDetectedEventOverviewResponse>> {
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
      path: `/v1/detected-events/overview`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDetectedEventOverviewResponseFromJSON(jsonValue));
  }

  /**
   * What Crossly does today in each situation for the store, computed from the store\'s real rules the way the engine decides: per situation its topic, title, the outcome in words, the rule ref that decides it, whether it differs from the recommended default, and narrower rules (one marketplace, account or app) that decide it differently there. Also the headline situations per topic, the starting point (hands_on / balanced / hands_off / custom), how many rules are your own and how many events wait for you. The store is X-Storefront-Id (omitted: the default store).
   */
  async getDetectedEventOverview(initOverrides?: RequestInit): Promise<GetDetectedEventOverviewResponse> {
    const response = await this.getDetectedEventOverviewRaw(initOverrides);
    return await response.value();
  }

  /**
   * One detection rule by its ref: a stored rule\'s id, or default.<key> for a situation (the store\'s effective rule for it: your edit when there is one, else the shipped default). Returns the rule, the situation it decides (topic, title, why it is the default), the choice cards offered for that situation (each a complete rule body, the recommended one first) and which card the rule is (custom when none). A retired key (order.notify, account) opens the key it was split into. 404 when the ref names nothing.
   */
  async getDetectedEventRuleRaw(requestParameters: GetDetectedEventRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDetectedEventRuleResponse>> {
    if (requestParameters.ref === null || requestParameters.ref === undefined) {
      throw new runtime.RequiredError('ref','Required parameter requestParameters.ref was null or undefined when calling getDetectedEventRule.');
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
      path: `/v1/detected-events/rules/{ref}`.replace(`{${"ref"}}`, encodeURIComponent(String(requestParameters.ref))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDetectedEventRuleResponseFromJSON(jsonValue));
  }

  /**
   * One detection rule by its ref: a stored rule\'s id, or default.<key> for a situation (the store\'s effective rule for it: your edit when there is one, else the shipped default). Returns the rule, the situation it decides (topic, title, why it is the default), the choice cards offered for that situation (each a complete rule body, the recommended one first) and which card the rule is (custom when none). A retired key (order.notify, account) opens the key it was split into. 404 when the ref names nothing.
   */
  async getDetectedEventRule(requestParameters: GetDetectedEventRuleRequest, initOverrides?: RequestInit): Promise<GetDetectedEventRuleResponse> {
    const response = await this.getDetectedEventRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store\'s starting point: hands_on, balanced (recommended), hands_off, or custom once a default was edited by hand. Preview a change with POST starting-point/preview, apply it with PUT starting-point.
   */
  async getDetectedEventStartingPointRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDetectedEventStartingPointResponse>> {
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
      path: `/v1/detected-events/starting-point`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDetectedEventStartingPointResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s starting point: hands_on, balanced (recommended), hands_off, or custom once a default was edited by hand. Preview a change with POST starting-point/preview, apply it with PUT starting-point.
   */
  async getDetectedEventStartingPoint(initOverrides?: RequestInit): Promise<GetDetectedEventStartingPointResponse> {
    const response = await this.getDetectedEventStartingPointRaw(initOverrides);
    return await response.value();
  }

  /**
   * One marketplace email Crossly read: what it did with it (outcome), the fields the template extracted, and the mailbox it came from.
   */
  async getEmailEventRaw(requestParameters: GetEmailEventRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetEmailEventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getEmailEvent.');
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
      path: `/v1/email-events/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetEmailEventResponseFromJSON(jsonValue));
  }

  /**
   * One marketplace email Crossly read: what it did with it (outcome), the fields the template extracted, and the mailbox it came from.
   */
  async getEmailEvent(requestParameters: GetEmailEventRequest, initOverrides?: RequestInit): Promise<GetEmailEventResponse> {
    const response = await this.getEmailEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A marketplace email\'s sanitized preview: text only, buyer address lines hidden, links without their query. Crossly keeps each email 30 days; after that this is a 409.
   */
  async getEmailEventPreviewRaw(requestParameters: GetEmailEventPreviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetEmailEventPreviewResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getEmailEventPreview.');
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
      path: `/v1/email-events/{id}/preview`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetEmailEventPreviewResponseFromJSON(jsonValue));
  }

  /**
   * A marketplace email\'s sanitized preview: text only, buyer address lines hidden, links without their query. Crossly keeps each email 30 days; after that this is a 409.
   */
  async getEmailEventPreview(requestParameters: GetEmailEventPreviewRequest, initOverrides?: RequestInit): Promise<GetEmailEventPreviewResponse> {
    const response = await this.getEmailEventPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What Crossly does with each detected marketplace event (sale, listing ended, offer, cancellation, label, shipped, delivered, refund, return, payout, message), per who owns the item (crossly, imported, app_managed, other_tool, untracked). Each matrix cell lists the allowed actions and the effective one, with the scope it comes from (app > platform > global > default). Pass platform (or appId) to see the matrix as that platform\'s (or app\'s) items see it. Also returns the rules, platforms and connected apps.
   */
  async getEventPolicyRaw(requestParameters: GetEventPolicyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetEventPolicyResponse>> {
    const queryParameters: any = {};

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.appId !== undefined) {
      queryParameters['appId'] = requestParameters.appId;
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
      path: `/v1/event-policies`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetEventPolicyResponseFromJSON(jsonValue));
  }

  /**
   * What Crossly does with each detected marketplace event (sale, listing ended, offer, cancellation, label, shipped, delivered, refund, return, payout, message), per who owns the item (crossly, imported, app_managed, other_tool, untracked). Each matrix cell lists the allowed actions and the effective one, with the scope it comes from (app > platform > global > default). Pass platform (or appId) to see the matrix as that platform\'s (or app\'s) items see it. Also returns the rules, platforms and connected apps.
   */
  async getEventPolicy(requestParameters: GetEventPolicyRequest = {}, initOverrides?: RequestInit): Promise<GetEventPolicyResponse> {
    const response = await this.getEventPolicyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List Activity Log events, newest first. Each event carries `view` (title, sentence, fields, failure advice, who did it) and typed `detail`. Page with `cursor`; `pagination.total` counts matches.
   */
  async listActionLogRaw(requestParameters: ListActionLogRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListActionLogResponse>> {
    const queryParameters: any = {};

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.action !== undefined) {
      queryParameters['action'] = requestParameters.action;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.area !== undefined) {
      queryParameters['area'] = requestParameters.area;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.source !== undefined) {
      queryParameters['source'] = requestParameters.source;
    }

    if (requestParameters.targetType !== undefined) {
      queryParameters['targetType'] = requestParameters.targetType;
    }

    if (requestParameters.targetId !== undefined) {
      queryParameters['targetId'] = requestParameters.targetId;
    }

    if (requestParameters.actorUserId !== undefined) {
      queryParameters['actorUserId'] = requestParameters.actorUserId;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.since !== undefined) {
      queryParameters['since'] = (requestParameters.since as any).toISOString();
    }

    if (requestParameters.until !== undefined) {
      queryParameters['until'] = (requestParameters.until as any).toISOString();
    }

    if (requestParameters.at !== undefined) {
      queryParameters['at'] = (requestParameters.at as any).toISOString();
    }

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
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
      path: `/v1/action-log`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListActionLogResponseFromJSON(jsonValue));
  }

  /**
   * List Activity Log events, newest first. Each event carries `view` (title, sentence, fields, failure advice, who did it) and typed `detail`. Page with `cursor`; `pagination.total` counts matches.
   */
  async listActionLog(requestParameters: ListActionLogRequest = {}, initOverrides?: RequestInit): Promise<ListActionLogResponse> {
    const response = await this.listActionLogRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The outbound platform HTTP calls under an event (oldest first) — platform, operation, method, host, status, latency, error class/message, proxy + recipe id. Answers \"what was sent / what went wrong\". The URL path, request/response bodies and persisted-query hash are never returned.
   */
  async listActionLogCallsRaw(requestParameters: ListActionLogCallsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListActionLogCallsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listActionLogCalls.');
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
      path: `/v1/action-log/{id}/calls`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListActionLogCallsResponseFromJSON(jsonValue));
  }

  /**
   * The outbound platform HTTP calls under an event (oldest first) — platform, operation, method, host, status, latency, error class/message, proxy + recipe id. Answers \"what was sent / what went wrong\". The URL path, request/response bodies and persisted-query hash are never returned.
   */
  async listActionLogCalls(requestParameters: ListActionLogCallsRequest, initOverrides?: RequestInit): Promise<ListActionLogCallsResponse> {
    const response = await this.listActionLogCallsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Events per UTC day for the list filters (default: the last 30 days; at most 366).
   */
  async listActionLogHistogramRaw(requestParameters: ListActionLogHistogramRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListActionLogHistogramResponse>> {
    const queryParameters: any = {};

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.action !== undefined) {
      queryParameters['action'] = requestParameters.action;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.area !== undefined) {
      queryParameters['area'] = requestParameters.area;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.source !== undefined) {
      queryParameters['source'] = requestParameters.source;
    }

    if (requestParameters.targetType !== undefined) {
      queryParameters['targetType'] = requestParameters.targetType;
    }

    if (requestParameters.targetId !== undefined) {
      queryParameters['targetId'] = requestParameters.targetId;
    }

    if (requestParameters.actorUserId !== undefined) {
      queryParameters['actorUserId'] = requestParameters.actorUserId;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.since !== undefined) {
      queryParameters['since'] = (requestParameters.since as any).toISOString();
    }

    if (requestParameters.until !== undefined) {
      queryParameters['until'] = (requestParameters.until as any).toISOString();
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
      path: `/v1/action-log/histogram`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListActionLogHistogramResponseFromJSON(jsonValue));
  }

  /**
   * Events per UTC day for the list filters (default: the last 30 days; at most 366).
   */
  async listActionLogHistogram(requestParameters: ListActionLogHistogramRequest = {}, initOverrides?: RequestInit): Promise<ListActionLogHistogramResponse> {
    const response = await this.listActionLogHistogramRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every event Crossly detected (sales, order changes, listing changes, offers, messages, account notices), newest first: all its axes, the rule that decided it, its corroborating reports, the plan per target and how each action went, with canConfirm (an open ask) and canUndo. Cursor-paged; filter by kinds, platforms, statuses, accounts and channels (comma-separated), one item, listing, order or deciding rule, and since (ISO time). statuses=asked is what waits for you; dismissed is an ask closed without acting. Rows from before the rules update carry legacy: true and have no actions. Per store: X-Storefront-Id (omitted: the default store, which also keeps events recorded before stores existed).
   */
  async listDetectedEventEventsRaw(requestParameters: ListDetectedEventEventsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDetectedEventEventsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.kinds !== undefined) {
      queryParameters['kinds'] = requestParameters.kinds;
    }

    if (requestParameters.platforms !== undefined) {
      queryParameters['platforms'] = requestParameters.platforms;
    }

    if (requestParameters.accounts !== undefined) {
      queryParameters['accounts'] = requestParameters.accounts;
    }

    if (requestParameters.statuses !== undefined) {
      queryParameters['statuses'] = requestParameters.statuses;
    }

    if (requestParameters.channels !== undefined) {
      queryParameters['channels'] = requestParameters.channels;
    }

    if (requestParameters.itemId !== undefined) {
      queryParameters['itemId'] = requestParameters.itemId;
    }

    if (requestParameters.listingId !== undefined) {
      queryParameters['listingId'] = requestParameters.listingId;
    }

    if (requestParameters.orderId !== undefined) {
      queryParameters['orderId'] = requestParameters.orderId;
    }

    if (requestParameters.ruleId !== undefined) {
      queryParameters['ruleId'] = requestParameters.ruleId;
    }

    if (requestParameters.ownership !== undefined) {
      queryParameters['ownership'] = requestParameters.ownership;
    }

    if (requestParameters.since !== undefined) {
      queryParameters['since'] = (requestParameters.since as any).toISOString();
    }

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
      path: `/v1/detected-events/events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDetectedEventEventsResponseFromJSON(jsonValue));
  }

  /**
   * Every event Crossly detected (sales, order changes, listing changes, offers, messages, account notices), newest first: all its axes, the rule that decided it, its corroborating reports, the plan per target and how each action went, with canConfirm (an open ask) and canUndo. Cursor-paged; filter by kinds, platforms, statuses, accounts and channels (comma-separated), one item, listing, order or deciding rule, and since (ISO time). statuses=asked is what waits for you; dismissed is an ask closed without acting. Rows from before the rules update carry legacy: true and have no actions. Per store: X-Storefront-Id (omitted: the default store, which also keeps events recorded before stores existed).
   */
  async listDetectedEventEvents(requestParameters: ListDetectedEventEventsRequest = {}, initOverrides?: RequestInit): Promise<ListDetectedEventEventsResponse> {
    const response = await this.listDetectedEventEventsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The seller\'s detection rules, top-down in the order they are evaluated (first match wins unless a rule says continue): the seller\'s own rules, translations of their event-policy rules (source legacy), then the shipped default set (source default, ids default:<key>; a stored edit of a default replaces it). Each rule has a filter (event kinds, platforms, accounts, apps, tags, items), an optional condition over any event axis, the actions it runs (then / else) and its guard loosenings.
   */
  async listDetectedEventRulesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDetectedEventRulesResponse>> {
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
      path: `/v1/detected-events/rules`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDetectedEventRulesResponseFromJSON(jsonValue));
  }

  /**
   * The seller\'s detection rules, top-down in the order they are evaluated (first match wins unless a rule says continue): the seller\'s own rules, translations of their event-policy rules (source legacy), then the shipped default set (source default, ids default:<key>; a stored edit of a default replaces it). Each rule has a filter (event kinds, platforms, accounts, apps, tags, items), an optional condition over any event axis, the actions it runs (then / else) and its guard loosenings.
   */
  async listDetectedEventRules(initOverrides?: RequestInit): Promise<ListDetectedEventRulesResponse> {
    const response = await this.listDetectedEventRulesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every situation Crossly decides (a sale of an item in Crossly, a sale not in Crossly with no match, a return opened, a connection lost…), grouped by topic (sales, orders, listings, buyers, account): its title, whether it is a headline row of the Overview, why the default is what it is, its rule ref (default.<key>) and the choice cards offered for it. To pick a card, PUT its body to the rule default:<key>. The same catalog for every seller; GET overview says what each does today.
   */
  async listDetectedEventSituationsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDetectedEventSituationsResponse>> {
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
      path: `/v1/detected-events/situations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDetectedEventSituationsResponseFromJSON(jsonValue));
  }

  /**
   * Every situation Crossly decides (a sale of an item in Crossly, a sale not in Crossly with no match, a return opened, a connection lost…), grouped by topic (sales, orders, listings, buyers, account): its title, whether it is a headline row of the Overview, why the default is what it is, its rule ref (default.<key>) and the choice cards offered for it. To pick a card, PUT its body to the rule default:<key>. The same catalog for every seller; GET overview says what each does today.
   */
  async listDetectedEventSituations(initOverrides?: RequestInit): Promise<ListDetectedEventSituationsResponse> {
    const response = await this.listDetectedEventSituationsRaw(initOverrides);
    return await response.value();
  }

  /**
   * List email-detected events waiting for the seller (status=needs_review): a possible sale, ended listing, cancellation or other event an email reported that was not certain enough to act on automatically.
   */
  async listEmailEventsRaw(requestParameters: ListEmailEventsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListEmailEventsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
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
      path: `/v1/email-events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListEmailEventsResponseFromJSON(jsonValue));
  }

  /**
   * List email-detected events waiting for the seller (status=needs_review): a possible sale, ended listing, cancellation or other event an email reported that was not certain enough to act on automatically.
   */
  async listEmailEvents(requestParameters: ListEmailEventsRequest = {}, initOverrides?: RequestInit): Promise<ListEmailEventsResponse> {
    const response = await this.listEmailEventsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The decision log, newest first: for each detected event, what the rule or default asked for, what was done (after capability fallback and the email confidence ceiling), the rule that decided it, and the outcome (done / skipped / failed / review). Cursor-paged; filter by event, ownership, platform or outcome (outcome=review: still waiting for the seller). Kept 90 days.
   */
  async listEventPolicyDecisionsRaw(requestParameters: ListEventPolicyDecisionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListEventPolicyDecisionsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.event !== undefined) {
      queryParameters['event'] = requestParameters.event;
    }

    if (requestParameters.ownership !== undefined) {
      queryParameters['ownership'] = requestParameters.ownership;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.outcome !== undefined) {
      queryParameters['outcome'] = requestParameters.outcome;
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
      path: `/v1/event-policies/decisions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListEventPolicyDecisionsResponseFromJSON(jsonValue));
  }

  /**
   * The decision log, newest first: for each detected event, what the rule or default asked for, what was done (after capability fallback and the email confidence ceiling), the rule that decided it, and the outcome (done / skipped / failed / review). Cursor-paged; filter by event, ownership, platform or outcome (outcome=review: still waiting for the seller). Kept 90 days.
   */
  async listEventPolicyDecisions(requestParameters: ListEventPolicyDecisionsRequest = {}, initOverrides?: RequestInit): Promise<ListEventPolicyDecisionsResponse> {
    const response = await this.listEventPolicyDecisionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace a detection rule. An id default:<key> stores your edit of that shipped default (delete it, or reset-defaults, to go back to the shipped one).
   */
  async updateDetectedEventRuleRaw(requestParameters: UpdateDetectedEventRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDetectedEventRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateDetectedEventRule.');
    }

    if (requestParameters.createDetectedEventRuleRequest === null || requestParameters.createDetectedEventRuleRequest === undefined) {
      throw new runtime.RequiredError('createDetectedEventRuleRequest','Required parameter requestParameters.createDetectedEventRuleRequest was null or undefined when calling updateDetectedEventRule.');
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
      path: `/v1/detected-events/rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDetectedEventRuleRequestToJSON(requestParameters.createDetectedEventRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDetectedEventRuleResponseFromJSON(jsonValue));
  }

  /**
   * Replace a detection rule. An id default:<key> stores your edit of that shipped default (delete it, or reset-defaults, to go back to the shipped one).
   */
  async updateDetectedEventRule(requestParameters: UpdateDetectedEventRuleRequest, initOverrides?: RequestInit): Promise<CreateDetectedEventRuleResponse> {
    const response = await this.updateDetectedEventRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply a starting point to the store: rewrites the store\'s untouched default rules as ordinary rules (balanced removes them, so the shipped defaults apply). Defaults you edited and your own rules stay as they are; starting points do not stack. Logged to Activity. Returns the starting point now in effect.
   */
  async updateDetectedEventStartingPointRaw(requestParameters: UpdateDetectedEventStartingPointOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDetectedEventStartingPointResponse>> {
    if (requestParameters.updateDetectedEventStartingPointRequest === null || requestParameters.updateDetectedEventStartingPointRequest === undefined) {
      throw new runtime.RequiredError('updateDetectedEventStartingPointRequest','Required parameter requestParameters.updateDetectedEventStartingPointRequest was null or undefined when calling updateDetectedEventStartingPoint.');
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
      path: `/v1/detected-events/starting-point`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateDetectedEventStartingPointRequestToJSON(requestParameters.updateDetectedEventStartingPointRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDetectedEventStartingPointResponseFromJSON(jsonValue));
  }

  /**
   * Apply a starting point to the store: rewrites the store\'s untouched default rules as ordinary rules (balanced removes them, so the shipped defaults apply). Defaults you edited and your own rules stay as they are; starting points do not stack. Logged to Activity. Returns the starting point now in effect.
   */
  async updateDetectedEventStartingPoint(requestParameters: UpdateDetectedEventStartingPointOperationRequest, initOverrides?: RequestInit): Promise<GetDetectedEventStartingPointResponse> {
    const response = await this.updateDetectedEventStartingPointRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set what Crossly does with one kind of detected event for one kind of item: scope global (scopeValue null), platform (scopeValue = platform id) or app (scopeValue = OAuth app id, app_managed items only). Replaces the rule for the same cell and scope. The action must be one the matrix allows for that cell; import actions exist only for untracked items.
   */
  async updateEventPolicyRuleRaw(requestParameters: UpdateEventPolicyRuleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateEventPolicyRuleResponse>> {
    if (requestParameters.updateEventPolicyRuleRequest === null || requestParameters.updateEventPolicyRuleRequest === undefined) {
      throw new runtime.RequiredError('updateEventPolicyRuleRequest','Required parameter requestParameters.updateEventPolicyRuleRequest was null or undefined when calling updateEventPolicyRule.');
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
      path: `/v1/event-policies/rules`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateEventPolicyRuleRequestToJSON(requestParameters.updateEventPolicyRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateEventPolicyRuleResponseFromJSON(jsonValue));
  }

  /**
   * Set what Crossly does with one kind of detected event for one kind of item: scope global (scopeValue null), platform (scopeValue = platform id) or app (scopeValue = OAuth app id, app_managed items only). Replaces the rule for the same cell and scope. The action must be one the matrix allows for that cell; import actions exist only for untracked items.
   */
  async updateEventPolicyRule(requestParameters: UpdateEventPolicyRuleOperationRequest, initOverrides?: RequestInit): Promise<UpdateEventPolicyRuleResponse> {
    const response = await this.updateEventPolicyRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListActionLogAreaEnum {
  Listings = 'listings',
  Inventory = 'inventory',
  Orders = 'orders',
  Shipping = 'shipping',
  Messages = 'messages',
  Automations = 'automations',
  Connections = 'connections',
  Settings = 'settings',
  Billing = 'billing',
  Account = 'account',
  Emails = 'emails'
}
export enum ListActionLogStatusEnum {
  Pending = 'pending',
  Success = 'success',
  Failure = 'failure',
  Partial = 'partial',
  Skipped = 'skipped'
}
export enum ListActionLogHistogramAreaEnum {
  Listings = 'listings',
  Inventory = 'inventory',
  Orders = 'orders',
  Shipping = 'shipping',
  Messages = 'messages',
  Automations = 'automations',
  Connections = 'connections',
  Settings = 'settings',
  Billing = 'billing',
  Account = 'account',
  Emails = 'emails'
}
export enum ListActionLogHistogramStatusEnum {
  Pending = 'pending',
  Success = 'success',
  Failure = 'failure',
  Partial = 'partial',
  Skipped = 'skipped'
}
export enum ListEmailEventsStatusEnum {
  NeedsReview = 'needs_review'
}
export enum ListEventPolicyDecisionsEventEnum {
  Sale = 'sale',
  ListingEnded = 'listing_ended',
  Offer = 'offer',
  OrderCancelled = 'order_cancelled',
  LabelReady = 'label_ready',
  Shipped = 'shipped',
  Delivered = 'delivered',
  Refunded = 'refunded',
  ReturnOpened = 'return_opened',
  PayoutSent = 'payout_sent',
  Message = 'message'
}
export enum ListEventPolicyDecisionsOwnershipEnum {
  Crossly = 'crossly',
  Imported = 'imported',
  AppManaged = 'app_managed',
  OtherTool = 'other_tool',
  Untracked = 'untracked'
}
export enum ListEventPolicyDecisionsOutcomeEnum {
  Done = 'done',
  Skipped = 'skipped',
  Failed = 'failed',
  Review = 'review'
}
