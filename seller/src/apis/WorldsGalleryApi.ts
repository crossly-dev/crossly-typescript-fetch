import * as runtime from '../runtime.ts';
import {
  CreateSaleBulkDeleteRequest,
  CreateSaleBulkDeleteRequestFromJSON,
  CreateSaleBulkDeleteRequestToJSON,
  CreateWorldExperienceGalleryRequest,
  CreateWorldExperienceGalleryRequestFromJSON,
  CreateWorldExperienceGalleryRequestToJSON,
  CreateWorldExperienceGalleryUploadUrlRequest,
  CreateWorldExperienceGalleryUploadUrlRequestFromJSON,
  CreateWorldExperienceGalleryUploadUrlRequestToJSON,
  CreateWorldExperienceGalleryUploadUrlResponse,
  CreateWorldExperienceGalleryUploadUrlResponseFromJSON,
  CreateWorldExperienceGalleryUploadUrlResponseToJSON,
  DeleteSpatialSceneGrantResponse,
  DeleteSpatialSceneGrantResponseFromJSON,
  DeleteSpatialSceneGrantResponseToJSON,
  GetWorldExperienceGalleryResponse,
  GetWorldExperienceGalleryResponseFromJSON,
  GetWorldExperienceGalleryResponseToJSON,
  UpdateWorldExperienceGalleryRequest,
  UpdateWorldExperienceGalleryRequestFromJSON,
  UpdateWorldExperienceGalleryRequestToJSON,
  UpdateWorldExperienceGalleryRoleRequest,
  UpdateWorldExperienceGalleryRoleRequestFromJSON,
  UpdateWorldExperienceGalleryRoleRequestToJSON,
  UpdateWorldExperienceGalleryRoleResponse,
  UpdateWorldExperienceGalleryRoleResponseFromJSON,
  UpdateWorldExperienceGalleryRoleResponseToJSON,
  UpdateWorldExperienceGalleryTrailerUrlRequest,
  UpdateWorldExperienceGalleryTrailerUrlRequestFromJSON,
  UpdateWorldExperienceGalleryTrailerUrlRequestToJSON,
  WorldExperienceGalleryResponse,
  WorldExperienceGalleryResponseFromJSON,
  WorldExperienceGalleryResponseToJSON,
} from '../models/index.ts';

export interface CreateWorldExperienceGalleryOperationRequest {
  experienceId: string;
  createWorldExperienceGalleryRequest?: CreateWorldExperienceGalleryRequest;
}

export interface CreateWorldExperienceGalleryUploadUrlOperationRequest {
  experienceId: string;
  createWorldExperienceGalleryUploadUrlRequest?: CreateWorldExperienceGalleryUploadUrlRequest;
}

export interface DeleteWorldExperienceGalleryRequest {
  experienceId: string;
  mediaId: string;
}

export interface GetWorldExperienceGalleryRequest {
  experienceId: string;
}

export interface UpdateWorldExperienceGalleryOperationRequest {
  experienceId: string;
  mediaId: string;
  updateWorldExperienceGalleryRequest?: UpdateWorldExperienceGalleryRequest;
}

export interface UpdateWorldExperienceGalleryOrderRequest {
  experienceId: string;
  createSaleBulkDeleteRequest?: CreateSaleBulkDeleteRequest;
}

export interface UpdateWorldExperienceGalleryRoleOperationRequest {
  experienceId: string;
  mediaId: string;
  updateWorldExperienceGalleryRoleRequest?: UpdateWorldExperienceGalleryRoleRequest;
}

export interface UpdateWorldExperienceGalleryTrailerUrlOperationRequest {
  experienceId: string;
  updateWorldExperienceGalleryTrailerUrlRequest?: UpdateWorldExperienceGalleryTrailerUrlRequest;
}

export class WorldsGalleryApi extends runtime.BaseAPI {

