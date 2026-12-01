import * as runtime from '../runtime.ts';
import {
  CreateWorldExperiencePlacePackageRequest,
  CreateWorldExperiencePlacePackageRequestFromJSON,
  CreateWorldExperiencePlacePackageRequestToJSON,
  CreateWorldExperiencePlacePackageResponse,
  CreateWorldExperiencePlacePackageResponseFromJSON,
  CreateWorldExperiencePlacePackageResponseToJSON,
  CreateWorldExperiencePlacePackageUpdateRequest,
  CreateWorldExperiencePlacePackageUpdateRequestFromJSON,
  CreateWorldExperiencePlacePackageUpdateRequestToJSON,
  CreateWorldExperiencePlacePackageUpdateResponse,
  CreateWorldExperiencePlacePackageUpdateResponseFromJSON,
  CreateWorldExperiencePlacePackageUpdateResponseToJSON,
  CreateWorldPackageRequest,
  CreateWorldPackageRequestFromJSON,
  CreateWorldPackageRequestToJSON,
  CreateWorldPackageToolboxRequest,
  CreateWorldPackageToolboxRequestFromJSON,
  CreateWorldPackageToolboxRequestToJSON,
  CreateWorldPackageToolboxResponse,
  CreateWorldPackageToolboxResponseFromJSON,
  CreateWorldPackageToolboxResponseToJSON,
  CreateWorldPackageVersionRequest,
  CreateWorldPackageVersionRequestFromJSON,
  CreateWorldPackageVersionRequestToJSON,
  CreateWorldPackageVersionResponse,
  CreateWorldPackageVersionResponseFromJSON,
  CreateWorldPackageVersionResponseToJSON,
  DeleteWorldPackageResponse,
  DeleteWorldPackageResponseFromJSON,
  DeleteWorldPackageResponseToJSON,
  GetWorldPackageResponse,
  GetWorldPackageResponseFromJSON,
  GetWorldPackageResponseToJSON,
  GetWorldPackageVersionResponse,
  GetWorldPackageVersionResponseFromJSON,
  GetWorldPackageVersionResponseToJSON,
  ListWorldExperiencePlacePackagesResponse,
  ListWorldExperiencePlacePackagesResponseFromJSON,
  ListWorldExperiencePlacePackagesResponseToJSON,
  ListWorldPackagesResponse,
  ListWorldPackagesResponseFromJSON,
  ListWorldPackagesResponseToJSON,
  UpdateWorldExperiencePlacePackageRequest,
  UpdateWorldExperiencePlacePackageRequestFromJSON,
  UpdateWorldExperiencePlacePackageRequestToJSON,
  UpdateWorldExperiencePlacePackageResponse,
  UpdateWorldExperiencePlacePackageResponseFromJSON,
  UpdateWorldExperiencePlacePackageResponseToJSON,
  UpdateWorldPackageRequest,
  UpdateWorldPackageRequestFromJSON,
  UpdateWorldPackageRequestToJSON,
} from '../models/index.ts';

export interface CreateWorldExperiencePlacePackageOperationRequest {
  experienceId: string;
  placeId: string;
  createWorldExperiencePlacePackageRequest?: CreateWorldExperiencePlacePackageRequest;
}

export interface CreateWorldExperiencePlacePackageUpdateOperationRequest {
  experienceId: string;
  placeId: string;
  nodeId: string;
  createWorldExperiencePlacePackageUpdateRequest?: CreateWorldExperiencePlacePackageUpdateRequest;
}

export interface CreateWorldPackageOperationRequest {
  createWorldPackageRequest?: CreateWorldPackageRequest;
}

export interface CreateWorldPackageToolboxOperationRequest {
  packageId: string;
  createWorldPackageToolboxRequest?: CreateWorldPackageToolboxRequest;
}

export interface CreateWorldPackageVersionOperationRequest {
  packageId: string;
  createWorldPackageVersionRequest?: CreateWorldPackageVersionRequest;
}

export interface DeleteWorldPackageRequest {
  packageId: string;
}

