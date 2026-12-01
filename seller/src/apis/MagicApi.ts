import * as runtime from '../runtime.ts';
import {
  CreateMagicAutoDecisionUndoResponse,
  CreateMagicAutoDecisionUndoResponseFromJSON,
  CreateMagicAutoDecisionUndoResponseToJSON,
  CreateMagicAutoItemRequest,
  CreateMagicAutoItemRequestFromJSON,
  CreateMagicAutoItemRequestToJSON,
  CreateMagicAutoItemResponse,
  CreateMagicAutoItemResponseFromJSON,
  CreateMagicAutoItemResponseToJSON,
  CreateMagicAutoRunRequest,
  CreateMagicAutoRunRequestFromJSON,
  CreateMagicAutoRunRequestToJSON,
  CreateMagicAutoRunResponse,
  CreateMagicAutoRunResponseFromJSON,
  CreateMagicAutoRunResponseToJSON,
  CreateMagicAutoRunSwipeRequest,
  CreateMagicAutoRunSwipeRequestFromJSON,
  CreateMagicAutoRunSwipeRequestToJSON,
  CreateMagicAutoRunSwipeResponse,
  CreateMagicAutoRunSwipeResponseFromJSON,
  CreateMagicAutoRunSwipeResponseToJSON,
  CreateMagicScanRequest,
  CreateMagicScanRequestFromJSON,
  CreateMagicScanRequestToJSON,
  CreateMagicScanResponse,
  CreateMagicScanResponseFromJSON,
  CreateMagicScanResponseToJSON,
  CreateMagicScanSynthesizeRequest,
  CreateMagicScanSynthesizeRequestFromJSON,
  CreateMagicScanSynthesizeRequestToJSON,
  CreateMagicScanSynthesizeResponse,
  CreateMagicScanSynthesizeResponseFromJSON,
  CreateMagicScanSynthesizeResponseToJSON,
  GetMagicAutoSettingResponse,
  GetMagicAutoSettingResponseFromJSON,
  GetMagicAutoSettingResponseToJSON,
  GetMagicDraftResponse,
  GetMagicDraftResponseFromJSON,
  GetMagicDraftResponseToJSON,
  ListMagicAutoRunDecisionsResponse,
  ListMagicAutoRunDecisionsResponseFromJSON,
  ListMagicAutoRunDecisionsResponseToJSON,
  ListMagicRecentResponse,
  ListMagicRecentResponseFromJSON,
  ListMagicRecentResponseToJSON,
} from '../models/index.ts';

export interface CreateMagicAutoDecisionUndoRequest {
  decisionId: string;
}

export interface CreateMagicAutoItemOperationRequest {
  createMagicAutoItemRequest: CreateMagicAutoItemRequest;
}

export interface CreateMagicAutoRunOperationRequest {
  runId: string;
  createMagicAutoRunRequest?: CreateMagicAutoRunRequest;
}

export interface CreateMagicAutoRunSwipeOperationRequest {
  runId: string;
  createMagicAutoRunSwipeRequest?: CreateMagicAutoRunSwipeRequest;
}

export interface CreateMagicScanOperationRequest {
  createMagicScanRequest: CreateMagicScanRequest;
}

export interface CreateMagicScanSynthesizeOperationRequest {
  runId: string;
  createMagicScanSynthesizeRequest: CreateMagicScanSynthesizeRequest;
}

export interface GetMagicDraftRequest {
  draftId: string;
}

export interface ListMagicAutoRunDecisionsRequest {
  runId: string;
}

export interface UpdateMagicAutoSettingRequest {
  getMagicAutoSettingResponse: GetMagicAutoSettingResponse;
}

export class MagicApi extends runtime.BaseAPI {

