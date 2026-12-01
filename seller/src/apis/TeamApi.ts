import * as runtime from '../runtime.ts';
import {
  CreateTeamAcceptResponse,
  CreateTeamAcceptResponseFromJSON,
  CreateTeamAcceptResponseToJSON,
  CreateTeamInvite2Request,
  CreateTeamInvite2RequestFromJSON,
  CreateTeamInvite2RequestToJSON,
  CreateTeamInvite2Response,
  CreateTeamInvite2ResponseFromJSON,
  CreateTeamInvite2ResponseToJSON,
  CreateTeamInviteRequest,
  CreateTeamInviteRequestFromJSON,
  CreateTeamInviteRequestToJSON,
  CreateTeamInviteResponse,
  CreateTeamInviteResponseFromJSON,
  CreateTeamInviteResponseToJSON,
  CreateTeamLeaveResponse,
  CreateTeamLeaveResponseFromJSON,
  CreateTeamLeaveResponseToJSON,
  CreateTeamMemberStoreRequest,
  CreateTeamMemberStoreRequestFromJSON,
  CreateTeamMemberStoreRequestToJSON,
  CreateTeamRevokeRequest,
  CreateTeamRevokeRequestFromJSON,
  CreateTeamRevokeRequestToJSON,
  CreateTeamRevokeResponse,
  CreateTeamRevokeResponseFromJSON,
  CreateTeamRevokeResponseToJSON,
  CreateTeamRoleRequest,
  CreateTeamRoleRequestFromJSON,
  CreateTeamRoleRequestToJSON,
  CreateTeamRoleResponse,
  CreateTeamRoleResponseFromJSON,
  CreateTeamRoleResponseToJSON,
  DeleteLiveClipResponse,
  DeleteLiveClipResponseFromJSON,
  DeleteLiveClipResponseToJSON,
  DeleteTeamRoleResponse,
  DeleteTeamRoleResponseFromJSON,
  DeleteTeamRoleResponseToJSON,
  GetAssigneeResponse,
  GetAssigneeResponseFromJSON,
  GetAssigneeResponseToJSON,
  GetTeamAlertRoutingResponse,
  GetTeamAlertRoutingResponseFromJSON,
  GetTeamAlertRoutingResponseToJSON,
  GetTeamMemberGovernanceResponse,
  GetTeamMemberGovernanceResponseFromJSON,
  GetTeamMemberGovernanceResponseToJSON,
  GetTeamMemberResponse,
  GetTeamMemberResponseFromJSON,
  GetTeamMemberResponseToJSON,
  GetTeamResponse,
  GetTeamResponseFromJSON,
  GetTeamResponseToJSON,
  GetTeamRoleResponse,
  GetTeamRoleResponseFromJSON,
  GetTeamRoleResponseToJSON,
  GetTeamSecurityResponse,
  GetTeamSecurityResponseFromJSON,
  GetTeamSecurityResponseToJSON,
  ListTeamInvitesResponse,
  ListTeamInvitesResponseFromJSON,
  ListTeamInvitesResponseToJSON,
  ListTeamMembersResponse,
  ListTeamMembersResponseFromJSON,
  ListTeamMembersResponseToJSON,
  ListTeamRolesResponse,
  ListTeamRolesResponseFromJSON,
  ListTeamRolesResponseToJSON,
  ListTeamStoresResponse,
  ListTeamStoresResponseFromJSON,
  ListTeamStoresResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  TeamMemberStoreResponse,
  TeamMemberStoreResponseFromJSON,
  TeamMemberStoreResponseToJSON,
  TokenObject,
  TokenObjectFromJSON,
  TokenObjectToJSON,
  UpdateTeamAlertRoutingRequest,
  UpdateTeamAlertRoutingRequestFromJSON,
  UpdateTeamAlertRoutingRequestToJSON,
  UpdateTeamAlertRoutingResponse,
  UpdateTeamAlertRoutingResponseFromJSON,
  UpdateTeamAlertRoutingResponseToJSON,
  UpdateTeamMemberGovernanceRequest,
  UpdateTeamMemberGovernanceRequestFromJSON,
  UpdateTeamMemberGovernanceRequestToJSON,
  UpdateTeamMemberStoreRequest,
  UpdateTeamMemberStoreRequestFromJSON,
  UpdateTeamMemberStoreRequestToJSON,
  UpdateTeamRequest,
  UpdateTeamRequestFromJSON,
  UpdateTeamRequestToJSON,
  UpdateTeamRoleRequest,
  UpdateTeamRoleRequestFromJSON,
  UpdateTeamRoleRequestToJSON,
  UpdateTeamSecurityRequest,
  UpdateTeamSecurityRequestFromJSON,
  UpdateTeamSecurityRequestToJSON,
} from '../models/index.ts';