export interface GetWorldPackageRequest {
  packageId: string;
}

export interface GetWorldPackageVersionRequest {
  packageId: string;
  number: string;
}

export interface ListWorldExperiencePlacePackagesRequest {
  experienceId: string;
  placeId: string;
}

export interface ListWorldPackagesRequest {
  archived?: boolean;
}

export interface UpdateWorldExperiencePlacePackageOperationRequest {
  experienceId: string;
  placeId: string;
  nodeId: string;
  updateWorldExperiencePlacePackageRequest?: UpdateWorldExperiencePlacePackageRequest;
}

export interface UpdateWorldPackageOperationRequest {
  packageId: string;
  updateWorldPackageRequest?: UpdateWorldPackageRequest;
}

export class WorldsPackagesApi extends runtime.BaseAPI {

  /**
   * Insert a copy of a package (default: the newest version, auto-update on).
   */
  async createWorldExperiencePlacePackageRaw(requestParameters: CreateWorldExperiencePlacePackageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlacePackageResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlacePackage.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlacePackage.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/packages`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlacePackageRequestToJSON(requestParameters.createWorldExperiencePlacePackageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlacePackageResponseFromJSON(jsonValue));
  }

  /**
   * Insert a copy of a package (default: the newest version, auto-update on).
   */
  async createWorldExperiencePlacePackage(requestParameters: CreateWorldExperiencePlacePackageOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlacePackageResponse> {
    const response = await this.createWorldExperiencePlacePackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update a copy to a version (default newest). A copy edited in the place needs force: true (its edits are replaced).
   */
  async createWorldExperiencePlacePackageUpdateRaw(requestParameters: CreateWorldExperiencePlacePackageUpdateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperiencePlacePackageUpdateResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperiencePlacePackageUpdate.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling createWorldExperiencePlacePackageUpdate.');
    }

    if (requestParameters.nodeId === null || requestParameters.nodeId === undefined) {
      throw new runtime.RequiredError('nodeId','Required parameter requestParameters.nodeId was null or undefined when calling createWorldExperiencePlacePackageUpdate.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/packages/{nodeId}/update`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters.nodeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperiencePlacePackageUpdateRequestToJSON(requestParameters.createWorldExperiencePlacePackageUpdateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperiencePlacePackageUpdateResponseFromJSON(jsonValue));
  }

