import * as runtime from '../runtime.ts';
import {
  CreateWorldExperienceAssetMeshCheckRequest,
  CreateWorldExperienceAssetMeshCheckRequestFromJSON,
  CreateWorldExperienceAssetMeshCheckRequestToJSON,
  CreateWorldExperienceAssetMeshCheckResponse,
  CreateWorldExperienceAssetMeshCheckResponseFromJSON,
  CreateWorldExperienceAssetMeshCheckResponseToJSON,
  CreateWorldExperienceAssetMeshRequest,
  CreateWorldExperienceAssetMeshRequestFromJSON,
  CreateWorldExperienceAssetMeshRequestToJSON,
  CreateWorldExperienceAssetMeshResponse,
  CreateWorldExperienceAssetMeshResponseFromJSON,
  CreateWorldExperienceAssetMeshResponseToJSON,
  CreateWorldExperiencePlaceAssistantApplyRequest,
  CreateWorldExperiencePlaceAssistantApplyRequestFromJSON,
  CreateWorldExperiencePlaceAssistantApplyRequestToJSON,
  CreateWorldExperiencePlaceAssistantApplyResponse,
  CreateWorldExperiencePlaceAssistantApplyResponseFromJSON,
  CreateWorldExperiencePlaceAssistantApplyResponseToJSON,
  CreateWorldExperiencePlaceAssistantRequest,
  CreateWorldExperiencePlaceAssistantRequestFromJSON,
  CreateWorldExperiencePlaceAssistantRequestToJSON,
  CreateWorldExperiencePlaceAssistantResponse,
  CreateWorldExperiencePlaceAssistantResponseFromJSON,
  CreateWorldExperiencePlaceAssistantResponseToJSON,
  CreateWorldExperiencePlaceStudioEditRequest,
  CreateWorldExperiencePlaceStudioEditRequestFromJSON,
  CreateWorldExperiencePlaceStudioEditRequestToJSON,
  CreateWorldExperiencePlaceStudioEditResponse,
  CreateWorldExperiencePlaceStudioEditResponseFromJSON,
  CreateWorldExperiencePlaceStudioEditResponseToJSON,
  CreateWorldExperiencePlaceStudioInsertAssetRequest,
  CreateWorldExperiencePlaceStudioInsertAssetRequestFromJSON,
  CreateWorldExperiencePlaceStudioInsertAssetRequestToJSON,
  CreateWorldExperiencePlaceStudioInsertAssetResponse,
  CreateWorldExperiencePlaceStudioInsertAssetResponseFromJSON,
  CreateWorldExperiencePlaceStudioInsertAssetResponseToJSON,
  CreateWorldExperiencePlaceStudioPlaytestResponse,
  CreateWorldExperiencePlaceStudioPlaytestResponseFromJSON,
  CreateWorldExperiencePlaceStudioPlaytestResponseToJSON,
  CreateWorldExperiencePlaceStudioPlaytestStopResponse,
  CreateWorldExperiencePlaceStudioPlaytestStopResponseFromJSON,
  CreateWorldExperiencePlaceStudioPlaytestStopResponseToJSON,
  CreateWorldExperiencePlaceStudioPublishRequest,
  CreateWorldExperiencePlaceStudioPublishRequestFromJSON,
  CreateWorldExperiencePlaceStudioPublishRequestToJSON,
  CreateWorldExperiencePlaceStudioPublishResponse,
  CreateWorldExperiencePlaceStudioPublishResponseFromJSON,
  CreateWorldExperiencePlaceStudioPublishResponseToJSON,
  CreateWorldExperiencePlaceStudioScriptCommitRequest,
  CreateWorldExperiencePlaceStudioScriptCommitRequestFromJSON,
  CreateWorldExperiencePlaceStudioScriptCommitRequestToJSON,
  CreateWorldExperiencePlaceStudioScriptCommitResponse,
  CreateWorldExperiencePlaceStudioScriptCommitResponseFromJSON,
  CreateWorldExperiencePlaceStudioScriptCommitResponseToJSON,
  DeleteWorldExperiencePlaceCollabScriptResponse,
  DeleteWorldExperiencePlaceCollabScriptResponseFromJSON,
  DeleteWorldExperiencePlaceCollabScriptResponseToJSON,
  GetWorldAssistantStatusResponse,
  GetWorldAssistantStatusResponseFromJSON,
  GetWorldAssistantStatusResponseToJSON,
  GetWorldExperiencePlaceStudioFindResponse,
  GetWorldExperiencePlaceStudioFindResponseFromJSON,
  GetWorldExperiencePlaceStudioFindResponseToJSON,
  GetWorldExperiencePlaceStudioInstanceResponse,
  GetWorldExperiencePlaceStudioInstanceResponseFromJSON,
  GetWorldExperiencePlaceStudioInstanceResponseToJSON,
  GetWorldExperiencePlaceStudioOutputResponse,
  GetWorldExperiencePlaceStudioOutputResponseFromJSON,
  GetWorldExperiencePlaceStudioOutputResponseToJSON,
  GetWorldExperiencePlaceStudioProblemResponse,
  GetWorldExperiencePlaceStudioProblemResponseFromJSON,
  GetWorldExperiencePlaceStudioProblemResponseToJSON,
  GetWorldExperiencePlaceStudioScriptResponse,
  GetWorldExperiencePlaceStudioScriptResponseFromJSON,
  GetWorldExperiencePlaceStudioScriptResponseToJSON,
  GetWorldExperiencePlaceStudioSnapshotResponse,
  GetWorldExperiencePlaceStudioSnapshotResponseFromJSON,
  GetWorldExperiencePlaceStudioSnapshotResponseToJSON,
  GetWorldExperiencePlaceStudioTreeResponse,
  GetWorldExperiencePlaceStudioTreeResponseFromJSON,
  GetWorldExperiencePlaceStudioTreeResponseToJSON,
  GetWorldStudioClassResponse,
  GetWorldStudioClassResponseFromJSON,
  GetWorldStudioClassResponseToJSON,
  ListWorldExperienceAssetsResponse,
  ListWorldExperienceAssetsResponseFromJSON,
  ListWorldExperienceAssetsResponseToJSON,
  UpdateWorldExperiencePlaceStudioScriptRequest,
  UpdateWorldExperiencePlaceStudioScriptRequestFromJSON,
  UpdateWorldExperiencePlaceStudioScriptRequestToJSON,
  UpdateWorldExperiencePlaceStudioScriptResponse,
  UpdateWorldExperiencePlaceStudioScriptResponseFromJSON,
  UpdateWorldExperiencePlaceStudioScriptResponseToJSON,
} from '../models/index.ts';

