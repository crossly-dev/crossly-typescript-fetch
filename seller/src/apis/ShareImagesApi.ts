import * as runtime from '../runtime.ts';
import {
  ShareImageResponse,
  ShareImageResponseFromJSON,
  ShareImageResponseToJSON,
} from '../models/index.ts';

export interface GetShareImageDropRequest {
  id: string;
}

export interface GetShareImageEventRequest {
  slug: string;
}

export interface GetShareImageGroupBuyRequest {
  id: string;
}

export interface GetShareImageLiveShowRequest {
  id: string;
}

export class ShareImagesApi extends runtime.BaseAPI {

  /**
   * The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
   */
  async getShareImageDropRaw(requestParameters: GetShareImageDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ShareImageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getShareImageDrop.');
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
      path: `/v1/share-images/drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ShareImageResponseFromJSON(jsonValue));
  }

  /**
   * The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
   */
  async getShareImageDrop(requestParameters: GetShareImageDropRequest, initOverrides?: RequestInit): Promise<ShareImageResponse> {
    const response = await this.getShareImageDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
   */
  async getShareImageEventRaw(requestParameters: GetShareImageEventRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ShareImageResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getShareImageEvent.');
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
      path: `/v1/share-images/events/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ShareImageResponseFromJSON(jsonValue));
  }

  /**
   * The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
   */
  async getShareImageEvent(requestParameters: GetShareImageEventRequest, initOverrides?: RequestInit): Promise<ShareImageResponse> {
    const response = await this.getShareImageEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
   */
  async getShareImageGroupBuyRaw(requestParameters: GetShareImageGroupBuyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ShareImageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getShareImageGroupBuy.');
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
      path: `/v1/share-images/group-buys/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ShareImageResponseFromJSON(jsonValue));
  }

  /**
   * The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
   */
  async getShareImageGroupBuy(requestParameters: GetShareImageGroupBuyRequest, initOverrides?: RequestInit): Promise<ShareImageResponse> {
    const response = await this.getShareImageGroupBuyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
   */
  async getShareImageLiveShowRaw(requestParameters: GetShareImageLiveShowRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ShareImageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getShareImageLiveShow.');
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
      path: `/v1/share-images/live-shows/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ShareImageResponseFromJSON(jsonValue));
  }

  /**
   * The share card (og:image) of one of yours: { kind, imageUrl, pageUrl, bucket, title, description }. The image changes only when its state bucket does (progress in tenths, tier reached, time left, sold out).
   */
  async getShareImageLiveShow(requestParameters: GetShareImageLiveShowRequest, initOverrides?: RequestInit): Promise<ShareImageResponse> {
    const response = await this.getShareImageLiveShowRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