  /**
   * Update a copy to a version (default newest). A copy edited in the place needs force: true (its edits are replaced).
   */
  async createWorldExperiencePlacePackageUpdate(requestParameters: CreateWorldExperiencePlacePackageUpdateOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperiencePlacePackageUpdateResponse> {
    const response = await this.createWorldExperiencePlacePackageUpdateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a package (v1) from one node (place JSON) or from a node in a place — which then becomes copy v1, auto-updating.
   */
  async createWorldPackageRaw(requestParameters: CreateWorldPackageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPackageResponse>> {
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
      path: `/v1/worlds/packages`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldPackageRequestToJSON(requestParameters.createWorldPackageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPackageResponseFromJSON(jsonValue));
  }

  /**
   * Create a package (v1) from one node (place JSON) or from a node in a place — which then becomes copy v1, auto-updating.
   */
  async createWorldPackage(requestParameters: CreateWorldPackageOperationRequest = {}, initOverrides?: RequestInit): Promise<GetWorldPackageResponse> {
    const response = await this.createWorldPackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the latest version in the Toolbox as an asset of kind package (Toolbox review and pricing rules apply).
   */
  async createWorldPackageToolboxRaw(requestParameters: CreateWorldPackageToolboxOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPackageToolboxResponse>> {
    if (requestParameters.packageId === null || requestParameters.packageId === undefined) {
      throw new runtime.RequiredError('packageId','Required parameter requestParameters.packageId was null or undefined when calling createWorldPackageToolbox.');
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
      path: `/v1/worlds/packages/{packageId}/toolbox`.replace(`{${"packageId"}}`, encodeURIComponent(String(requestParameters.packageId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldPackageToolboxRequestToJSON(requestParameters.createWorldPackageToolboxRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPackageToolboxResponseFromJSON(jsonValue));
  }

  /**
   * List the latest version in the Toolbox as an asset of kind package (Toolbox review and pricing rules apply).
   */
  async createWorldPackageToolbox(requestParameters: CreateWorldPackageToolboxOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldPackageToolboxResponse> {
    const response = await this.createWorldPackageToolboxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish a new version; every auto-updating, unmodified copy in your places is updated through its co-editing session. Returns what happened per place.
   */
  async createWorldPackageVersionRaw(requestParameters: CreateWorldPackageVersionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPackageVersionResponse>> {
    if (requestParameters.packageId === null || requestParameters.packageId === undefined) {
      throw new runtime.RequiredError('packageId','Required parameter requestParameters.packageId was null or undefined when calling createWorldPackageVersion.');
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
      path: `/v1/worlds/packages/{packageId}/versions`.replace(`{${"packageId"}}`, encodeURIComponent(String(requestParameters.packageId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldPackageVersionRequestToJSON(requestParameters.createWorldPackageVersionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPackageVersionResponseFromJSON(jsonValue));
  }

  /**
   * Publish a new version; every auto-updating, unmodified copy in your places is updated through its co-editing session. Returns what happened per place.
   */
  async createWorldPackageVersion(requestParameters: CreateWorldPackageVersionOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldPackageVersionResponse> {
    const response = await this.createWorldPackageVersionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Archive a package. Copies in places keep working; they just stop receiving updates.
   */
  async deleteWorldPackageRaw(requestParameters: DeleteWorldPackageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldPackageResponse>> {
    if (requestParameters.packageId === null || requestParameters.packageId === undefined) {
      throw new runtime.RequiredError('packageId','Required parameter requestParameters.packageId was null or undefined when calling deleteWorldPackage.');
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
      path: `/v1/worlds/packages/{packageId}`.replace(`{${"packageId"}}`, encodeURIComponent(String(requestParameters.packageId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldPackageResponseFromJSON(jsonValue));
  }

  /**
   * Archive a package. Copies in places keep working; they just stop receiving updates.
   */
  async deleteWorldPackage(requestParameters: DeleteWorldPackageRequest, initOverrides?: RequestInit): Promise<DeleteWorldPackageResponse> {
    const response = await this.deleteWorldPackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A package with its versions.
   */
  async getWorldPackageRaw(requestParameters: GetWorldPackageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPackageResponse>> {
    if (requestParameters.packageId === null || requestParameters.packageId === undefined) {
      throw new runtime.RequiredError('packageId','Required parameter requestParameters.packageId was null or undefined when calling getWorldPackage.');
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
      path: `/v1/worlds/packages/{packageId}`.replace(`{${"packageId"}}`, encodeURIComponent(String(requestParameters.packageId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPackageResponseFromJSON(jsonValue));
  }

  /**
   * A package with its versions.
   */
  async getWorldPackage(requestParameters: GetWorldPackageRequest, initOverrides?: RequestInit): Promise<GetWorldPackageResponse> {
    const response = await this.getWorldPackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One version, with its payload (one root node in place JSON).
   */
  async getWorldPackageVersionRaw(requestParameters: GetWorldPackageVersionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPackageVersionResponse>> {
    if (requestParameters.packageId === null || requestParameters.packageId === undefined) {
      throw new runtime.RequiredError('packageId','Required parameter requestParameters.packageId was null or undefined when calling getWorldPackageVersion.');
    }

    if (requestParameters.number === null || requestParameters.number === undefined) {
      throw new runtime.RequiredError('number','Required parameter requestParameters.number was null or undefined when calling getWorldPackageVersion.');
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
      path: `/v1/worlds/packages/{packageId}/versions/{number}`.replace(`{${"packageId"}}`, encodeURIComponent(String(requestParameters.packageId))).replace(`{${"number"}}`, encodeURIComponent(String(requestParameters.number))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPackageVersionResponseFromJSON(jsonValue));
  }

  /**
   * One version, with its payload (one root node in place JSON).
   */
  async getWorldPackageVersion(requestParameters: GetWorldPackageVersionRequest, initOverrides?: RequestInit): Promise<GetWorldPackageVersionResponse> {
    const response = await this.getWorldPackageVersionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Package copies in a place: version, newest version, modified, auto-update.
   */
  async listWorldExperiencePlacePackagesRaw(requestParameters: ListWorldExperiencePlacePackagesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperiencePlacePackagesResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperiencePlacePackages.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling listWorldExperiencePlacePackages.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/packages`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperiencePlacePackagesResponseFromJSON(jsonValue));
  }

  /**
   * Package copies in a place: version, newest version, modified, auto-update.
   */
  async listWorldExperiencePlacePackages(requestParameters: ListWorldExperiencePlacePackagesRequest, initOverrides?: RequestInit): Promise<ListWorldExperiencePlacePackagesResponse> {
    const response = await this.listWorldExperiencePlacePackagesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your package library: reusable models and modules, newest first, with how many places hold copies.
   */
  async listWorldPackagesRaw(requestParameters: ListWorldPackagesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldPackagesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.archived !== undefined) {
      queryParameters['archived'] = requestParameters.archived;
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
      path: `/v1/worlds/packages`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldPackagesResponseFromJSON(jsonValue));
  }

  /**
   * Your package library: reusable models and modules, newest first, with how many places hold copies.
   */
  async listWorldPackages(requestParameters: ListWorldPackagesRequest = {}, initOverrides?: RequestInit): Promise<ListWorldPackagesResponse> {
    const response = await this.listWorldPackagesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn auto-update on or off for one copy.
   */
  async updateWorldExperiencePlacePackageRaw(requestParameters: UpdateWorldExperiencePlacePackageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperiencePlacePackageResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperiencePlacePackage.');
    }

    if (requestParameters.placeId === null || requestParameters.placeId === undefined) {
      throw new runtime.RequiredError('placeId','Required parameter requestParameters.placeId was null or undefined when calling updateWorldExperiencePlacePackage.');
    }

    if (requestParameters.nodeId === null || requestParameters.nodeId === undefined) {
      throw new runtime.RequiredError('nodeId','Required parameter requestParameters.nodeId was null or undefined when calling updateWorldExperiencePlacePackage.');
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
      path: `/v1/worlds/experiences/{experienceId}/places/{placeId}/packages/{nodeId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"placeId"}}`, encodeURIComponent(String(requestParameters.placeId))).replace(`{${"nodeId"}}`, encodeURIComponent(String(requestParameters.nodeId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperiencePlacePackageRequestToJSON(requestParameters.updateWorldExperiencePlacePackageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperiencePlacePackageResponseFromJSON(jsonValue));
  }

  /**
   * Turn auto-update on or off for one copy.
   */
  async updateWorldExperiencePlacePackage(requestParameters: UpdateWorldExperiencePlacePackageOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperiencePlacePackageResponse> {
    const response = await this.updateWorldExperiencePlacePackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename a package or change its description.
   */
  async updateWorldPackageRaw(requestParameters: UpdateWorldPackageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldPackageResponse>> {
    if (requestParameters.packageId === null || requestParameters.packageId === undefined) {
      throw new runtime.RequiredError('packageId','Required parameter requestParameters.packageId was null or undefined when calling updateWorldPackage.');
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
      path: `/v1/worlds/packages/{packageId}`.replace(`{${"packageId"}}`, encodeURIComponent(String(requestParameters.packageId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldPackageRequestToJSON(requestParameters.updateWorldPackageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldPackageResponseFromJSON(jsonValue));
  }

  /**
   * Rename a package or change its description.
   */
  async updateWorldPackage(requestParameters: UpdateWorldPackageOperationRequest, initOverrides?: RequestInit): Promise<DeleteWorldPackageResponse> {
    const response = await this.updateWorldPackageRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