  /**
   * Undo an automated Magic List decision, deleting its unpublished draft.
   */
  async createMagicAutoDecisionUndoRaw(requestParameters: CreateMagicAutoDecisionUndoRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMagicAutoDecisionUndoResponse>> {
    if (requestParameters.decisionId === null || requestParameters.decisionId === undefined) {
      throw new runtime.RequiredError('decisionId','Required parameter requestParameters.decisionId was null or undefined when calling createMagicAutoDecisionUndo.');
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
      path: `/v1/magic/auto/decisions/{decisionId}/undo`.replace(`{${"decisionId"}}`, encodeURIComponent(String(requestParameters.decisionId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMagicAutoDecisionUndoResponseFromJSON(jsonValue));
  }

  /**
   * Undo an automated Magic List decision, deleting its unpublished draft.
   */
  async createMagicAutoDecisionUndo(requestParameters: CreateMagicAutoDecisionUndoRequest, initOverrides?: RequestInit): Promise<CreateMagicAutoDecisionUndoResponse> {
    const response = await this.createMagicAutoDecisionUndoRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Scan one item and match it automatically (drafts only, never publishes).
   */
  async createMagicAutoItemRaw(requestParameters: CreateMagicAutoItemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMagicAutoItemResponse>> {
    if (requestParameters.createMagicAutoItemRequest === null || requestParameters.createMagicAutoItemRequest === undefined) {
      throw new runtime.RequiredError('createMagicAutoItemRequest','Required parameter requestParameters.createMagicAutoItemRequest was null or undefined when calling createMagicAutoItem.');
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
      path: `/v1/magic/auto/items`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMagicAutoItemRequestToJSON(requestParameters.createMagicAutoItemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMagicAutoItemResponseFromJSON(jsonValue));
  }

  /**
   * Scan one item and match it automatically (drafts only, never publishes).
   */
  async createMagicAutoItem(requestParameters: CreateMagicAutoItemOperationRequest, initOverrides?: RequestInit): Promise<CreateMagicAutoItemResponse> {
    const response = await this.createMagicAutoItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Score a Magic List run automatically; a confident match in auto mode becomes a draft.
   */
  async createMagicAutoRunRaw(requestParameters: CreateMagicAutoRunOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMagicAutoRunResponse>> {
    if (requestParameters.runId === null || requestParameters.runId === undefined) {
      throw new runtime.RequiredError('runId','Required parameter requestParameters.runId was null or undefined when calling createMagicAutoRun.');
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
      path: `/v1/magic/auto/runs/{runId}`.replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters.runId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMagicAutoRunRequestToJSON(requestParameters.createMagicAutoRunRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMagicAutoRunResponseFromJSON(jsonValue));
  }

  /**
   * Score a Magic List run automatically; a confident match in auto mode becomes a draft.
   */
  async createMagicAutoRun(requestParameters: CreateMagicAutoRunOperationRequest, initOverrides?: RequestInit): Promise<CreateMagicAutoRunResponse> {
    const response = await this.createMagicAutoRunRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Record a seller swipe session (kept and rejected match keys) for a Magic List run.
   */
  async createMagicAutoRunSwipeRaw(requestParameters: CreateMagicAutoRunSwipeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMagicAutoRunSwipeResponse>> {
    if (requestParameters.runId === null || requestParameters.runId === undefined) {
      throw new runtime.RequiredError('runId','Required parameter requestParameters.runId was null or undefined when calling createMagicAutoRunSwipe.');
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
      path: `/v1/magic/auto/runs/{runId}/swipes`.replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters.runId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMagicAutoRunSwipeRequestToJSON(requestParameters.createMagicAutoRunSwipeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMagicAutoRunSwipeResponseFromJSON(jsonValue));
  }

  /**
   * Record a seller swipe session (kept and rejected match keys) for a Magic List run.
   */
  async createMagicAutoRunSwipe(requestParameters: CreateMagicAutoRunSwipeOperationRequest, initOverrides?: RequestInit): Promise<CreateMagicAutoRunSwipeResponse> {
    const response = await this.createMagicAutoRunSwipeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Run a Magic List image scan. Optional matchMode (off | auto | review_all) sets this scan\'s automated matching; omitted = your remembered default.
   */
  async createMagicScanRaw(requestParameters: CreateMagicScanOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMagicScanResponse>> {
    if (requestParameters.createMagicScanRequest === null || requestParameters.createMagicScanRequest === undefined) {
      throw new runtime.RequiredError('createMagicScanRequest','Required parameter requestParameters.createMagicScanRequest was null or undefined when calling createMagicScan.');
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
      path: `/v1/magic/scan`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMagicScanRequestToJSON(requestParameters.createMagicScanRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMagicScanResponseFromJSON(jsonValue));
  }

  /**
   * Run a Magic List image scan. Optional matchMode (off | auto | review_all) sets this scan\'s automated matching; omitted = your remembered default.
   */
  async createMagicScan(requestParameters: CreateMagicScanOperationRequest, initOverrides?: RequestInit): Promise<CreateMagicScanResponse> {
    const response = await this.createMagicScanRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Synthesize a draft from confirmed matches.
   */
  async createMagicScanSynthesizeRaw(requestParameters: CreateMagicScanSynthesizeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMagicScanSynthesizeResponse>> {
    if (requestParameters.runId === null || requestParameters.runId === undefined) {
      throw new runtime.RequiredError('runId','Required parameter requestParameters.runId was null or undefined when calling createMagicScanSynthesize.');
    }

    if (requestParameters.createMagicScanSynthesizeRequest === null || requestParameters.createMagicScanSynthesizeRequest === undefined) {
      throw new runtime.RequiredError('createMagicScanSynthesizeRequest','Required parameter requestParameters.createMagicScanSynthesizeRequest was null or undefined when calling createMagicScanSynthesize.');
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
      path: `/v1/magic/scan/{runId}/synthesize`.replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters.runId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMagicScanSynthesizeRequestToJSON(requestParameters.createMagicScanSynthesizeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMagicScanSynthesizeResponseFromJSON(jsonValue));
  }

  /**
   * Synthesize a draft from confirmed matches.
   */
  async createMagicScanSynthesize(requestParameters: CreateMagicScanSynthesizeOperationRequest, initOverrides?: RequestInit): Promise<CreateMagicScanSynthesizeResponse> {
    const response = await this.createMagicScanSynthesizeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * mode: off (every match is swiped by hand), auto (confident matches become DRAFTS on their own, never published, always undoable) or review_all (Crossly pre-marks its picks; the seller confirms). Default review_all.
   * The seller’s Magic List automated-matching mode.
   */
  async getMagicAutoSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMagicAutoSettingResponse>> {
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
      path: `/v1/magic/auto/settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMagicAutoSettingResponseFromJSON(jsonValue));
  }

  /**
   * mode: off (every match is swiped by hand), auto (confident matches become DRAFTS on their own, never published, always undoable) or review_all (Crossly pre-marks its picks; the seller confirms). Default review_all.
   * The seller’s Magic List automated-matching mode.
   */
  async getMagicAutoSetting(initOverrides?: RequestInit): Promise<GetMagicAutoSettingResponse> {
    const response = await this.getMagicAutoSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Get a synthesized Magic List draft.
   */
  async getMagicDraftRaw(requestParameters: GetMagicDraftRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMagicDraftResponse>> {
    if (requestParameters.draftId === null || requestParameters.draftId === undefined) {
      throw new runtime.RequiredError('draftId','Required parameter requestParameters.draftId was null or undefined when calling getMagicDraft.');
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
      path: `/v1/magic/drafts/{draftId}`.replace(`{${"draftId"}}`, encodeURIComponent(String(requestParameters.draftId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMagicDraftResponseFromJSON(jsonValue));
  }

  /**
   * Get a synthesized Magic List draft.
   */
  async getMagicDraft(requestParameters: GetMagicDraftRequest, initOverrides?: RequestInit): Promise<GetMagicDraftResponse> {
    const response = await this.getMagicDraftRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every match decision round (automated and seller) for a Magic List run.
   */
  async listMagicAutoRunDecisionsRaw(requestParameters: ListMagicAutoRunDecisionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMagicAutoRunDecisionsResponse>> {
    if (requestParameters.runId === null || requestParameters.runId === undefined) {
      throw new runtime.RequiredError('runId','Required parameter requestParameters.runId was null or undefined when calling listMagicAutoRunDecisions.');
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
      path: `/v1/magic/auto/runs/{runId}/decisions`.replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters.runId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMagicAutoRunDecisionsResponseFromJSON(jsonValue));
  }

  /**
   * Every match decision round (automated and seller) for a Magic List run.
   */
  async listMagicAutoRunDecisions(requestParameters: ListMagicAutoRunDecisionsRequest, initOverrides?: RequestInit): Promise<ListMagicAutoRunDecisionsResponse> {
    const response = await this.listMagicAutoRunDecisionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Recent Magic List scans for this seller.
   */
  async listMagicRecentRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMagicRecentResponse>> {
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
      path: `/v1/magic/recent`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMagicRecentResponseFromJSON(jsonValue));
  }

  /**
   * Recent Magic List scans for this seller.
   */
  async listMagicRecent(initOverrides?: RequestInit): Promise<ListMagicRecentResponse> {
    const response = await this.listMagicRecentRaw(initOverrides);
    return await response.value();
  }

  /**
   * Set the Magic List automated-matching mode (off | auto | review_all).
   */
  async updateMagicAutoSettingRaw(requestParameters: UpdateMagicAutoSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMagicAutoSettingResponse>> {
    if (requestParameters.getMagicAutoSettingResponse === null || requestParameters.getMagicAutoSettingResponse === undefined) {
      throw new runtime.RequiredError('getMagicAutoSettingResponse','Required parameter requestParameters.getMagicAutoSettingResponse was null or undefined when calling updateMagicAutoSetting.');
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
      path: `/v1/magic/auto/settings`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: GetMagicAutoSettingResponseToJSON(requestParameters.getMagicAutoSettingResponse),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMagicAutoSettingResponseFromJSON(jsonValue));
  }

  /**
   * Set the Magic List automated-matching mode (off | auto | review_all).
   */
  async updateMagicAutoSetting(requestParameters: UpdateMagicAutoSettingRequest, initOverrides?: RequestInit): Promise<GetMagicAutoSettingResponse> {
    const response = await this.updateMagicAutoSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
