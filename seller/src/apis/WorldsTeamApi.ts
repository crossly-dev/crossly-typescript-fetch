import * as runtime from '../runtime.ts';
import {
  CreateWorldCollaborationAcceptResponse,
  CreateWorldCollaborationAcceptResponseFromJSON,
  CreateWorldCollaborationAcceptResponseToJSON,
  CreateWorldCollaborationDeclineResponse,
  CreateWorldCollaborationDeclineResponseFromJSON,
  CreateWorldCollaborationDeclineResponseToJSON,
  CreateWorldExperienceActivityRevertResponse,
  CreateWorldExperienceActivityRevertResponseFromJSON,
  CreateWorldExperienceActivityRevertResponseToJSON,
  CreateWorldExperienceCollaboratorRequest,
  CreateWorldExperienceCollaboratorRequestFromJSON,
  CreateWorldExperienceCollaboratorRequestToJSON,
  CreateWorldExperienceCollaboratorResponse,
  CreateWorldExperienceCollaboratorResponseFromJSON,
  CreateWorldExperienceCollaboratorResponseToJSON,
  CreateWorldExperiencePlaceCollabOpRequest,
  CreateWorldExperiencePlaceCollabOpRequestFromJSON,
  CreateWorldExperiencePlaceCollabOpRequestToJSON,
  CreateWorldExperiencePlaceCollabOpResponse,
  CreateWorldExperiencePlaceCollabOpResponseFromJSON,
  CreateWorldExperiencePlaceCollabOpResponseToJSON,
  CreateWorldExperiencePlaceCollabSaveResponse,
  CreateWorldExperiencePlaceCollabSaveResponseFromJSON,
  CreateWorldExperiencePlaceCollabSaveResponseToJSON,
  CreateWorldExperiencePlaceCollabScriptCommitRequest,
  CreateWorldExperiencePlaceCollabScriptCommitRequestFromJSON,
  CreateWorldExperiencePlaceCollabScriptCommitRequestToJSON,
  CreateWorldExperiencePlaceCollabScriptCommitResponse,
  CreateWorldExperiencePlaceCollabScriptCommitResponseFromJSON,
  CreateWorldExperiencePlaceCollabScriptCommitResponseToJSON,
  DeleteSpatialSceneGrantResponse,
  DeleteSpatialSceneGrantResponseFromJSON,
  DeleteSpatialSceneGrantResponseToJSON,
  DeleteWorldExperiencePlaceCollabScriptResponse,
  DeleteWorldExperiencePlaceCollabScriptResponseFromJSON,
  DeleteWorldExperiencePlaceCollabScriptResponseToJSON,
  GetWorldExperiencePlaceCollabOpResponse,
  GetWorldExperiencePlaceCollabOpResponseFromJSON,
  GetWorldExperiencePlaceCollabOpResponseToJSON,
  GetWorldExperiencePlaceCollabResponse,
  GetWorldExperiencePlaceCollabResponseFromJSON,
  GetWorldExperiencePlaceCollabResponseToJSON,
  GetWorldExperienceSplitResponse,
  GetWorldExperienceSplitResponseFromJSON,
  GetWorldExperienceSplitResponseToJSON,
  GetWorldExperienceTeamResponse,
  GetWorldExperienceTeamResponseFromJSON,
  GetWorldExperienceTeamResponseToJSON,
  ListWorldCollaborationsResponse,
  ListWorldCollaborationsResponseFromJSON,
  ListWorldCollaborationsResponseToJSON,
  ListWorldExperienceActivityResponse,
  ListWorldExperienceActivityResponseFromJSON,
  ListWorldExperienceActivityResponseToJSON,
  ListWorldExperiencePlaceCollabScriptsResponse,
  ListWorldExperiencePlaceCollabScriptsResponseFromJSON,
  ListWorldExperiencePlaceCollabScriptsResponseToJSON,
  UpdateWorldExperienceCollaboratorRequest,
  UpdateWorldExperienceCollaboratorRequestFromJSON,
  UpdateWorldExperienceCollaboratorRequestToJSON,
  UpdateWorldExperiencePlaceCollabScriptResponse,
  UpdateWorldExperiencePlaceCollabScriptResponseFromJSON,
  UpdateWorldExperiencePlaceCollabScriptResponseToJSON,
  UpdateWorldExperienceSplitRequest,
  UpdateWorldExperienceSplitRequestFromJSON,
  UpdateWorldExperienceSplitRequestToJSON,
  UpdateWorldInteractiveDesignDraftRequest,
  UpdateWorldInteractiveDesignDraftRequestFromJSON,
  UpdateWorldInteractiveDesignDraftRequestToJSON,
} from '../models/index.ts';

