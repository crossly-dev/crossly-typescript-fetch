import * as runtime from '../runtime.ts';
import {
  EnabledRequest,
  EnabledRequestFromJSON,
  EnabledRequestToJSON,
  GetWorldExperienceAdReportResponse,
  GetWorldExperienceAdReportResponseFromJSON,
  GetWorldExperienceAdReportResponseToJSON,
  GetWorldExperienceAdResponse,
  GetWorldExperienceAdResponseFromJSON,
  GetWorldExperienceAdResponseToJSON,
  GetWorldExperienceAdSettingResponse,
  GetWorldExperienceAdSettingResponseFromJSON,
  GetWorldExperienceAdSettingResponseToJSON,
} from '../models/index.ts';

export interface GetWorldExperienceAdRequest {
  experienceId: string;
  slots?: number;
}

export interface GetWorldExperienceAdReportRequest {
  experienceId: string;
  days?: number;
}

export interface GetWorldExperienceAdSettingRequest {
  experienceId: string;
}

export interface UpdateWorldExperienceAdSettingRequest {
  experienceId: string;
  enabledRequest?: EnabledRequest;
}

export class WorldsAdsApi extends runtime.BaseAPI {

  /**
   * The ads for a game\'s in-world ad surfaces (parts tagged CrosslyAdSurface), for the token\'s owner: Sponsored Listings labelled \"Ad\", served only to signed-in adults where the game\'s creator turned ads on, never to its team. A click is POST /api/public/shop/ads/click { token }.
   */
  async getWorldExperienceAdRaw(requestParameters: GetWorldExperienceAdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceAdResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceAd.');
    }

    const queryParameters: any = {};

    if (requestParameters.slots !== undefined) {
      queryParameters['slots'] = requestParameters.slots;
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
      path: `/v1/worlds/experiences/{experienceId}/ads`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceAdResponseFromJSON(jsonValue));
  }

  /**
   * The ads for a game\'s in-world ad surfaces (parts tagged CrosslyAdSurface), for the token\'s owner: Sponsored Listings labelled \"Ad\", served only to signed-in adults where the game\'s creator turned ads on, never to its team. A click is POST /api/public/shop/ads/click { token }.
   */
  async getWorldExperienceAd(requestParameters: GetWorldExperienceAdRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceAdResponse> {
    const response = await this.getWorldExperienceAdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * In-game ads over the last N days (default 30, max 90): impressions, clicks, charged clicks, advertiser spend and your earned share, per day.
   */
  async getWorldExperienceAdReportRaw(requestParameters: GetWorldExperienceAdReportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceAdReportResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceAdReport.');
    }

    const queryParameters: any = {};

    if (requestParameters.days !== undefined) {
      queryParameters['days'] = requestParameters.days;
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
      path: `/v1/worlds/experiences/{experienceId}/ads/report`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceAdReportResponseFromJSON(jsonValue));
  }

  /**
   * In-game ads over the last N days (default 30, max 90): impressions, clicks, charged clicks, advertiser spend and your earned share, per day.
   */
  async getWorldExperienceAdReport(requestParameters: GetWorldExperienceAdReportRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceAdReportResponse> {
    const response = await this.getWorldExperienceAdReportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whether this game shows in-game ads (opt-in, default off) and the creator\'s share of Crossly\'s ad revenue in force.
   */
  async getWorldExperienceAdSettingRaw(requestParameters: GetWorldExperienceAdSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceAdSettingResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceAdSetting.');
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
      path: `/v1/worlds/experiences/{experienceId}/ad-settings`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceAdSettingResponseFromJSON(jsonValue));
  }

  /**
   * Whether this game shows in-game ads (opt-in, default off) and the creator\'s share of Crossly\'s ad revenue in force.
   */
  async getWorldExperienceAdSetting(requestParameters: GetWorldExperienceAdSettingRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceAdSettingResponse> {
    const response = await this.getWorldExperienceAdSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn in-game ads on or off for this game. Ads fill the game\'s ad surfaces (parts tagged CrosslyAdSurface); nothing shows until it has one.
   */
  async updateWorldExperienceAdSettingRaw(requestParameters: UpdateWorldExperienceAdSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceAdSettingResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceAdSetting.');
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
      path: `/v1/worlds/experiences/{experienceId}/ad-settings`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: EnabledRequestToJSON(requestParameters.enabledRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceAdSettingResponseFromJSON(jsonValue));
  }

  /**
   * Turn in-game ads on or off for this game. Ads fill the game\'s ad surfaces (parts tagged CrosslyAdSurface); nothing shows until it has one.
   */
  async updateWorldExperienceAdSetting(requestParameters: UpdateWorldExperienceAdSettingRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceAdSettingResponse> {
    const response = await this.updateWorldExperienceAdSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
