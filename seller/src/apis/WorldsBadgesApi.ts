import * as runtime from '../runtime.ts';
import {
  CreateWorldExperienceBadgeRequest,
  CreateWorldExperienceBadgeRequestFromJSON,
  CreateWorldExperienceBadgeRequestToJSON,
  CreateWorldExperienceBadgeResponse,
  CreateWorldExperienceBadgeResponseFromJSON,
  CreateWorldExperienceBadgeResponseToJSON,
  GetWorldBadgeMineResponse,
  GetWorldBadgeMineResponseFromJSON,
  GetWorldBadgeMineResponseToJSON,
  GetWorldExperienceBadgeResponse,
  GetWorldExperienceBadgeResponseFromJSON,
  GetWorldExperienceBadgeResponseToJSON,
  GetWorldGameBadgeResponse,
  GetWorldGameBadgeResponseFromJSON,
  GetWorldGameBadgeResponseToJSON,
  GetWorldPlayerBadgeResponse,
  GetWorldPlayerBadgeResponseFromJSON,
  GetWorldPlayerBadgeResponseToJSON,
  UpdateWorldBadgeProfileRequest,
  UpdateWorldBadgeProfileRequestFromJSON,
  UpdateWorldBadgeProfileRequestToJSON,
  UpdateWorldBadgeProfileResponse,
  UpdateWorldBadgeProfileResponseFromJSON,
  UpdateWorldBadgeProfileResponseToJSON,
  UpdateWorldExperienceBadgeRequest,
  UpdateWorldExperienceBadgeRequestFromJSON,
  UpdateWorldExperienceBadgeRequestToJSON,
} from '../models/index.ts';

export interface CreateWorldExperienceBadgeOperationRequest {
  experienceId: string;
  createWorldExperienceBadgeRequest?: CreateWorldExperienceBadgeRequest;
}

export interface GetWorldExperienceBadgeRequest {
  experienceId: string;
}

export interface GetWorldGameBadgeRequest {
  game: string;
}

export interface GetWorldPlayerBadgeRequest {
  username: string;
}

export interface UpdateWorldBadgeProfileOperationRequest {
  updateWorldBadgeProfileRequest?: UpdateWorldBadgeProfileRequest;
}

export interface UpdateWorldExperienceBadgeOperationRequest {
  experienceId: string;
  badgeId: string;
  updateWorldExperienceBadgeRequest?: UpdateWorldExperienceBadgeRequest;
}

export class WorldsBadgesApi extends runtime.BaseAPI {

  /**
   * Add a badge (at most 100 per game). name 1-50 characters, description up to 1000, iconSha256 = the sha256 a png upload answered (POST /v1/world/interactive/assets, kind png); a new icon is shown once a person approved it.
   */
  async createWorldExperienceBadgeRaw(requestParameters: CreateWorldExperienceBadgeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceBadgeResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceBadge.');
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
      path: `/v1/worlds/experiences/{experienceId}/badges`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceBadgeRequestToJSON(requestParameters.createWorldExperienceBadgeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceBadgeResponseFromJSON(jsonValue));
  }