  /**
   * Add an uploaded screenshot or video (your own upload\'s publicUrl; a video may carry a poster image). Images are scanned at once; every item waits for a person and shows on the game\'s page once approved.
   */
  async createWorldExperienceGalleryRaw(requestParameters: CreateWorldExperienceGalleryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceGalleryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceGallery.');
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
      path: `/v1/worlds/experiences/{experienceId}/gallery`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceGalleryRequestToJSON(requestParameters.createWorldExperienceGalleryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceGalleryResponseFromJSON(jsonValue));
  }

  /**
   * Add an uploaded screenshot or video (your own upload\'s publicUrl; a video may carry a poster image). Images are scanned at once; every item waits for a person and shows on the game\'s page once approved.
   */
  async createWorldExperienceGallery(requestParameters: CreateWorldExperienceGalleryOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceGalleryResponse> {
    const response = await this.createWorldExperienceGalleryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A presigned upload for a gallery screenshot (JPEG/PNG/WebP/GIF, ≤ 10 MB) or video (MP4/QuickTime/WebM): PUT the file to uploadUrl with the same Content-Type and exact Content-Length, then add publicUrl to the gallery.
   */
  async createWorldExperienceGalleryUploadUrlRaw(requestParameters: CreateWorldExperienceGalleryUploadUrlOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceGalleryUploadUrlResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceGalleryUploadUrl.');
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
      path: `/v1/worlds/experiences/{experienceId}/gallery/upload-url`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceGalleryUploadUrlRequestToJSON(requestParameters.createWorldExperienceGalleryUploadUrlRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceGalleryUploadUrlResponseFromJSON(jsonValue));
  }

  /**
   * A presigned upload for a gallery screenshot (JPEG/PNG/WebP/GIF, ≤ 10 MB) or video (MP4/QuickTime/WebM): PUT the file to uploadUrl with the same Content-Type and exact Content-Length, then add publicUrl to the gallery.
   */
  async createWorldExperienceGalleryUploadUrl(requestParameters: CreateWorldExperienceGalleryUploadUrlOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceGalleryUploadUrlResponse> {
    const response = await this.createWorldExperienceGalleryUploadUrlRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take an item off the game\'s page now.
   */
  async deleteWorldExperienceGalleryRaw(requestParameters: DeleteWorldExperienceGalleryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceGallery.');
    }

    if (requestParameters.mediaId === null || requestParameters.mediaId === undefined) {
      throw new runtime.RequiredError('mediaId','Required parameter requestParameters.mediaId was null or undefined when calling deleteWorldExperienceGallery.');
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
      path: `/v1/worlds/experiences/{experienceId}/gallery/{mediaId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"mediaId"}}`, encodeURIComponent(String(requestParameters.mediaId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Take an item off the game\'s page now.
   */
  async deleteWorldExperienceGallery(requestParameters: DeleteWorldExperienceGalleryRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteWorldExperienceGalleryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The game\'s gallery: every screenshot and video with its review state (pending / approved / rejected with the reviewer\'s note), position and caption, plus the limits.
   */
  async getWorldExperienceGalleryRaw(requestParameters: GetWorldExperienceGalleryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceGalleryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceGallery.');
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
      path: `/v1/worlds/experiences/{experienceId}/gallery`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceGalleryResponseFromJSON(jsonValue));
  }

  /**
   * The game\'s gallery: every screenshot and video with its review state (pending / approved / rejected with the reviewer\'s note), position and caption, plus the limits.
   */
  async getWorldExperienceGallery(requestParameters: GetWorldExperienceGalleryRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceGalleryResponse> {
    const response = await this.getWorldExperienceGalleryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change an item\'s caption (filtered; an approved item with a new caption goes back to review).
   */
  async updateWorldExperienceGalleryRaw(requestParameters: UpdateWorldExperienceGalleryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceGalleryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceGallery.');
    }

    if (requestParameters.mediaId === null || requestParameters.mediaId === undefined) {
      throw new runtime.RequiredError('mediaId','Required parameter requestParameters.mediaId was null or undefined when calling updateWorldExperienceGallery.');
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
      path: `/v1/worlds/experiences/{experienceId}/gallery/{mediaId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"mediaId"}}`, encodeURIComponent(String(requestParameters.mediaId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceGalleryRequestToJSON(requestParameters.updateWorldExperienceGalleryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceGalleryResponseFromJSON(jsonValue));
  }

  /**
   * Change an item\'s caption (filtered; an approved item with a new caption goes back to review).
   */
  async updateWorldExperienceGallery(requestParameters: UpdateWorldExperienceGalleryOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceGalleryResponse> {
    const response = await this.updateWorldExperienceGalleryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the order on the game\'s page: the ids you list first, the rest after in their current order.
   */
  async updateWorldExperienceGalleryOrderRaw(requestParameters: UpdateWorldExperienceGalleryOrderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceGalleryRoleResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceGalleryOrder.');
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
      path: `/v1/worlds/experiences/{experienceId}/gallery/order`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSaleBulkDeleteRequestToJSON(requestParameters.createSaleBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceGalleryRoleResponseFromJSON(jsonValue));
  }

  /**
   * Set the order on the game\'s page: the ids you list first, the rest after in their current order.
   */
  async updateWorldExperienceGalleryOrder(requestParameters: UpdateWorldExperienceGalleryOrderRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceGalleryRoleResponse> {
    const response = await this.updateWorldExperienceGalleryOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make an item the game\'s icon or thumbnail (an image), its trailer (a video), or put it back in the gallery. The previous holder of that role goes back to the gallery.
   */
  async updateWorldExperienceGalleryRoleRaw(requestParameters: UpdateWorldExperienceGalleryRoleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceGalleryRoleResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceGalleryRole.');
    }

    if (requestParameters.mediaId === null || requestParameters.mediaId === undefined) {
      throw new runtime.RequiredError('mediaId','Required parameter requestParameters.mediaId was null or undefined when calling updateWorldExperienceGalleryRole.');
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
      path: `/v1/worlds/experiences/{experienceId}/gallery/{mediaId}/role`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"mediaId"}}`, encodeURIComponent(String(requestParameters.mediaId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceGalleryRoleRequestToJSON(requestParameters.updateWorldExperienceGalleryRoleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceGalleryRoleResponseFromJSON(jsonValue));
  }

  /**
   * Make an item the game\'s icon or thumbnail (an image), its trailer (a video), or put it back in the gallery. The previous holder of that role goes back to the gallery.
   */
  async updateWorldExperienceGalleryRole(requestParameters: UpdateWorldExperienceGalleryRoleOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceGalleryRoleResponse> {
    const response = await this.updateWorldExperienceGalleryRoleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the game\'s trailer to a YouTube or Vimeo video link (https; youtube.com, youtu.be, vimeo.com, player.vimeo.com only; any other host is 400 trailer_host_not_allowed). It waits for a person like any gallery item; the current trailer goes back to the gallery (an uploaded clip) or off the page (a link).
   */
  async updateWorldExperienceGalleryTrailerUrlRaw(requestParameters: UpdateWorldExperienceGalleryTrailerUrlOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceGalleryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceGalleryTrailerUrl.');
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
      path: `/v1/worlds/experiences/{experienceId}/gallery/trailer-url`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceGalleryTrailerUrlRequestToJSON(requestParameters.updateWorldExperienceGalleryTrailerUrlRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceGalleryResponseFromJSON(jsonValue));
  }

  /**
   * Set the game\'s trailer to a YouTube or Vimeo video link (https; youtube.com, youtu.be, vimeo.com, player.vimeo.com only; any other host is 400 trailer_host_not_allowed). It waits for a person like any gallery item; the current trailer goes back to the gallery (an uploaded clip) or off the page (a link).
   */
  async updateWorldExperienceGalleryTrailerUrl(requestParameters: UpdateWorldExperienceGalleryTrailerUrlOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceGalleryResponse> {
    const response = await this.updateWorldExperienceGalleryTrailerUrlRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