export interface CreateTeamAcceptRequest {
  tokenObject: TokenObject;
}

export interface CreateTeamInviteOperationRequest {
  createTeamInviteRequest: CreateTeamInviteRequest;
}

export interface CreateTeamInvite2OperationRequest {
  createTeamInvite2Request: CreateTeamInvite2Request;
}

export interface CreateTeamMemberStoreOperationRequest {
  id: string;
  createTeamMemberStoreRequest: CreateTeamMemberStoreRequest;
}

export interface CreateTeamRevokeOperationRequest {
  createTeamRevokeRequest: CreateTeamRevokeRequest;
}

export interface CreateTeamRoleOperationRequest {
  createTeamRoleRequest: CreateTeamRoleRequest;
}

export interface DeleteTeamMemberStoreRequest {
  id: string;
  store: string;
}

export interface DeleteTeamRoleRequest {
  id: string;
}

export interface GetTeamAlertRoutingRequest {
  storefrontId?: string;
}

export interface GetTeamMemberRequest {
  id: string;
}

export interface GetTeamMemberGovernanceRequest {
  id: string;
}

export interface GetTeamMemberStoreRequest {
  id: string;
  store: string;
}

export interface GetTeamRoleRequest {
  id: string;
}

export interface ListTeamInvitesRequest {
  store?: string;
  status?: ListTeamInvitesStatusEnum;
  sort?: ListTeamInvitesSortEnum;
  q?: string;
  page?: number;
  pageSize?: number;
}

export interface ListTeamMembersRequest {
  store?: string;
  role?: string;
  permission?: string;
  status?: ListTeamMembersStatusEnum;
  lastActive?: ListTeamMembersLastActiveEnum;
  sort?: ListTeamMembersSortEnum;
  q?: string;
  page?: number;
  pageSize?: number;
}

export interface ListTeamRolesRequest {
  page?: number;
  pageSize?: number;
}

export interface UpdateTeamOperationRequest {
  memberId: string;
  updateTeamRequest: UpdateTeamRequest;
}

export interface UpdateTeamAlertRoutingOperationRequest {
  updateTeamAlertRoutingRequest: UpdateTeamAlertRoutingRequest;
}

export interface UpdateTeamMemberGovernanceOperationRequest {
  id: string;
  updateTeamMemberGovernanceRequest: UpdateTeamMemberGovernanceRequest;
}

export interface UpdateTeamMemberStoreOperationRequest {
  id: string;
  store: string;
  updateTeamMemberStoreRequest: UpdateTeamMemberStoreRequest;
}

export interface UpdateTeamRoleOperationRequest {
  id: string;
  updateTeamRoleRequest: UpdateTeamRoleRequest;
}

export interface UpdateTeamSecurityOperationRequest {
  updateTeamSecurityRequest: UpdateTeamSecurityRequest;
}

export class TeamApi extends runtime.BaseAPI {

