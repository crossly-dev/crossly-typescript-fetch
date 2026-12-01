import * as runtime from '../runtime.ts';
import {
  CreateWorldExperienceHttpDomainRequest,
  CreateWorldExperienceHttpDomainRequestFromJSON,
  CreateWorldExperienceHttpDomainRequestToJSON,
  CreateWorldExperienceHttpDomainResponse,
  CreateWorldExperienceHttpDomainResponseFromJSON,
  CreateWorldExperienceHttpDomainResponseToJSON,
  DeleteSpatialSceneGrantResponse,
  DeleteSpatialSceneGrantResponseFromJSON,
  DeleteSpatialSceneGrantResponseToJSON,
  GetWorldExperienceHttpResponse,
  GetWorldExperienceHttpResponseFromJSON,
  GetWorldExperienceHttpResponseToJSON,
  UpdateWorldExperienceHttpSecretRequest,
  UpdateWorldExperienceHttpSecretRequestFromJSON,
  UpdateWorldExperienceHttpSecretRequestToJSON,
  UpdateWorldExperienceHttpSecretResponse,
  UpdateWorldExperienceHttpSecretResponseFromJSON,
  UpdateWorldExperienceHttpSecretResponseToJSON,
} from '../models/index.ts';

export interface CreateWorldExperienceHttpDomainOperationRequest {
  experienceId: string;
  createWorldExperienceHttpDomainRequest?: CreateWorldExperienceHttpDomainRequest;
}

export interface DeleteWorldExperienceHttpDomainRequest {
  experienceId: string;
  domainId: string;
}

export interface DeleteWorldExperienceHttpSecretRequest {
  experienceId: string;
  name: string;
}

export interface GetWorldExperienceHttpRequest {
  experienceId: string;
}

export interface UpdateWorldExperienceHttpSecretOperationRequest {
  experienceId: string;
  name: string;
  updateWorldExperienceHttpSecretRequest?: UpdateWorldExperienceHttpSecretRequest;
}

export class WorldsHttpApi extends runtime.BaseAPI {

  /**
   * Declare a domain server scripts may call (example.com or *.example.com). It is reviewed by a person before it works.
   */
  async createWorldExperienceHttpDomainRaw(requestParameters: CreateWorldExperienceHttpDomainOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceHttpDomainResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceHttpDomain.');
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
      path: `/v1/worlds/experiences/{experienceId}/http/domains`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceHttpDomainRequestToJSON(requestParameters.createWorldExperienceHttpDomainRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceHttpDomainResponseFromJSON(jsonValue));
  }

  /**
   * Declare a domain server scripts may call (example.com or *.example.com). It is reviewed by a person before it works.
   */
  async createWorldExperienceHttpDomain(requestParameters: CreateWorldExperienceHttpDomainOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceHttpDomainResponse> {
    const response = await this.createWorldExperienceHttpDomainRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a domain: scripts lose access at once.
   */
  async deleteWorldExperienceHttpDomainRaw(requestParameters: DeleteWorldExperienceHttpDomainRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceHttpDomain.');
    }

    if (requestParameters.domainId === null || requestParameters.domainId === undefined) {
      throw new runtime.RequiredError('domainId','Required parameter requestParameters.domainId was null or undefined when calling deleteWorldExperienceHttpDomain.');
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
      path: `/v1/worlds/experiences/{experienceId}/http/domains/{domainId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"domainId"}}`, encodeURIComponent(String(requestParameters.domainId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Remove a domain: scripts lose access at once.
   */
  async deleteWorldExperienceHttpDomain(requestParameters: DeleteWorldExperienceHttpDomainRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteWorldExperienceHttpDomainRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a secret.
   */
  async deleteWorldExperienceHttpSecretRaw(requestParameters: DeleteWorldExperienceHttpSecretRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceHttpSecret.');
    }

    if (requestParameters.name === null || requestParameters.name === undefined) {
      throw new runtime.RequiredError('name','Required parameter requestParameters.name was null or undefined when calling deleteWorldExperienceHttpSecret.');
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
      path: `/v1/worlds/experiences/{experienceId}/http/secrets/{name}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"name"}}`, encodeURIComponent(String(requestParameters.name))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Delete a secret.
   */
  async deleteWorldExperienceHttpSecret(requestParameters: DeleteWorldExperienceHttpSecretRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteWorldExperienceHttpSecretRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Http settings: declared domains with their review state, secret names (never values), limits and rules.
   */
  async getWorldExperienceHttpRaw(requestParameters: GetWorldExperienceHttpRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceHttpResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceHttp.');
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
      path: `/v1/worlds/experiences/{experienceId}/http`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceHttpResponseFromJSON(jsonValue));
  }

  /**
   * Http settings: declared domains with their review state, secret names (never values), limits and rules.
   */
  async getWorldExperienceHttp(requestParameters: GetWorldExperienceHttpRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceHttpResponse> {
    const response = await this.getWorldExperienceHttpRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a secret (UPPER_SNAKE name). Scripts reference it as Http.secret(\"NAME\"); the value is never returned.
   */
  async updateWorldExperienceHttpSecretRaw(requestParameters: UpdateWorldExperienceHttpSecretOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceHttpSecretResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceHttpSecret.');
    }

    if (requestParameters.name === null || requestParameters.name === undefined) {
      throw new runtime.RequiredError('name','Required parameter requestParameters.name was null or undefined when calling updateWorldExperienceHttpSecret.');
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
      path: `/v1/worlds/experiences/{experienceId}/http/secrets/{name}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"name"}}`, encodeURIComponent(String(requestParameters.name))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceHttpSecretRequestToJSON(requestParameters.updateWorldExperienceHttpSecretRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceHttpSecretResponseFromJSON(jsonValue));
  }

  /**
   * Set a secret (UPPER_SNAKE name). Scripts reference it as Http.secret(\"NAME\"); the value is never returned.
   */
  async updateWorldExperienceHttpSecret(requestParameters: UpdateWorldExperienceHttpSecretOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceHttpSecretResponse> {
    const response = await this.updateWorldExperienceHttpSecretRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
