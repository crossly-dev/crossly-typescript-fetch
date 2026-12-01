import * as runtime from '../runtime.ts';
import {
  CreateBulkBatchIdentifyRequest,
  CreateBulkBatchIdentifyRequestFromJSON,
  CreateBulkBatchIdentifyRequestToJSON,
  CreateBulkBatchIdentifyResponse,
  CreateBulkBatchIdentifyResponseFromJSON,
  CreateBulkBatchIdentifyResponseToJSON,
  CreateBulkBatchItemBulkRequest,
  CreateBulkBatchItemBulkRequestFromJSON,
  CreateBulkBatchItemBulkRequestToJSON,
  CreateBulkBatchItemRequest,
  CreateBulkBatchItemRequestFromJSON,
  CreateBulkBatchItemRequestToJSON,
  CreateBulkBatchItemResponse,
  CreateBulkBatchItemResponseFromJSON,
  CreateBulkBatchItemResponseToJSON,
  CreateBulkBatchPublishRequest,
  CreateBulkBatchPublishRequestFromJSON,
  CreateBulkBatchPublishRequestToJSON,
  CreateBulkBatchPublishResponse,
  CreateBulkBatchPublishResponseFromJSON,
  CreateBulkBatchPublishResponseToJSON,
  GetBulkBatchResponse,
  GetBulkBatchResponseFromJSON,
  GetBulkBatchResponseToJSON,
  ListBulkBatchesItem,
  ListBulkBatchesItemFromJSON,
  ListBulkBatchesItemToJSON,
  ListBulkBatchesResponse,
  ListBulkBatchesResponseFromJSON,
  ListBulkBatchesResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  UpdateBulkBatchItemRequest,
  UpdateBulkBatchItemRequestFromJSON,
  UpdateBulkBatchItemRequestToJSON,
  UpdateBulkBatchRequest,
  UpdateBulkBatchRequestFromJSON,
  UpdateBulkBatchRequestToJSON,
  UpdatedResponse,
  UpdatedResponseFromJSON,
  UpdatedResponseToJSON,
} from '../models/index.ts';

export interface CreateBulkBatchIdentifyOperationRequest {
  id: string;
  createBulkBatchIdentifyRequest?: CreateBulkBatchIdentifyRequest;
}

export interface CreateBulkBatchItemOperationRequest {
  id: string;
  createBulkBatchItemRequest: CreateBulkBatchItemRequest;
}

export interface CreateBulkBatchItemBulkOperationRequest {
  id: string;
  createBulkBatchItemBulkRequest: CreateBulkBatchItemBulkRequest;
}

export interface CreateBulkBatchPublishOperationRequest {
  id: string;
  createBulkBatchPublishRequest?: CreateBulkBatchPublishRequest;
}

export interface DeleteBulkBatchRequest {
  id: string;
}

export interface DeleteBulkBatchItemRequest {
  id: string;
}

export interface GetBulkBatchRequest {
  id: string;
}

export interface ListBulkBatchesRequest {
  limit?: number;
}

export interface UpdateBulkBatchOperationRequest {
  id: string;
  updateBulkBatchRequest: UpdateBulkBatchRequest;
}

export interface UpdateBulkBatchItemOperationRequest {
  id: string;
  updateBulkBatchItemRequest: UpdateBulkBatchItemRequest;
}

export class BulkBatchesApi extends runtime.BaseAPI {