  /**
   * Accept a team invitation by the raw token from its link.
   */
  async createTeamAcceptRaw(requestParameters: CreateTeamAcceptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTeamAcceptResponse>> {
    if (requestParameters.tokenObject === null || requestParameters.tokenObject === undefined) {
      throw new runtime.RequiredError('tokenObject','Required parameter requestParameters.tokenObject was null or undefined when calling createTeamAccept.');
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
      path: `/v1/team/accept`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: TokenObjectToJSON(requestParameters.tokenObject),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTeamAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Accept a team invitation by the raw token from its link.
   */
  async createTeamAccept(requestParameters: CreateTeamAcceptRequest, initOverrides?: RequestInit): Promise<CreateTeamAcceptResponse> {
    const response = await this.createTeamAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Invite someone to one or more stores, each with its permissions; returns the one-time accept URL.
   */
  async createTeamInviteRaw(requestParameters: CreateTeamInviteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTeamInviteResponse>> {
    if (requestParameters.createTeamInviteRequest === null || requestParameters.createTeamInviteRequest === undefined) {
      throw new runtime.RequiredError('createTeamInviteRequest','Required parameter requestParameters.createTeamInviteRequest was null or undefined when calling createTeamInvite.');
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
      path: `/v1/team/invites`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTeamInviteRequestToJSON(requestParameters.createTeamInviteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTeamInviteResponseFromJSON(jsonValue));
  }

  /**
   * Invite someone to one or more stores, each with its permissions; returns the one-time accept URL.
   */
  async createTeamInvite(requestParameters: CreateTeamInviteOperationRequest, initOverrides?: RequestInit): Promise<CreateTeamInviteResponse> {
    const response = await this.createTeamInviteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Issue a team invitation; returns the one-time accept URL (nothing is emailed).
   */
  async createTeamInvite2Raw(requestParameters: CreateTeamInvite2OperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTeamInvite2Response>> {
    if (requestParameters.createTeamInvite2Request === null || requestParameters.createTeamInvite2Request === undefined) {
      throw new runtime.RequiredError('createTeamInvite2Request','Required parameter requestParameters.createTeamInvite2Request was null or undefined when calling createTeamInvite2.');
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
      path: `/v1/team/invite`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTeamInvite2RequestToJSON(requestParameters.createTeamInvite2Request),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTeamInvite2ResponseFromJSON(jsonValue));
  }

  /**
   * Issue a team invitation; returns the one-time accept URL (nothing is emailed).
   */
  async createTeamInvite2(requestParameters: CreateTeamInvite2OperationRequest, initOverrides?: RequestInit): Promise<CreateTeamInvite2Response> {
    const response = await this.createTeamInvite2Raw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Leave every team this user is currently a member of.
   */
  async createTeamLeaveRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTeamLeaveResponse>> {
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
      path: `/v1/team/leave`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTeamLeaveResponseFromJSON(jsonValue));
  }

  /**
   * Leave every team this user is currently a member of.
   */
  async createTeamLeave(initOverrides?: RequestInit): Promise<CreateTeamLeaveResponse> {
    const response = await this.createTeamLeaveRaw(initOverrides);
    return await response.value();
  }

  /**
   * Add a team member to a store with its permissions.
   */
  async createTeamMemberStoreRaw(requestParameters: CreateTeamMemberStoreOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TeamMemberStoreResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTeamMemberStore.');
    }

    if (requestParameters.createTeamMemberStoreRequest === null || requestParameters.createTeamMemberStoreRequest === undefined) {
      throw new runtime.RequiredError('createTeamMemberStoreRequest','Required parameter requestParameters.createTeamMemberStoreRequest was null or undefined when calling createTeamMemberStore.');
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
      path: `/v1/team/members/{id}/stores`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTeamMemberStoreRequestToJSON(requestParameters.createTeamMemberStoreRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TeamMemberStoreResponseFromJSON(jsonValue));
  }

  /**
   * Add a team member to a store with its permissions.
   */
  async createTeamMemberStore(requestParameters: CreateTeamMemberStoreOperationRequest, initOverrides?: RequestInit): Promise<TeamMemberStoreResponse> {
    const response = await this.createTeamMemberStoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revoke a pending invite OR an active team member.
   */
  async createTeamRevokeRaw(requestParameters: CreateTeamRevokeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTeamRevokeResponse>> {
    if (requestParameters.createTeamRevokeRequest === null || requestParameters.createTeamRevokeRequest === undefined) {
      throw new runtime.RequiredError('createTeamRevokeRequest','Required parameter requestParameters.createTeamRevokeRequest was null or undefined when calling createTeamRevoke.');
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
      path: `/v1/team/revoke`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTeamRevokeRequestToJSON(requestParameters.createTeamRevokeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTeamRevokeResponseFromJSON(jsonValue));
  }

  /**
   * Revoke a pending invite OR an active team member.
   */
  async createTeamRevoke(requestParameters: CreateTeamRevokeOperationRequest, initOverrides?: RequestInit): Promise<CreateTeamRevokeResponse> {
    const response = await this.createTeamRevokeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save a custom team role: a name and the store permissions it holds.
   */
  async createTeamRoleRaw(requestParameters: CreateTeamRoleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTeamRoleResponse>> {
    if (requestParameters.createTeamRoleRequest === null || requestParameters.createTeamRoleRequest === undefined) {
      throw new runtime.RequiredError('createTeamRoleRequest','Required parameter requestParameters.createTeamRoleRequest was null or undefined when calling createTeamRole.');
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
      path: `/v1/team/roles`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTeamRoleRequestToJSON(requestParameters.createTeamRoleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTeamRoleResponseFromJSON(jsonValue));
  }

  /**
   * Save a custom team role: a name and the store permissions it holds.
   */
  async createTeamRole(requestParameters: CreateTeamRoleOperationRequest, initOverrides?: RequestInit): Promise<CreateTeamRoleResponse> {
    const response = await this.createTeamRoleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a team member from one store (their other stores stay).
   */
  async deleteTeamMemberStoreRaw(requestParameters: DeleteTeamMemberStoreRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteTeamMemberStore.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling deleteTeamMemberStore.');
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
      path: `/v1/team/members/{id}/stores/{store}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Remove a team member from one store (their other stores stay).
   */
  async deleteTeamMemberStore(requestParameters: DeleteTeamMemberStoreRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteTeamMemberStoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a saved team role; grants following it keep what they hold, as custom grants.
   */
  async deleteTeamRoleRaw(requestParameters: DeleteTeamRoleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteTeamRoleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteTeamRole.');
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
      path: `/v1/team/roles/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteTeamRoleResponseFromJSON(jsonValue));
  }

  /**
   * Delete a saved team role; grants following it keep what they hold, as custom grants.
   */
  async deleteTeamRole(requestParameters: DeleteTeamRoleRequest, initOverrides?: RequestInit): Promise<DeleteTeamRoleResponse> {
    const response = await this.deleteTeamRoleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The teammates work can be assigned to (active seats; isMe marks yours).
   */
  async getAssigneeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetAssigneeResponse>> {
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
      path: `/v1/assignees`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetAssigneeResponseFromJSON(jsonValue));
  }

  /**
   * The teammates work can be assigned to (active seats; isMe marks yours).
   */
  async getAssignee(initOverrides?: RequestInit): Promise<GetAssigneeResponse> {
    const response = await this.getAssigneeRaw(initOverrides);
    return await response.value();
  }

  /**
   * List pending team invitations + active members.
   */
  async getTeamRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTeamResponse>> {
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
      path: `/v1/team`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTeamResponseFromJSON(jsonValue));
  }

  /**
   * List pending team invitations + active members.
   */
  async getTeam(initOverrides?: RequestInit): Promise<GetTeamResponse> {
    const response = await this.getTeamRaw(initOverrides);
    return await response.value();
  }

  /**
   * Who gets each alert group of a store: the owner, routed teammates, and the teammates\' channels.
   */
  async getTeamAlertRoutingRaw(requestParameters: GetTeamAlertRoutingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTeamAlertRoutingResponse>> {
    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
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
      path: `/v1/team/alert-routing`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTeamAlertRoutingResponseFromJSON(jsonValue));
  }

  /**
   * Who gets each alert group of a store: the owner, routed teammates, and the teammates\' channels.
   */
  async getTeamAlertRouting(requestParameters: GetTeamAlertRoutingRequest = {}, initOverrides?: RequestInit): Promise<GetTeamAlertRoutingResponse> {
    const response = await this.getTeamAlertRoutingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One team member: added, last active and the stores they staff.
   */
  async getTeamMemberRaw(requestParameters: GetTeamMemberRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTeamMemberResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTeamMember.');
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
      path: `/v1/team/members/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTeamMemberResponseFromJSON(jsonValue));
  }

  /**
   * One team member: added, last active and the stores they staff.
   */
  async getTeamMember(requestParameters: GetTeamMemberRequest, initOverrides?: RequestInit): Promise<GetTeamMemberResponse> {
    const response = await this.getTeamMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A teammate\'s access window (end date) and working hours.
   */
  async getTeamMemberGovernanceRaw(requestParameters: GetTeamMemberGovernanceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTeamMemberGovernanceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTeamMemberGovernance.');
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
      path: `/v1/team/members/{id}/governance`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTeamMemberGovernanceResponseFromJSON(jsonValue));
  }

  /**
   * A teammate\'s access window (end date) and working hours.
   */
  async getTeamMemberGovernance(requestParameters: GetTeamMemberGovernanceRequest, initOverrides?: RequestInit): Promise<GetTeamMemberGovernanceResponse> {
    const response = await this.getTeamMemberGovernanceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A member\'s permissions and limits in one store (`all` = all current and future stores).
   */
  async getTeamMemberStoreRaw(requestParameters: GetTeamMemberStoreRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TeamMemberStoreResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTeamMemberStore.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling getTeamMemberStore.');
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
      path: `/v1/team/members/{id}/stores/{store}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TeamMemberStoreResponseFromJSON(jsonValue));
  }

  /**
   * A member\'s permissions and limits in one store (`all` = all current and future stores).
   */
  async getTeamMemberStore(requestParameters: GetTeamMemberStoreRequest, initOverrides?: RequestInit): Promise<TeamMemberStoreResponse> {
    const response = await this.getTeamMemberStoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One saved team role with the store grants following it.
   */
  async getTeamRoleRaw(requestParameters: GetTeamRoleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTeamRoleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTeamRole.');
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
      path: `/v1/team/roles/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTeamRoleResponseFromJSON(jsonValue));
  }

  /**
   * One saved team role with the store grants following it.
   */
  async getTeamRole(requestParameters: GetTeamRoleRequest, initOverrides?: RequestInit): Promise<GetTeamRoleResponse> {
    const response = await this.getTeamRoleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The team\'s two-step sign-in rule, with which teammates have a second factor.
   */
  async getTeamSecurityRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTeamSecurityResponse>> {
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
      path: `/v1/team/security`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTeamSecurityResponseFromJSON(jsonValue));
  }

  /**
   * The team\'s two-step sign-in rule, with which teammates have a second factor.
   */
  async getTeamSecurity(initOverrides?: RequestInit): Promise<GetTeamSecurityResponse> {
    const response = await this.getTeamSecurityRaw(initOverrides);
    return await response.value();
  }

  /**
   * List team invitations with the stores each adds the person to.
   */
  async listTeamInvitesRaw(requestParameters: ListTeamInvitesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTeamInvitesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.store !== undefined) {
      queryParameters['store'] = requestParameters.store;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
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
      path: `/v1/team/invites`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTeamInvitesResponseFromJSON(jsonValue));
  }

  /**
   * List team invitations with the stores each adds the person to.
   */
  async listTeamInvites(requestParameters: ListTeamInvitesRequest = {}, initOverrides?: RequestInit): Promise<ListTeamInvitesResponse> {
    const response = await this.listTeamInvitesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List team members with the stores each staffs (search, store, preset, permission, status, last active).
   */
  async listTeamMembersRaw(requestParameters: ListTeamMembersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTeamMembersResponse>> {
    const queryParameters: any = {};

    if (requestParameters.store !== undefined) {
      queryParameters['store'] = requestParameters.store;
    }

    if (requestParameters.role !== undefined) {
      queryParameters['role'] = requestParameters.role;
    }

    if (requestParameters.permission !== undefined) {
      queryParameters['permission'] = requestParameters.permission;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.lastActive !== undefined) {
      queryParameters['lastActive'] = requestParameters.lastActive;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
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
      path: `/v1/team/members`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTeamMembersResponseFromJSON(jsonValue));
  }

  /**
   * List team members with the stores each staffs (search, store, preset, permission, status, last active).
   */
  async listTeamMembers(requestParameters: ListTeamMembersRequest = {}, initOverrides?: RequestInit): Promise<ListTeamMembersResponse> {
    const response = await this.listTeamMembersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the saved custom team roles, each with how many store grants follow it.
   */
  async listTeamRolesRaw(requestParameters: ListTeamRolesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTeamRolesResponse>> {
    const queryParameters: any = {};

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
      path: `/v1/team/roles`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTeamRolesResponseFromJSON(jsonValue));
  }

  /**
   * List the saved custom team roles, each with how many store grants follow it.
   */
  async listTeamRoles(requestParameters: ListTeamRolesRequest = {}, initOverrides?: RequestInit): Promise<ListTeamRolesResponse> {
    const response = await this.listTeamRolesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The stores whose team you may see, invite to and manage.
   */
  async listTeamStoresRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTeamStoresResponse>> {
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
      path: `/v1/team/stores`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTeamStoresResponseFromJSON(jsonValue));
  }

  /**
   * The stores whose team you may see, invite to and manage.
   */
  async listTeamStores(initOverrides?: RequestInit): Promise<ListTeamStoresResponse> {
    const response = await this.listTeamStoresRaw(initOverrides);
    return await response.value();
  }

  /**
   * Update a team member\'s scopes (owner only).
   */
  async updateTeamRaw(requestParameters: UpdateTeamOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.memberId === null || requestParameters.memberId === undefined) {
      throw new runtime.RequiredError('memberId','Required parameter requestParameters.memberId was null or undefined when calling updateTeam.');
    }

    if (requestParameters.updateTeamRequest === null || requestParameters.updateTeamRequest === undefined) {
      throw new runtime.RequiredError('updateTeamRequest','Required parameter requestParameters.updateTeamRequest was null or undefined when calling updateTeam.');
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
      path: `/v1/team/{memberId}`.replace(`{${"memberId"}}`, encodeURIComponent(String(requestParameters.memberId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateTeamRequestToJSON(requestParameters.updateTeamRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Update a team member\'s scopes (owner only).
   */
  async updateTeam(requestParameters: UpdateTeamOperationRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.updateTeamRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set who gets one alert group\'s alerts in a store (teammates, the owner, channels).
   */
  async updateTeamAlertRoutingRaw(requestParameters: UpdateTeamAlertRoutingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateTeamAlertRoutingResponse>> {
    if (requestParameters.updateTeamAlertRoutingRequest === null || requestParameters.updateTeamAlertRoutingRequest === undefined) {
      throw new runtime.RequiredError('updateTeamAlertRoutingRequest','Required parameter requestParameters.updateTeamAlertRoutingRequest was null or undefined when calling updateTeamAlertRouting.');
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
      path: `/v1/team/alert-routing`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateTeamAlertRoutingRequestToJSON(requestParameters.updateTeamAlertRoutingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateTeamAlertRoutingResponseFromJSON(jsonValue));
  }

  /**
   * Set who gets one alert group\'s alerts in a store (teammates, the owner, channels).
   */
  async updateTeamAlertRouting(requestParameters: UpdateTeamAlertRoutingOperationRequest, initOverrides?: RequestInit): Promise<UpdateTeamAlertRoutingResponse> {
    const response = await this.updateTeamAlertRoutingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set or clear a teammate\'s access window (end date) and working hours.
   */
  async updateTeamMemberGovernanceRaw(requestParameters: UpdateTeamMemberGovernanceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTeamMemberGovernanceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateTeamMemberGovernance.');
    }

    if (requestParameters.updateTeamMemberGovernanceRequest === null || requestParameters.updateTeamMemberGovernanceRequest === undefined) {
      throw new runtime.RequiredError('updateTeamMemberGovernanceRequest','Required parameter requestParameters.updateTeamMemberGovernanceRequest was null or undefined when calling updateTeamMemberGovernance.');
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
      path: `/v1/team/members/{id}/governance`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateTeamMemberGovernanceRequestToJSON(requestParameters.updateTeamMemberGovernanceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTeamMemberGovernanceResponseFromJSON(jsonValue));
  }

  /**
   * Set or clear a teammate\'s access window (end date) and working hours.
   */
  async updateTeamMemberGovernance(requestParameters: UpdateTeamMemberGovernanceOperationRequest, initOverrides?: RequestInit): Promise<GetTeamMemberGovernanceResponse> {
    const response = await this.updateTeamMemberGovernanceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a member\'s permissions and limits in one store.
   */
  async updateTeamMemberStoreRaw(requestParameters: UpdateTeamMemberStoreOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TeamMemberStoreResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateTeamMemberStore.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling updateTeamMemberStore.');
    }

    if (requestParameters.updateTeamMemberStoreRequest === null || requestParameters.updateTeamMemberStoreRequest === undefined) {
      throw new runtime.RequiredError('updateTeamMemberStoreRequest','Required parameter requestParameters.updateTeamMemberStoreRequest was null or undefined when calling updateTeamMemberStore.');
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
      path: `/v1/team/members/{id}/stores/{store}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateTeamMemberStoreRequestToJSON(requestParameters.updateTeamMemberStoreRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TeamMemberStoreResponseFromJSON(jsonValue));
  }

  /**
   * Set a member\'s permissions and limits in one store.
   */
  async updateTeamMemberStore(requestParameters: UpdateTeamMemberStoreOperationRequest, initOverrides?: RequestInit): Promise<TeamMemberStoreResponse> {
    const response = await this.updateTeamMemberStoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a saved team role; a permission change reaches every store grant following it.
   */
  async updateTeamRoleRaw(requestParameters: UpdateTeamRoleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTeamRoleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateTeamRole.');
    }

    if (requestParameters.updateTeamRoleRequest === null || requestParameters.updateTeamRoleRequest === undefined) {
      throw new runtime.RequiredError('updateTeamRoleRequest','Required parameter requestParameters.updateTeamRoleRequest was null or undefined when calling updateTeamRole.');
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
      path: `/v1/team/roles/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateTeamRoleRequestToJSON(requestParameters.updateTeamRoleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTeamRoleResponseFromJSON(jsonValue));
  }

  /**
   * Change a saved team role; a permission change reaches every store grant following it.
   */
  async updateTeamRole(requestParameters: UpdateTeamRoleOperationRequest, initOverrides?: RequestInit): Promise<CreateTeamRoleResponse> {
    const response = await this.updateTeamRoleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Require (or stop requiring) two-step sign-in of every teammate.
   */
  async updateTeamSecurityRaw(requestParameters: UpdateTeamSecurityOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTeamSecurityResponse>> {
    if (requestParameters.updateTeamSecurityRequest === null || requestParameters.updateTeamSecurityRequest === undefined) {
      throw new runtime.RequiredError('updateTeamSecurityRequest','Required parameter requestParameters.updateTeamSecurityRequest was null or undefined when calling updateTeamSecurity.');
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
      path: `/v1/team/security`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateTeamSecurityRequestToJSON(requestParameters.updateTeamSecurityRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTeamSecurityResponseFromJSON(jsonValue));
  }

  /**
   * Require (or stop requiring) two-step sign-in of every teammate.
   */
  async updateTeamSecurity(requestParameters: UpdateTeamSecurityOperationRequest, initOverrides?: RequestInit): Promise<GetTeamSecurityResponse> {
    const response = await this.updateTeamSecurityRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListTeamInvitesStatusEnum {
  All = 'all',
  Expired = 'expired',
  Pending = 'pending',
  Accepted = 'accepted',
  Revoked = 'revoked'
}
export enum ListTeamInvitesSortEnum {
  Email = 'email',
  Expires = 'expires',
  Newest = 'newest',
  Oldest = 'oldest'
}
export enum ListTeamMembersStatusEnum {
  Active = 'active',
  NoStores = 'no_stores'
}
export enum ListTeamMembersLastActiveEnum {
  Never = 'never',
  _7d = '7d',
  _30d = '30d',
  _90d = '90d',
  Over90d = 'over_90d'
}
export enum ListTeamMembersSortEnum {
  Name = 'name',
  Added = 'added',
  LastActive = 'last_active'
}