export interface CreateWorldExperienceAssetMeshOperationRequest {
  experienceId: string;
  createWorldExperienceAssetMeshRequest?: CreateWorldExperienceAssetMeshRequest;
}

export interface CreateWorldExperienceAssetMeshCheckOperationRequest {
  experienceId: string;
  createWorldExperienceAssetMeshCheckRequest?: CreateWorldExperienceAssetMeshCheckRequest;
}

export interface CreateWorldExperiencePlaceAssistantOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlaceAssistantRequest?: CreateWorldExperiencePlaceAssistantRequest;
}

export interface CreateWorldExperiencePlaceAssistantApplyOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlaceAssistantApplyRequest?: CreateWorldExperiencePlaceAssistantApplyRequest;
}

export interface CreateWorldExperiencePlaceStudioEditOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlaceStudioEditRequest?: CreateWorldExperiencePlaceStudioEditRequest;
}

export interface CreateWorldExperiencePlaceStudioInsertAssetOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlaceStudioInsertAssetRequest?: CreateWorldExperiencePlaceStudioInsertAssetRequest;
}

export interface CreateWorldExperiencePlaceStudioPlaytestRequest {
  experienceId: string;
  placeId: string;
}

export interface CreateWorldExperiencePlaceStudioPlaytestStopRequest {
  experienceId: string;
  placeId: string;
}