export interface CreateWorldCollaborationAcceptRequest {
  experienceId: string;
}

export interface CreateWorldCollaborationDeclineRequest {
  experienceId: string;
}

export interface CreateWorldExperienceActivityRevertRequest {
  experienceId: string;
  activityId: string;
}

export interface CreateWorldExperienceCollaboratorOperationRequest {
  experienceId: string;
  createWorldExperienceCollaboratorRequest?: CreateWorldExperienceCollaboratorRequest;
}

export interface CreateWorldExperiencePlaceCollabOpOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlaceCollabOpRequest?: CreateWorldExperiencePlaceCollabOpRequest;
}

export interface CreateWorldExperiencePlaceCollabSaveRequest {
  experienceId: string;
  placeId: string;
}

export interface CreateWorldExperiencePlaceCollabScriptCommitOperationRequest {
  experienceId: string;
  placeId: string;
  nodeId: string;
  createWorldExperiencePlaceCollabScriptCommitRequest?: CreateWorldExperiencePlaceCollabScriptCommitRequest;
}

export interface DeleteWorldExperienceCollaboratorRequest {
  experienceId: string;
  userId: string;
}

export interface DeleteWorldExperiencePlaceCollabScriptRequest {
  experienceId: string;
  placeId: string;
  nodeId: string;
}

export interface GetWorldExperiencePlaceCollabRequest {
  experienceId: string;
  placeId: string;
}

export interface GetWorldExperiencePlaceCollabOpRequest {
  experienceId: string;
  placeId: string;
  since: number;
}

export interface GetWorldExperienceSplitRequest {
  experienceId: string;
}

export interface GetWorldExperienceTeamRequest {
  experienceId: string;
}

export interface ListWorldExperienceActivityRequest {
  experienceId: string;
  cursor?: string;
  limit?: number;
  placeId?: string;
}

export interface ListWorldExperiencePlaceCollabScriptsRequest {
  experienceId: string;
  placeId: string;
}

export interface UpdateWorldExperienceCollaboratorOperationRequest {
  experienceId: string;
  userId: string;
  updateWorldExperienceCollaboratorRequest?: UpdateWorldExperienceCollaboratorRequest;
}

export interface UpdateWorldExperiencePlaceCollabScriptRequest {
  experienceId: string;
  placeId: string;
  nodeId: string;
  updateWorldInteractiveDesignDraftRequest?: UpdateWorldInteractiveDesignDraftRequest;
}

export interface UpdateWorldExperienceSplitOperationRequest {
  experienceId: string;
  updateWorldExperienceSplitRequest?: UpdateWorldExperienceSplitRequest;
}

export class WorldsTeamApi extends runtime.BaseAPI {

  /**
   * Accept an invitation.
   */
  async createWorldCollaborationAcceptRaw(requestParameters: CreateWorldCollaborationAcceptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldCollaborationAcceptResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldCollaborationAccept.');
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
      path: `/v1/worlds/collaborations/{experienceId}/accept`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldCollaborationAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Accept an invitation.
   */
  async createWorldCollaborationAccept(requestParameters: CreateWorldCollaborationAcceptRequest, initOverrides?: RequestInit): Promise<CreateWorldCollaborationAcceptResponse> {
    const response = await this.createWorldCollaborationAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decline an invitation.
   */
  async createWorldCollaborationDeclineRaw(requestParameters: CreateWorldCollaborationDeclineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldCollaborationDeclineResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldCollaborationDecline.');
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
      path: `/v1/worlds/collaborations/{experienceId}/decline`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldCollaborationDeclineResponseFromJSON(jsonValue));
  }

  /**
   * Decline an invitation.
   */
  async createWorldCollaborationDecline(requestParameters: CreateWorldCollaborationDeclineRequest, initOverrides?: RequestInit): Promise<CreateWorldCollaborationDeclineResponse> {
    const response = await this.createWorldCollaborationDeclineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revert an instance change: its undo is applied as a new edit by you; anything changed since by others is left alone.
   */
  async createWorldExperienceActivityRevertRaw(requestParameters: CreateWorldExperienceActivityRevertRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceActivityRevertResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceActivityRevert.');
    }

    if (requestParameters.activityId === null || requestParameters.activityId === undefined) {
      throw new runtime.RequiredError('activityId','Required parameter requestParameters.activityId was null or undefined when calling createWorldExperienceActivityRevert.');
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
      path: `/v1/worlds/experiences/{experienceId}/activity/{activityId}/revert`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"activityId"}}`, encodeURIComponent(String(requestParameters.activityId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceActivityRevertResponseFromJSON(jsonValue));
  }

  /**
   * Revert an instance change: its undo is applied as a new edit by you; anything changed since by others is left alone.
   */
  async createWorldExperienceActivityRevert(requestParameters: CreateWorldExperienceActivityRevertRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceActivityRevertResponse> {
    const response = await this.createWorldExperienceActivityRevertRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Invite a Crossly handle with a role. Owner or admin; only the owner makes admins. Counts against the owner\'s plan cap.
   */
  async createWorldExperienceCollaboratorRaw(requestParameters: CreateWorldExperienceCollaboratorOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceCollaboratorResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceCollaborator.');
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
      path: `/v1/worlds/experiences/{experienceId}/collaborators`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceCollaboratorRequestToJSON(requestParameters.createWorldExperienceCollaboratorRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceCollaboratorResponseFromJSON(jsonValue));
  }

  /**
   * Invite a Crossly handle with a role. Owner or admin; only the owner makes admins. Counts against the owner\'s plan cap.
   */
  async createWorldExperienceCollaborator(requestParameters: CreateWorldExperienceCollaboratorOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceCollaboratorResponse> {
    const response = await this.createWorldExperienceCollaboratorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply a batch of ops (insert, delete, move, prop, attr, name, tags, world) in server order. Each op is checked against your role; a retried batch id is answered, not re-applied.
   */
  async createWorldExperiencePlaceCollabOpRaw(requestParameters: CreateWorldExperiencePlaceCollabOpOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceCollabOpResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceCollabOp.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceCollabOp.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/collab/ops`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceCollabOpRequestToJSON(requestParameters.createWorldExperiencePlaceCollabOpRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceCollabOpResponseFromJSON(jsonValue));
  }