  /**
   * Add a badge (at most 100 per game). name 1-50 characters, description up to 1000, iconSha256 = the sha256 a png upload answered (POST /v1/world/interactive/assets, kind png); a new icon is shown once a person approved it.
   */
  async createWorldExperienceBadge(requestParameters: CreateWorldExperienceBadgeOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceBadgeResponse> {
    const response = await this.createWorldExperienceBadgeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every game badge you hold, newest first, and whether your person page shows them.
   */
  async getWorldBadgeMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldBadgeMineResponse>> {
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
      path: `/v1/worlds/badges/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldBadgeMineResponseFromJSON(jsonValue));
  }

  /**
   * Every game badge you hold, newest first, and whether your person page shows them.
   */
  async getWorldBadgeMine(initOverrides?: RequestInit): Promise<GetWorldBadgeMineResponse> {
    const response = await this.getWorldBadgeMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * A game\'s badges, oldest first: name, description, icon and its review state, on/off, how many players hold each; plus the player count (the rarity denominator) and the limits. Scripts award them with BadgeService.AwardBadge(player, badgeId).
   */
  async getWorldExperienceBadgeRaw(requestParameters: GetWorldExperienceBadgeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceBadgeResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceBadge.');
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
      path: `/v1/worlds/experiences/{experienceId}/badges`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceBadgeResponseFromJSON(jsonValue));
  }

  /**
   * A game\'s badges, oldest first: name, description, icon and its review state, on/off, how many players hold each; plus the player count (the rarity denominator) and the limits. Scripts award them with BadgeService.AwardBadge(player, badgeId).
   */
  async getWorldExperienceBadge(requestParameters: GetWorldExperienceBadgeRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceBadgeResponse> {
    const response = await this.getWorldExperienceBadgeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A Crossly Carnival game\'s badges as players see them: name, description, approved icon, how many hold it, rarity (% of the game\'s players) and, for you, when you earned it. :game is a Worlds experience id or key.
   */
  async getWorldGameBadgeRaw(requestParameters: GetWorldGameBadgeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldGameBadgeResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling getWorldGameBadge.');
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
      path: `/v1/worlds/games/{game}/badges`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldGameBadgeResponseFromJSON(jsonValue));
  }

  /**
   * A Crossly Carnival game\'s badges as players see them: name, description, approved icon, how many hold it, rarity (% of the game\'s players) and, for you, when you earned it. :game is a Worlds experience id or key.
   */
  async getWorldGameBadge(requestParameters: GetWorldGameBadgeRequest, initOverrides?: RequestInit): Promise<GetWorldGameBadgeResponse> {
    const response = await this.getWorldGameBadgeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The game badges a person shows on their person page (only when they switched it on; Mature and non-public games never appear).
   */
  async getWorldPlayerBadgeRaw(requestParameters: GetWorldPlayerBadgeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPlayerBadgeResponse>> {
    if (requestParameters.username === null || requestParameters.username === undefined) {
      throw new runtime.RequiredError('username','Required parameter requestParameters.username was null or undefined when calling getWorldPlayerBadge.');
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
      path: `/v1/worlds/players/{username}/badges`.replace(`{${"username"}}`, encodeURIComponent(String(requestParameters.username))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPlayerBadgeResponseFromJSON(jsonValue));
  }

  /**
   * The game badges a person shows on their person page (only when they switched it on; Mature and non-public games never appear).
   */
  async getWorldPlayerBadge(requestParameters: GetWorldPlayerBadgeRequest, initOverrides?: RequestInit): Promise<GetWorldPlayerBadgeResponse> {
    const response = await this.getWorldPlayerBadgeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Show (or hide) the game badges you hold on your person page. Off by default.
   */
  async updateWorldBadgeProfileRaw(requestParameters: UpdateWorldBadgeProfileOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldBadgeProfileResponse>> {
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
      path: `/v1/worlds/badges/profile`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldBadgeProfileRequestToJSON(requestParameters.updateWorldBadgeProfileRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldBadgeProfileResponseFromJSON(jsonValue));
  }

  /**
   * Show (or hide) the game badges you hold on your person page. Off by default.
   */
  async updateWorldBadgeProfile(requestParameters: UpdateWorldBadgeProfileOperationRequest = {}, initOverrides?: RequestInit): Promise<UpdateWorldBadgeProfileResponse> {
    const response = await this.updateWorldBadgeProfileRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a badge: name, description, icon (null removes it), enabled. Badges are never deleted (players keep what they earned); turn one off to hide it and stop AwardBadge.
   */
  async updateWorldExperienceBadgeRaw(requestParameters: UpdateWorldExperienceBadgeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceBadgeResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceBadge.');
    }

    if (requestParameters.badgeId === null || requestParameters.badgeId === undefined) {
      throw new runtime.RequiredError('badgeId','Required parameter requestParameters.badgeId was null or undefined when calling updateWorldExperienceBadge.');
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
      path: `/v1/worlds/experiences/{experienceId}/badges/{badgeId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"badgeId"}}`, encodeURIComponent(String(requestParameters.badgeId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceBadgeRequestToJSON(requestParameters.updateWorldExperienceBadgeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceBadgeResponseFromJSON(jsonValue));
  }

  /**
   * Edit a badge: name, description, icon (null removes it), enabled. Badges are never deleted (players keep what they earned); turn one off to hide it and stop AwardBadge.
   */
  async updateWorldExperienceBadge(requestParameters: UpdateWorldExperienceBadgeOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceBadgeResponse> {
    const response = await this.updateWorldExperienceBadgeRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