export interface CreateWorldExperiencePlaceStudioPublishOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlaceStudioPublishRequest?: CreateWorldExperiencePlaceStudioPublishRequest;
}

export interface CreateWorldExperiencePlaceStudioScriptCommitOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlaceStudioScriptCommitRequest?: CreateWorldExperiencePlaceStudioScriptCommitRequest;
}

export interface DeleteWorldExperiencePlaceStudioScriptRequest {
  experienceId: string;
  placeId: string;
  nodePath: string;
}

export interface GetWorldExperiencePlaceStudioFindRequest {
  experienceId: string;
  placeId: string;
  name?: string;
  _class?: string;
  tag?: string;
  limit?: number;
}

export interface GetWorldExperiencePlaceStudioInstanceRequest {
  experienceId: string;
  placeId: string;
  nodePath?: string;
  id?: string;
}

export interface GetWorldExperiencePlaceStudioOutputRequest {
  experienceId: string;
  placeId: string;
  since?: number;
  serverId?: string;
  level?: GetWorldExperiencePlaceStudioOutputLevelEnum;
  scope?: GetWorldExperiencePlaceStudioOutputScopeEnum;
  limit?: number;
}

export interface GetWorldExperiencePlaceStudioProblemRequest {
  experienceId: string;
  placeId: string;
}

export interface GetWorldExperiencePlaceStudioScriptRequest {
  experienceId: string;
  placeId: string;
  nodePath: string;
}

export interface GetWorldExperiencePlaceStudioSnapshotRequest {
  experienceId: string;
  placeId: string;
  nodePath?: string;
  view?: GetWorldExperiencePlaceStudioSnapshotViewEnum;
  labels?: boolean;
}

export interface GetWorldExperiencePlaceStudioTreeRequest {
  experienceId: string;
  placeId: string;
  nodePath?: string;
  depth?: number;
}

export interface GetWorldStudioClassRequest {
  name?: string;
}

export interface ListWorldExperienceAssetsRequest {
  experienceId: string;
  limit?: number;
}

export interface UpdateWorldExperiencePlaceStudioScriptOperationRequest {
  experienceId: string;
  placeId: string;
  updateWorldExperiencePlaceStudioScriptRequest?: UpdateWorldExperiencePlaceStudioScriptRequest;
}

export class WorldsStudioApi extends runtime.BaseAPI {

  /**
   * Import a .glb (base64) as a MeshPart: safety parse + budgets, stored on the Crossly CDN, a phone LOD over 5k triangles, collision Box or convex Hull. Returns the asset and the MeshPart node; with placeId it is inserted into that place through its co-editing session.
   */
  async createWorldExperienceAssetMeshRaw(requestParameters: CreateWorldExperienceAssetMeshOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceAssetMeshResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceAssetMesh.');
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
      path: `/v1/worlds/experiences/{experienceId}/assets/meshes`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceAssetMeshRequestToJSON(requestParameters.createWorldExperienceAssetMeshRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceAssetMeshResponseFromJSON(jsonValue));
  }