  /**
   * Apply a batch of ops (insert, delete, move, prop, attr, name, tags, world) in server order. Each op is checked against your role; a retried batch id is answered, not re-applied.
   */
  async createWorldExperiencePlaceCollabOp(requestParameters: CreateWorldExperiencePlaceCollabOpOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceCollabOpResponse> {
    const response = await this.createWorldExperiencePlaceCollabOpRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Write the session into the place draft now (publishing and cloud tests do this themselves).
   */
  async createWorldExperiencePlaceCollabSaveRaw(requestParameters: CreateWorldExperiencePlaceCollabSaveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceCollabSaveResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceCollabSave.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceCollabSave.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/collab/save`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceCollabSaveResponseFromJSON(jsonValue));
  }

  /**
   * Write the session into the place draft now (publishing and cloud tests do this themselves).
   */
  async createWorldExperiencePlaceCollabSave(requestParameters: CreateWorldExperiencePlaceCollabSaveRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceCollabSaveResponse> {
    const response = await this.createWorldExperiencePlaceCollabSaveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Commit your draft with a three-way merge. 409 merge_conflict carries the merged text with conflict blocks and the current source.
   */
  async createWorldExperiencePlaceCollabScriptCommitRaw(requestParameters: CreateWorldExperiencePlaceCollabScriptCommitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlaceCollabScriptCommitResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlaceCollabScriptCommit.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlaceCollabScriptCommit.');
    }

    if (requestParameters.nodeId === null || requestParameters.nodeId === undefined) {
      throw new runtime.RequiredError('nodeId','Required parameter requestParameters.nodeId was null or undefined when calling createWorldExperiencePlaceCollabScriptCommit.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/collab/scripts/{nodeId}/commit`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters.nodeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlaceCollabScriptCommitRequestToJSON(requestParameters.createWorldExperiencePlaceCollabScriptCommitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlaceCollabScriptCommitResponseFromJSON(jsonValue));
  }

  /**
   * Commit your draft with a three-way merge. 409 merge_conflict carries the merged text with conflict blocks and the current source.
   */
  async createWorldExperiencePlaceCollabScriptCommit(requestParameters: CreateWorldExperiencePlaceCollabScriptCommitOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlaceCollabScriptCommitResponse> {
    const response = await this.createWorldExperiencePlaceCollabScriptCommitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a collaborator, or leave (your own user id). Their revenue share returns to the owner from next month.
   */
  async deleteWorldExperienceCollaboratorRaw(requestParameters: DeleteWorldExperienceCollaboratorRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceCollaborator.');
    }

    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling deleteWorldExperienceCollaborator.');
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
      path: `/v1/worlds/experiences/{experienceId}/collaborators/{userId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Remove a collaborator, or leave (your own user id). Their revenue share returns to the owner from next month.
   */
  async deleteWorldExperienceCollaborator(requestParameters: DeleteWorldExperienceCollaboratorRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteWorldExperienceCollaboratorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Discard your draft of a script.
   */
  async deleteWorldExperiencePlaceCollabScriptRaw(requestParameters: DeleteWorldExperiencePlaceCollabScriptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldExperiencePlaceCollabScriptResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperiencePlaceCollabScript.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling deleteWorldExperiencePlaceCollabScript.');
    }

    if (requestParameters.nodeId === null || requestParameters.nodeId === undefined) {
      throw new runtime.RequiredError('nodeId','Required parameter requestParameters.nodeId was null or undefined when calling deleteWorldExperiencePlaceCollabScript.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/collab/scripts/{nodeId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters.nodeId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldExperiencePlaceCollabScriptResponseFromJSON(jsonValue));
  }

  /**
   * Discard your draft of a script.
   */
  async deleteWorldExperiencePlaceCollabScript(requestParameters: DeleteWorldExperiencePlaceCollabScriptRequest, initOverrides?: RequestInit): Promise<DeleteWorldExperiencePlaceCollabScriptResponse> {
    const response = await this.deleteWorldExperiencePlaceCollabScriptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The live co-editing document of a place (node ids every editor shares), its op sequence and your role.
   */
  async getWorldExperiencePlaceCollabRaw(requestParameters: GetWorldExperiencePlaceCollabRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceCollabResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePlaceCollab.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling getWorldExperiencePlaceCollab.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/collab`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceCollabResponseFromJSON(jsonValue));
  }

  /**
   * The live co-editing document of a place (node ids every editor shares), its op sequence and your role.
   */
  async getWorldExperiencePlaceCollab(requestParameters: GetWorldExperiencePlaceCollabRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceCollabResponse> {
    const response = await this.getWorldExperiencePlaceCollabRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ops after a sequence number, grouped by batch. 409 resync when they are no longer kept: reload the session.
   */
  async getWorldExperiencePlaceCollabOpRaw(requestParameters: GetWorldExperiencePlaceCollabOpRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperiencePlaceCollabOpResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperiencePlaceCollabOp.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling getWorldExperiencePlaceCollabOp.');
    }

    if (requestParameters.since === null || requestParameters.since === undefined) {
      throw new runtime.RequiredError('since','Required parameter requestParameters.since was null or undefined when calling getWorldExperiencePlaceCollabOp.');
    }

    const queryParameters: any = {};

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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/collab/ops`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperiencePlaceCollabOpResponseFromJSON(jsonValue));
  }

  /**
   * Ops after a sequence number, grouped by batch. 409 resync when they are no longer kept: reload the session.
   */
  async getWorldExperiencePlaceCollabOp(requestParameters: GetWorldExperiencePlaceCollabOpRequest, initOverrides?: RequestInit): Promise<GetWorldExperiencePlaceCollabOpResponse> {
    const response = await this.getWorldExperiencePlaceCollabOpRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revenue split of the creator share: current, scheduled, history.
   */
  async getWorldExperienceSplitRaw(requestParameters: GetWorldExperienceSplitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceSplitResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceSplit.');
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
      path: `/v1/worlds/experiences/{experienceId}/splits`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceSplitResponseFromJSON(jsonValue));
  }

  /**
   * Revenue split of the creator share: current, scheduled, history.
   */
  async getWorldExperienceSplit(requestParameters: GetWorldExperienceSplitRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceSplitResponse> {
    const response = await this.getWorldExperienceSplitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The team: owner, collaborators with roles (owner, admin, editor, scripter, builder, tester, analyst), your role and permissions, the plan cap.
   */
  async getWorldExperienceTeamRaw(requestParameters: GetWorldExperienceTeamRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceTeamResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceTeam.');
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
      path: `/v1/worlds/experiences/{experienceId}/team`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceTeamResponseFromJSON(jsonValue));
  }

  /**
   * The team: owner, collaborators with roles (owner, admin, editor, scripter, builder, tester, analyst), your role and permissions, the plan cap.
   */
  async getWorldExperienceTeam(requestParameters: GetWorldExperienceTeamRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceTeamResponse> {
    const response = await this.getWorldExperienceTeamRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Experiences you are invited to or work on, with your role.
   */
  async listWorldCollaborationsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldCollaborationsResponse>> {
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
      path: `/v1/worlds/collaborations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldCollaborationsResponseFromJSON(jsonValue));
  }

  /**
   * Experiences you are invited to or work on, with your role.
   */
  async listWorldCollaborations(initOverrides?: RequestInit): Promise<ListWorldCollaborationsResponse> {
    const response = await this.listWorldCollaborationsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Activity history, newest first: who changed what, when, from where (studio, api, mcp, cli); instance changes are revertible.
   */
  async listWorldExperienceActivityRaw(requestParameters: ListWorldExperienceActivityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceActivityResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceActivity.');
    }

    const queryParameters: any = {};

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.placeId !== undefined) {
      queryParameters['placeId'] = requestParameters.placeId;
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
      path: `/v1/worlds/experiences/{experienceId}/activity`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceActivityResponseFromJSON(jsonValue));
  }

  /**
   * Activity history, newest first: who changed what, when, from where (studio, api, mcp, cli); instance changes are revertible.
   */
  async listWorldExperienceActivity(requestParameters: ListWorldExperienceActivityRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceActivityResponse> {
    const response = await this.listWorldExperienceActivityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your script drafts in this place, with whether someone committed since you started.
   */
  async listWorldExperiencePlaceCollabScriptsRaw(requestParameters: ListWorldExperiencePlaceCollabScriptsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperiencePlaceCollabScriptsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperiencePlaceCollabScripts.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling listWorldExperiencePlaceCollabScripts.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/collab/scripts`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperiencePlaceCollabScriptsResponseFromJSON(jsonValue));
  }

  /**
   * Your script drafts in this place, with whether someone committed since you started.
   */
  async listWorldExperiencePlaceCollabScripts(requestParameters: ListWorldExperiencePlaceCollabScriptsRequest, initOverrides?: RequestInit): Promise<ListWorldExperiencePlaceCollabScriptsResponse> {
    const response = await this.listWorldExperiencePlaceCollabScriptsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a collaborator\'s role.
   */
  async updateWorldExperienceCollaboratorRaw(requestParameters: UpdateWorldExperienceCollaboratorOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceCollaboratorResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceCollaborator.');
    }

    if (requestParameters.userId === null || requestParameters.userId === undefined) {
      throw new runtime.RequiredError('userId','Required parameter requestParameters.userId was null or undefined when calling updateWorldExperienceCollaborator.');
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
      path: `/v1/worlds/experiences/{experienceId}/collaborators/{userId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"userId"}}`, encodeURIComponent(String(requestParameters.userId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceCollaboratorRequestToJSON(requestParameters.updateWorldExperienceCollaboratorRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceCollaboratorResponseFromJSON(jsonValue));
  }

  /**
   * Change a collaborator\'s role.
   */
  async updateWorldExperienceCollaborator(requestParameters: UpdateWorldExperienceCollaboratorOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceCollaboratorResponse> {
    const response = await this.updateWorldExperienceCollaboratorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save your own draft of a script (needs edit scripts).
   */
  async updateWorldExperiencePlaceCollabScriptRaw(requestParameters: UpdateWorldExperiencePlaceCollabScriptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperiencePlaceCollabScriptResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperiencePlaceCollabScript.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling updateWorldExperiencePlaceCollabScript.');
    }

    if (requestParameters.nodeId === null || requestParameters.nodeId === undefined) {
      throw new runtime.RequiredError('nodeId','Required parameter requestParameters.nodeId was null or undefined when calling updateWorldExperiencePlaceCollabScript.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/collab/scripts/{nodeId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters.nodeId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldInteractiveDesignDraftRequestToJSON(requestParameters.updateWorldInteractiveDesignDraftRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperiencePlaceCollabScriptResponseFromJSON(jsonValue));
  }

  /**
   * Save your own draft of a script (needs edit scripts).
   */
  async updateWorldExperiencePlaceCollabScript(requestParameters: UpdateWorldExperiencePlaceCollabScriptRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperiencePlaceCollabScriptResponse> {
    const response = await this.updateWorldExperiencePlaceCollabScriptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Owner only: split the creator share (70% of net) in basis points summing to 10000. Takes effect the 1st of next month; every party is notified. The 70% total never changes.
   */
  async updateWorldExperienceSplitRaw(requestParameters: UpdateWorldExperienceSplitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceSplitResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceSplit.');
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
      path: `/v1/worlds/experiences/{experienceId}/splits`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceSplitRequestToJSON(requestParameters.updateWorldExperienceSplitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceSplitResponseFromJSON(jsonValue));
  }

  /**
   * Owner only: split the creator share (70% of net) in basis points summing to 10000. Takes effect the 1st of next month; every party is notified. The 70% total never changes.
   */
  async updateWorldExperienceSplit(requestParameters: UpdateWorldExperienceSplitOperationRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceSplitResponse> {
    const response = await this.updateWorldExperienceSplitRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