  /**
   * Open an empty capture batch for a preset.
   */
  async createBulkBatchRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBulkBatchesItem>> {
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
      path: `/v1/bulk-batches`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBulkBatchesItemFromJSON(jsonValue));
  }

  /**
   * Open an empty capture batch for a preset.
   */
  async createBulkBatch(initOverrides?: RequestInit): Promise<ListBulkBatchesItem> {
    const response = await this.createBulkBatchRaw(initOverrides);
    return await response.value();
  }

  /**
   * Identify items: match to Crossly Market, Magic List, or auto (by preset). Runs in the background.
   */
  async createBulkBatchIdentifyRaw(requestParameters: CreateBulkBatchIdentifyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBulkBatchIdentifyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBulkBatchIdentify.');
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
      path: `/v1/bulk-batches/{id}/identify`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBulkBatchIdentifyRequestToJSON(requestParameters.createBulkBatchIdentifyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBulkBatchIdentifyResponseFromJSON(jsonValue));
  }

  /**
   * Identify items: match to Crossly Market, Magic List, or auto (by preset). Runs in the background.
   */
  async createBulkBatchIdentify(requestParameters: CreateBulkBatchIdentifyOperationRequest, initOverrides?: RequestInit): Promise<CreateBulkBatchIdentifyResponse> {
    const response = await this.createBulkBatchIdentifyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Append one item (every photo of it, primary first).
   */
  async createBulkBatchItemRaw(requestParameters: CreateBulkBatchItemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBulkBatchItemResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBulkBatchItem.');
    }

    if (requestParameters.createBulkBatchItemRequest === null || requestParameters.createBulkBatchItemRequest === undefined) {
      throw new runtime.RequiredError('createBulkBatchItemRequest','Required parameter requestParameters.createBulkBatchItemRequest was null or undefined when calling createBulkBatchItem.');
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
      path: `/v1/bulk-batches/{id}/items`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBulkBatchItemRequestToJSON(requestParameters.createBulkBatchItemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBulkBatchItemResponseFromJSON(jsonValue));
  }

  /**
   * Append one item (every photo of it, primary first).
   */
  async createBulkBatchItem(requestParameters: CreateBulkBatchItemOperationRequest, initOverrides?: RequestInit): Promise<CreateBulkBatchItemResponse> {
    const response = await this.createBulkBatchItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set price/quantity/condition/status on many items.
   */
  async createBulkBatchItemBulkRaw(requestParameters: CreateBulkBatchItemBulkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdatedResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBulkBatchItemBulk.');
    }

    if (requestParameters.createBulkBatchItemBulkRequest === null || requestParameters.createBulkBatchItemBulkRequest === undefined) {
      throw new runtime.RequiredError('createBulkBatchItemBulkRequest','Required parameter requestParameters.createBulkBatchItemBulkRequest was null or undefined when calling createBulkBatchItemBulk.');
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
      path: `/v1/bulk-batches/{id}/items/bulk`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBulkBatchItemBulkRequestToJSON(requestParameters.createBulkBatchItemBulkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdatedResponseFromJSON(jsonValue));
  }

  /**
   * Set price/quantity/condition/status on many items.
   */
  async createBulkBatchItemBulk(requestParameters: CreateBulkBatchItemBulkOperationRequest, initOverrides?: RequestInit): Promise<UpdatedResponse> {
    const response = await this.createBulkBatchItemBulkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish reviewed items: drafts only (default) or live on destinations; adds quantity to an existing matching listing.
   */
  async createBulkBatchPublishRaw(requestParameters: CreateBulkBatchPublishOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBulkBatchPublishResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBulkBatchPublish.');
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
      path: `/v1/bulk-batches/{id}/publish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBulkBatchPublishRequestToJSON(requestParameters.createBulkBatchPublishRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBulkBatchPublishResponseFromJSON(jsonValue));
  }

  /**
   * Publish reviewed items: drafts only (default) or live on destinations; adds quantity to an existing matching listing.
   */
  async createBulkBatchPublish(requestParameters: CreateBulkBatchPublishOperationRequest, initOverrides?: RequestInit): Promise<CreateBulkBatchPublishResponse> {
    const response = await this.createBulkBatchPublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Discard a batch (listings it produced stay).
   */
  async deleteBulkBatchRaw(requestParameters: DeleteBulkBatchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBulkBatch.');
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
      path: `/v1/bulk-batches/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Discard a batch (listings it produced stay).
   */
  async deleteBulkBatch(requestParameters: DeleteBulkBatchRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteBulkBatchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove one unpublished item.
   */
  async deleteBulkBatchItemRaw(requestParameters: DeleteBulkBatchItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBulkBatchItem.');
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
      path: `/v1/bulk-batches/items/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Remove one unpublished item.
   */
  async deleteBulkBatchItem(requestParameters: DeleteBulkBatchItemRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteBulkBatchItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one bulk batch with its items (capture order) and matched catalog rows.
   */
  async getBulkBatchRaw(requestParameters: GetBulkBatchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBulkBatchResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBulkBatch.');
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
      path: `/v1/bulk-batches/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBulkBatchResponseFromJSON(jsonValue));
  }

  /**
   * Get one bulk batch with its items (capture order) and matched catalog rows.
   */
  async getBulkBatch(requestParameters: GetBulkBatchRequest, initOverrides?: RequestInit): Promise<GetBulkBatchResponse> {
    const response = await this.getBulkBatchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List recent bulk list batches, newest first.
   */
  async listBulkBatchesRaw(requestParameters: ListBulkBatchesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBulkBatchesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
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
      path: `/v1/bulk-batches`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBulkBatchesResponseFromJSON(jsonValue));
  }

  /**
   * List recent bulk list batches, newest first.
   */
  async listBulkBatches(requestParameters: ListBulkBatchesRequest = {}, initOverrides?: RequestInit): Promise<ListBulkBatchesResponse> {
    const response = await this.listBulkBatchesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change batch settings, or set stage \"identify\" when capture is done.
   */
  async updateBulkBatchRaw(requestParameters: UpdateBulkBatchOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBulkBatchesItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBulkBatch.');
    }

    if (requestParameters.updateBulkBatchRequest === null || requestParameters.updateBulkBatchRequest === undefined) {
      throw new runtime.RequiredError('updateBulkBatchRequest','Required parameter requestParameters.updateBulkBatchRequest was null or undefined when calling updateBulkBatch.');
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
      path: `/v1/bulk-batches/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBulkBatchRequestToJSON(requestParameters.updateBulkBatchRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBulkBatchesItemFromJSON(jsonValue));
  }

  /**
   * Change batch settings, or set stage \"identify\" when capture is done.
   */
  async updateBulkBatch(requestParameters: UpdateBulkBatchOperationRequest, initOverrides?: RequestInit): Promise<ListBulkBatchesItem> {
    const response = await this.updateBulkBatchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Correct one item (match, title, price, photos…).
   */
  async updateBulkBatchItemRaw(requestParameters: UpdateBulkBatchItemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBulkBatchItemResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateBulkBatchItem.');
    }

    if (requestParameters.updateBulkBatchItemRequest === null || requestParameters.updateBulkBatchItemRequest === undefined) {
      throw new runtime.RequiredError('updateBulkBatchItemRequest','Required parameter requestParameters.updateBulkBatchItemRequest was null or undefined when calling updateBulkBatchItem.');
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
      path: `/v1/bulk-batches/items/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateBulkBatchItemRequestToJSON(requestParameters.updateBulkBatchItemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBulkBatchItemResponseFromJSON(jsonValue));
  }

  /**
   * Correct one item (match, title, price, photos…).
   */
  async updateBulkBatchItem(requestParameters: UpdateBulkBatchItemOperationRequest, initOverrides?: RequestInit): Promise<CreateBulkBatchItemResponse> {
    const response = await this.updateBulkBatchItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