  /**
   * Import a .glb (base64) as a MeshPart: safety parse + budgets, stored on the Crossly CDN, a phone LOD over 5k triangles, collision Box or convex Hull. Returns the asset and the MeshPart node; with placeId it is inserted into that place through its co-editing session.
   */
  async createWorldExperienceAssetMesh(requestParameters: CreateWorldExperienceAssetMeshOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceAssetMeshResponse> {
    const response = await this.createWorldExperienceAssetMeshRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check a .glb (base64) for import without storing it: the budget report per device, plain-English errors with a fix list, whether a phone LOD will be made, mesh bounds and hull points.
   */
  async createWorldExperienceAssetMeshCheckRaw(requestParameters: CreateWorldExperienceAssetMeshCheckOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceAssetMeshCheckResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceAssetMeshCheck.');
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
      path: `/v1/worlds/experiences/{experienceId}/assets/meshes/check`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceAssetMeshCheckRequestToJSON(requestParameters.createWorldExperienceAssetMeshCheckRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceAssetMeshCheckResponseFromJSON(jsonValue));
  }

  /**
   * Check a .glb (base64) for import without storing it: the budget report per device, plain-English errors with a fix list, whether a phone LOD will be made, mesh bounds and hull points.
   */
  async createWorldExperienceAssetMeshCheck(requestParameters: CreateWorldExperienceAssetMeshCheckOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceAssetMeshCheckResponse> {
    const response = await this.createWorldExperienceAssetMeshCheckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask the Studio Assistant (mode explain | edit | build): returns an explanation and a proposed change set (scripts, inserts, edits) checked against your role and linted. Nothing is applied.
   */
  async createWorldExperiencePlaceAssistantRaw(requestParameters: CreateWorldExperiencePlaceAssistantOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceAssistantResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceAssistant.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceAssistant.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/assistant`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceAssistantRequestToJSON(requestParameters.createWorldExperiencePlaceAssistantRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceAssistantResponseFromJSON(jsonValue));
  }

  /**
   * Ask the Studio Assistant (mode explain | edit | build): returns an explanation and a proposed change set (scripts, inserts, edits) checked against your role and linted. Nothing is applied.
   */
  async createWorldExperiencePlaceAssistant(requestParameters: CreateWorldExperiencePlaceAssistantOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceAssistantResponse> {
    const response = await this.createWorldExperiencePlaceAssistantRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply accepted Assistant changes to the place as one co-editing batch (activity via assistant, revertible). Re-checked against the place as it is now.
   */
  async createWorldExperiencePlaceAssistantApplyRaw(requestParameters: CreateWorldExperiencePlaceAssistantApplyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceAssistantApplyResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceAssistantApply.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceAssistantApply.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/assistant/apply`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceAssistantApplyRequestToJSON(requestParameters.createWorldExperiencePlaceAssistantApplyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceAssistantApplyResponseFromJSON(jsonValue));
  }

  /**
   * Apply accepted Assistant changes to the place as one co-editing batch (activity via assistant, revertible). Re-checked against the place as it is now.
   */
  async createWorldExperiencePlaceAssistantApply(requestParameters: CreateWorldExperiencePlaceAssistantApplyOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceAssistantApplyResponse> {
    const response = await this.createWorldExperiencePlaceAssistantApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply set / insert / move / delete steps by path as ONE batch through Team Create (live in every open Studio, one revertible activity entry). All-or-nothing: any bad step refuses the batch with every problem listed.
   */
  async createWorldExperiencePlaceStudioEditRaw(requestParameters: CreateWorldExperiencePlaceStudioEditOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceStudioEditResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceStudioEdit.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceStudioEdit.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/edits`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceStudioEditRequestToJSON(requestParameters.createWorldExperiencePlaceStudioEditRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceStudioEditResponseFromJSON(jsonValue));
  }

  /**
   * Apply set / insert / move / delete steps by path as ONE batch through Team Create (live in every open Studio, one revertible activity entry). All-or-nothing: any bad step refuses the batch with every problem listed.
   */
  async createWorldExperiencePlaceStudioEdit(requestParameters: CreateWorldExperiencePlaceStudioEditOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceStudioEditResponse> {
    const response = await this.createWorldExperiencePlaceStudioEditRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Insert a Toolbox asset under a path (default Workspace; ServerScripts for scripts). Paid assets need the experience owner\'s licence.
   */
  async createWorldExperiencePlaceStudioInsertAssetRaw(requestParameters: CreateWorldExperiencePlaceStudioInsertAssetOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceStudioInsertAssetResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceStudioInsertAsset.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceStudioInsertAsset.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/insert-asset`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceStudioInsertAssetRequestToJSON(requestParameters.createWorldExperiencePlaceStudioInsertAssetRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceStudioInsertAssetResponseFromJSON(jsonValue));
  }

  /**
   * Insert a Toolbox asset under a path (default Workspace; ServerScripts for scripts). Paid assets need the experience owner\'s licence.
   */
  async createWorldExperiencePlaceStudioInsertAsset(requestParameters: CreateWorldExperiencePlaceStudioInsertAssetOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceStudioInsertAssetResponse> {
    const response = await this.createWorldExperiencePlaceStudioInsertAssetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cloud test: flush the session, freeze a private test version and start a fleet server for it. 201 ready (ticket) or 202 starting; outputCursor reads only this test\'s Output.
   */
  async createWorldExperiencePlaceStudioPlaytestRaw(requestParameters: CreateWorldExperiencePlaceStudioPlaytestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceStudioPlaytestResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceStudioPlaytest.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceStudioPlaytest.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/playtest`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceStudioPlaytestResponseFromJSON(jsonValue));
  }

  /**
   * Cloud test: flush the session, freeze a private test version and start a fleet server for it. 201 ready (ticket) or 202 starting; outputCursor reads only this test\'s Output.
   */
  async createWorldExperiencePlaceStudioPlaytest(requestParameters: CreateWorldExperiencePlaceStudioPlaytestRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceStudioPlaytestResponse> {
    const response = await this.createWorldExperiencePlaceStudioPlaytestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop this place\'s cloud-test servers now.
   */
  async createWorldExperiencePlaceStudioPlaytestStopRaw(requestParameters: CreateWorldExperiencePlaceStudioPlaytestStopRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceStudioPlaytestStopResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceStudioPlaytestStop.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceStudioPlaytestStop.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/playtest/stop`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceStudioPlaytestStopResponseFromJSON(jsonValue));
  }

  /**
   * Stop this place\'s cloud-test servers now.
   */
  async createWorldExperiencePlaceStudioPlaytestStop(requestParameters: CreateWorldExperiencePlaceStudioPlaytestStopRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceStudioPlaytestStopResponse> {
    const response = await this.createWorldExperiencePlaceStudioPlaytestStopRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Prepare a publish from the live session: checks, details, rating answers, access. Never submits and never acknowledges the money review — the person does (or submit_worlds_publish).
   */
  async createWorldExperiencePlaceStudioPublishRaw(requestParameters: CreateWorldExperiencePlaceStudioPublishOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceStudioPublishResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceStudioPublish.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceStudioPublish.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/publish`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceStudioPublishRequestToJSON(requestParameters.createWorldExperiencePlaceStudioPublishRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceStudioPublishResponseFromJSON(jsonValue));
  }

  /**
   * Prepare a publish from the live session: checks, details, rating answers, access. Never submits and never acknowledges the money review — the person does (or submit_worlds_publish).
   */
  async createWorldExperiencePlaceStudioPublish(requestParameters: CreateWorldExperiencePlaceStudioPublishOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceStudioPublishResponse> {
    const response = await this.createWorldExperiencePlaceStudioPublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Commit your draft with a three-way merge onto the script as it is now (collaborators\' edits kept). 409 merge_conflict carries merged text with conflict blocks and theirs.
   */
  async createWorldExperiencePlaceStudioScriptCommitRaw(requestParameters: CreateWorldExperiencePlaceStudioScriptCommitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceStudioScriptCommitResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceStudioScriptCommit.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceStudioScriptCommit.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script/commit`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceStudioScriptCommitRequestToJSON(requestParameters.createWorldExperiencePlaceStudioScriptCommitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceStudioScriptCommitResponseFromJSON(jsonValue));
  }

  /**
   * Commit your draft with a three-way merge onto the script as it is now (collaborators\' edits kept). 409 merge_conflict carries merged text with conflict blocks and theirs.
   */
  async createWorldExperiencePlaceStudioScriptCommit(requestParameters: CreateWorldExperiencePlaceStudioScriptCommitOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceStudioScriptCommitResponse> {
    const response = await this.createWorldExperiencePlaceStudioScriptCommitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Discard your draft of a script.
   */
  async deleteWorldExperiencePlaceStudioScriptRaw(requestParameters: DeleteWorldExperiencePlaceStudioScriptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldExperiencePlaceCollabScriptResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperiencePlaceStudioScript.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling deleteWorldExperiencePlaceStudioScript.');
    }

    if (requestParameters.nodePath === null || requestParameters.nodePath === undefined) {
      throw new runtime.RequiredError('nodePath','Required parameter requestParameters.nodePath was null or undefined when calling deleteWorldExperiencePlaceStudioScript.');
    }

    const queryParameters: any = {};

    if (requestParameters.nodePath !== undefined) {
      queryParameters['nodePath'] = requestParameters.nodePath;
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldExperiencePlaceCollabScriptResponseFromJSON(jsonValue));
  }

  /**
   * Discard your draft of a script.
   */
  async deleteWorldExperiencePlaceStudioScript(requestParameters: DeleteWorldExperiencePlaceStudioScriptRequest, initOverrides?: RequestInit): Promise<DeleteWorldExperiencePlaceCollabScriptResponse> {
    const response = await this.deleteWorldExperiencePlaceStudioScriptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Studio Assistant status: whether Crossly\'s model key is configured, whether you have your own AI key, and your plan allowance (asks left today, budget left this month).
   */
  async getWorldAssistantStatusRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldAssistantStatusResponse>> {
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
      path: `/v1/worlds/assistant/status`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldAssistantStatusResponseFromJSON(jsonValue));
  }

  /**
   * Studio Assistant status: whether Crossly\'s model key is configured, whether you have your own AI key, and your plan allowance (asks left today, budget left this month).
   */
  async getWorldAssistantStatus(initOverrides?: RequestInit): Promise<GetWorldAssistantStatusResponse> {
    const response = await this.getWorldAssistantStatusRaw(initOverrides);
    return await response.value();
  }

  /**
   * Find instances by name (contains), exact class and/or tag.
   */
  async getWorldExperiencePlaceStudioFindRaw(requestParameters: GetWorldExperiencePlaceStudioFindRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceStudioFindResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePlaceStudioFind.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling getWorldExperiencePlaceStudioFind.');
    }

    const queryParameters: any = {};

    if (requestParameters.name !== undefined) {
      queryParameters['name'] = requestParameters.name;
    }

    if (requestParameters._class !== undefined) {
      queryParameters['class'] = requestParameters._class;
    }

    if (requestParameters.tag !== undefined) {
      queryParameters['tag'] = requestParameters.tag;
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/find`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceStudioFindResponseFromJSON(jsonValue));
  }

  /**
   * Find instances by name (contains), exact class and/or tag.
   */
  async getWorldExperiencePlaceStudioFind(requestParameters: GetWorldExperiencePlaceStudioFindRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceStudioFindResponse> {
    const response = await this.getWorldExperiencePlaceStudioFindRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One instance by path (or session id): class, properties, attributes, tags, children. Script source is read with …/studio/script.
   */
  async getWorldExperiencePlaceStudioInstanceRaw(requestParameters: GetWorldExperiencePlaceStudioInstanceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceStudioInstanceResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePlaceStudioInstance.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling getWorldExperiencePlaceStudioInstance.');
    }

    const queryParameters: any = {};

    if (requestParameters.nodePath !== undefined) {
      queryParameters['nodePath'] = requestParameters.nodePath;
    }

    if (requestParameters.id !== undefined) {
      queryParameters['id'] = requestParameters.id;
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/instance`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceStudioInstanceResponseFromJSON(jsonValue));
  }

  /**
   * One instance by path (or session id): class, properties, attributes, tags, children. Script source is read with …/studio/script.
   */
  async getWorldExperiencePlaceStudioInstance(requestParameters: GetWorldExperiencePlaceStudioInstanceRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceStudioInstanceResponse> {
    const response = await this.getWorldExperiencePlaceStudioInstanceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Server Output (print, warnings, errors) after a cursor: every line of cloud tests, errors of live servers (scope=all). Kept 24 hours.
   */
  async getWorldExperiencePlaceStudioOutputRaw(requestParameters: GetWorldExperiencePlaceStudioOutputRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceStudioOutputResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePlaceStudioOutput.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling getWorldExperiencePlaceStudioOutput.');
    }

    const queryParameters: any = {};

    if (requestParameters.since !== undefined) {
      queryParameters['since'] = requestParameters.since;
    }

    if (requestParameters.serverId !== undefined) {
      queryParameters['serverId'] = requestParameters.serverId;
    }

    if (requestParameters.level !== undefined) {
      queryParameters['level'] = requestParameters.level;
    }

    if (requestParameters.scope !== undefined) {
      queryParameters['scope'] = requestParameters.scope;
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/output`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceStudioOutputResponseFromJSON(jsonValue));
  }

  /**
   * Server Output (print, warnings, errors) after a cursor: every line of cloud tests, errors of live servers (scope=all). Kept 24 hours.
   */
  async getWorldExperiencePlaceStudioOutput(requestParameters: GetWorldExperiencePlaceStudioOutputRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceStudioOutputResponse> {
    const response = await this.getWorldExperiencePlaceStudioOutputRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The publish checks on the place as the live session holds it: script lint, budgets per device, settings, shop listings, Toolbox licences. publishable = no errors.
   */
  async getWorldExperiencePlaceStudioProblemRaw(requestParameters: GetWorldExperiencePlaceStudioProblemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceStudioProblemResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePlaceStudioProblem.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling getWorldExperiencePlaceStudioProblem.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/problems`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceStudioProblemResponseFromJSON(jsonValue));
  }

  /**
   * The publish checks on the place as the live session holds it: script lint, budgets per device, settings, shop listings, Toolbox licences. publishable = no errors.
   */
  async getWorldExperiencePlaceStudioProblem(requestParameters: GetWorldExperiencePlaceStudioProblemRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceStudioProblemResponse> {
    const response = await this.getWorldExperiencePlaceStudioProblemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A script\'s current source, your draft of it (if any, with whether someone committed since) and the lint of each.
   */
  async getWorldExperiencePlaceStudioScriptRaw(requestParameters: GetWorldExperiencePlaceStudioScriptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceStudioScriptResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePlaceStudioScript.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling getWorldExperiencePlaceStudioScript.');
    }

    if (requestParameters.nodePath === null || requestParameters.nodePath === undefined) {
      throw new runtime.RequiredError('nodePath','Required parameter requestParameters.nodePath was null or undefined when calling getWorldExperiencePlaceStudioScript.');
    }

    const queryParameters: any = {};

    if (requestParameters.nodePath !== undefined) {
      queryParameters['nodePath'] = requestParameters.nodePath;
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceStudioScriptResponseFromJSON(jsonValue));
  }

  /**
   * A script\'s current source, your draft of it (if any, with whether someone committed since) and the lint of each.
   */
  async getWorldExperiencePlaceStudioScript(requestParameters: GetWorldExperiencePlaceStudioScriptRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceStudioScriptResponse> {
    const response = await this.getWorldExperiencePlaceStudioScriptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A plan (top) or front drawing of the parts under a path as SVG, with bounds, spawns and unanchored parts that will fall.
   */
  async getWorldExperiencePlaceStudioSnapshotRaw(requestParameters: GetWorldExperiencePlaceStudioSnapshotRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceStudioSnapshotResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePlaceStudioSnapshot.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling getWorldExperiencePlaceStudioSnapshot.');
    }

    const queryParameters: any = {};

    if (requestParameters.nodePath !== undefined) {
      queryParameters['nodePath'] = requestParameters.nodePath;
    }

    if (requestParameters.view !== undefined) {
      queryParameters['view'] = requestParameters.view;
    }

    if (requestParameters.labels !== undefined) {
      queryParameters['labels'] = requestParameters.labels;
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/snapshot`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceStudioSnapshotResponseFromJSON(jsonValue));
  }

  /**
   * A plan (top) or front drawing of the parts under a path as SVG, with bounds, spawns and unanchored parts that will fall.
   */
  async getWorldExperiencePlaceStudioSnapshot(requestParameters: GetWorldExperiencePlaceStudioSnapshotRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceStudioSnapshotResponse> {
    const response = await this.getWorldExperiencePlaceStudioSnapshotRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The live instance tree (what every open Studio shows) by dotted path, depth levels down (default 3, max 12).
   */
  async getWorldExperiencePlaceStudioTreeRaw(requestParameters: GetWorldExperiencePlaceStudioTreeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceStudioTreeResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePlaceStudioTree.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling getWorldExperiencePlaceStudioTree.');
    }

    const queryParameters: any = {};

    if (requestParameters.nodePath !== undefined) {
      queryParameters['nodePath'] = requestParameters.nodePath;
    }

    if (requestParameters.depth !== undefined) {
      queryParameters['depth'] = requestParameters.depth;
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/tree`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceStudioTreeResponseFromJSON(jsonValue));
  }

  /**
   * The live instance tree (what every open Studio shows) by dotted path, depth levels down (default 3, max 12).
   */
  async getWorldExperiencePlaceStudioTree(requestParameters: GetWorldExperiencePlaceStudioTreeRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceStudioTreeResponse> {
    const response = await this.getWorldExperiencePlaceStudioTreeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The engine\'s class table: insertable classes, services, and for ?name= one class with every property, its type, default and the exact JSON a place (and a studio edit) takes.
   */
  async getWorldStudioClassRaw(requestParameters: GetWorldStudioClassRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldStudioClassResponse>> {
    const queryParameters: any = {};

    if (requestParameters.name !== undefined) {
      queryParameters['name'] = requestParameters.name;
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
      path: `/v1/worlds/studio/classes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldStudioClassResponseFromJSON(jsonValue));
  }

  /**
   * The engine\'s class table: insertable classes, services, and for ?name= one class with every property, its type, default and the exact JSON a place (and a studio edit) takes.
   */
  async getWorldStudioClass(requestParameters: GetWorldStudioClassRequest = {}, initOverrides?: RequestInit): Promise<GetWorldStudioClassResponse> {
    const response = await this.getWorldStudioClassRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Meshes imported into this experience, newest first: paths, phone LOD, bounds, hull size, budget report, moderation (pending until a reviewed publish uses them) and a URL you can load now.
   */
  async listWorldExperienceAssetsRaw(requestParameters: ListWorldExperienceAssetsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceAssetsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceAssets.');
    }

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
      path: `/v1/worlds/experiences/{experienceId}/assets`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceAssetsResponseFromJSON(jsonValue));
  }

  /**
   * Meshes imported into this experience, newest first: paths, phone LOD, bounds, hull size, budget report, moderation (pending until a reviewed publish uses them) and a URL you can load now.
   */
  async listWorldExperienceAssets(requestParameters: ListWorldExperienceAssetsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceAssetsResponse> {
    const response = await this.listWorldExperienceAssetsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save your draft of a script (the place does not change until you commit). Returns lint and the diff from the current source.
   */
  async updateWorldExperiencePlaceStudioScriptRaw(requestParameters: UpdateWorldExperiencePlaceStudioScriptOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperiencePlaceStudioScriptResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperiencePlaceStudioScript.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling updateWorldExperiencePlaceStudioScript.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperiencePlaceStudioScriptRequestToJSON(requestParameters.updateWorldExperiencePlaceStudioScriptRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperiencePlaceStudioScriptResponseFromJSON(jsonValue));
  }

  /**
   * Save your draft of a script (the place does not change until you commit). Returns lint and the diff from the current source.
   */
  async updateWorldExperiencePlaceStudioScript(requestParameters: UpdateWorldExperiencePlaceStudioScriptOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperiencePlaceStudioScriptResponse> {
    const response = await this.updateWorldExperiencePlaceStudioScriptRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetWorldExperiencePlaceStudioOutputLevelEnum {
  Info = 'info',
  Error = 'error',
  Warn = 'warn'
}
export enum GetWorldExperiencePlaceStudioOutputScopeEnum {
  All = 'all',
  Test = 'test'
}
export enum GetWorldExperiencePlaceStudioSnapshotViewEnum {
  Top = 'top',
  Front = 'front'
}
