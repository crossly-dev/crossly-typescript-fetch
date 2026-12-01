import * as runtime from '../runtime.ts';
import {
  GetProfileInsightResponse,
  GetProfileInsightResponseFromJSON,
  GetProfileInsightResponseToJSON,
  GetSellerShareTargetResponse,
  GetSellerShareTargetResponseFromJSON,
  GetSellerShareTargetResponseToJSON,
} from '../models/index.ts';

export interface GetProfileInsightRequest {
  timeframe: GetProfileInsightTimeframeEnum;
}

export interface GetSellerShareTargetRequest {
  handle: string;
}

export class SellerProfilesApi extends runtime.BaseAPI {

  /**
   * Counts only: no viewer, IP or referrer is stored. Bots and your own visits are not views; a link preview is counted by the app that fetched the card. `topRefs` names the profile (\"\"), a stat page (`stat:<key>:<timeframe>`) or a milestone page (`milestone:<key>`).
   * Your seller profile\'s views, share actions and link previews (Discord, X, iMessage…) per day.
   */
  async getProfileInsightRaw(requestParameters: GetProfileInsightRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetProfileInsightResponse>> {
    if (requestParameters.timeframe === null || requestParameters.timeframe === undefined) {
      throw new runtime.RequiredError('timeframe','Required parameter requestParameters.timeframe was null or undefined when calling getProfileInsight.');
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
      path: `/v1/profile/insights/{timeframe}`.replace(`{${"timeframe"}}`, encodeURIComponent(String(requestParameters.timeframe))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetProfileInsightResponseFromJSON(jsonValue));
  }

  /**
   * Counts only: no viewer, IP or referrer is stored. Bots and your own visits are not views; a link preview is counted by the app that fetched the card. `topRefs` names the profile (\"\"), a stat page (`stat:<key>:<timeframe>`) or a milestone page (`milestone:<key>`).
   * Your seller profile\'s views, share actions and link previews (Discord, X, iMessage…) per day.
   */
  async getProfileInsight(requestParameters: GetProfileInsightRequest, initOverrides?: RequestInit): Promise<GetProfileInsightResponse> {
    const response = await this.getProfileInsightRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Only what the seller shows publicly. `text` is the public display text (\"$100k+\"); a rounded or tier stat never carries its real number. `verified` is true only when the number comes from sales Crossly recorded through connected marketplaces. A private or unknown profile is a 404.
   * What a public seller profile can be shared as: its shown stats and earned milestones, each with its share page and card image.
   */
  async getSellerShareTargetRaw(requestParameters: GetSellerShareTargetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSellerShareTargetResponse>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling getSellerShareTarget.');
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
      path: `/v1/sellers/{handle}/share-targets`.replace(`{${"handle"}}`, encodeURIComponent(String(requestParameters.handle))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSellerShareTargetResponseFromJSON(jsonValue));
  }

  /**
   * Only what the seller shows publicly. `text` is the public display text (\"$100k+\"); a rounded or tier stat never carries its real number. `verified` is true only when the number comes from sales Crossly recorded through connected marketplaces. A private or unknown profile is a 404.
   * What a public seller profile can be shared as: its shown stats and earned milestones, each with its share page and card image.
   */
  async getSellerShareTarget(requestParameters: GetSellerShareTargetRequest, initOverrides?: RequestInit): Promise<GetSellerShareTargetResponse> {
    const response = await this.getSellerShareTargetRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetProfileInsightTimeframeEnum {
  _7d = '7d',
  _30d = '30d',
  _90d = '90d',
  _12mo = '12mo'
}
