import * as runtime from '../runtime.ts';
import {
  CreateEmbedKeyRequest,
  CreateEmbedKeyRequestFromJSON,
  CreateEmbedKeyRequestToJSON,
  CreateEmbedKeyResponse,
  CreateEmbedKeyResponseFromJSON,
  CreateEmbedKeyResponseToJSON,
  ListEmbedKeysResponse,
  ListEmbedKeysResponseFromJSON,
  ListEmbedKeysResponseToJSON,
} from '../models/index.ts';

export interface CreateEmbedKeyOperationRequest {
  createEmbedKeyRequest: CreateEmbedKeyRequest;
}

export interface DeleteEmbedKeyRequest {
  id: string;
}

export class EmbedsApi extends runtime.BaseAPI {

  /**
   * Mint a publishable key for a site.
   */
  async createEmbedKeyRaw(requestParameters: CreateEmbedKeyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateEmbedKeyResponse>> {
    if (requestParameters.createEmbedKeyRequest === null || requestParameters.createEmbedKeyRequest === undefined) {
      throw new runtime.RequiredError('createEmbedKeyRequest','Required parameter requestParameters.createEmbedKeyRequest was null or undefined when calling createEmbedKey.');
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
      path: `/v1/embeds/keys`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateEmbedKeyRequestToJSON(requestParameters.createEmbedKeyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateEmbedKeyResponseFromJSON(jsonValue));
  }

  /**
   * Mint a publishable key for a site.
   */
  async createEmbedKey(requestParameters: CreateEmbedKeyOperationRequest, initOverrides?: RequestInit): Promise<CreateEmbedKeyResponse> {
    const response = await this.createEmbedKeyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Takes effect immediately. Any site still using it will show an empty catalog, so replace the key in the page before revoking the old one.
   * Revoke a publishable key.
   */
  async deleteEmbedKeyRaw(requestParameters: DeleteEmbedKeyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteEmbedKey.');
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
      path: `/v1/embeds/keys/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Takes effect immediately. Any site still using it will show an empty catalog, so replace the key in the page before revoking the old one.
   * Revoke a publishable key.
   */
  async deleteEmbedKey(requestParameters: DeleteEmbedKeyRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteEmbedKeyRaw(requestParameters, initOverrides);
  }

  /**
   * Publishable keys are safe to put in a public web page — they can read your own active listings and start a checkout, and nothing else. The key is shown in full because it is not a secret.
   * Your publishable keys.
   */
  async listEmbedKeysRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListEmbedKeysResponse>> {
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
      path: `/v1/embeds/keys`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListEmbedKeysResponseFromJSON(jsonValue));
  }

  /**
   * Publishable keys are safe to put in a public web page — they can read your own active listings and start a checkout, and nothing else. The key is shown in full because it is not a secret.
   * Your publishable keys.
   */
  async listEmbedKeys(initOverrides?: RequestInit): Promise<ListEmbedKeysResponse> {
    const response = await this.listEmbedKeysRaw(initOverrides);
    return await response.value();
  }

}
