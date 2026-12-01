import * as runtime from '../runtime.ts';
import {
  CreateProductSetBulkRequest,
  CreateProductSetBulkRequestFromJSON,
  CreateProductSetBulkRequestToJSON,
  CreateProductSetBulkResponse,
  CreateProductSetBulkResponseFromJSON,
  CreateProductSetBulkResponseToJSON,
  CreateProductSetMemberRequest,
  CreateProductSetMemberRequestFromJSON,
  CreateProductSetMemberRequestToJSON,
  CreateProductSetRequest,
  CreateProductSetRequestFromJSON,
  CreateProductSetRequestToJSON,
  ListProductSetMembersResponse,
  ListProductSetMembersResponseFromJSON,
  ListProductSetMembersResponseToJSON,
  ListProductSetsItem,
  ListProductSetsItemFromJSON,
  ListProductSetsItemToJSON,
  ListProductSetsResponse,
  ListProductSetsResponseFromJSON,
  ListProductSetsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  UpdateProductSetRequest,
  UpdateProductSetRequestFromJSON,
  UpdateProductSetRequestToJSON,
} from '../models/index.ts';

export interface CreateProductSetOperationRequest {
  createProductSetRequest: CreateProductSetRequest;
}

export interface CreateProductSetBulkOperationRequest {
  id: string;
  createProductSetBulkRequest: CreateProductSetBulkRequest;
}

export interface CreateProductSetMemberOperationRequest {
  id: string;
  createProductSetMemberRequest: CreateProductSetMemberRequest;
}

export interface DeleteProductSetRequest {
  id: string;
}

export interface GetProductSetRequest {
  id: string;
}

export interface ListProductSetMembersRequest {
  id: string;
  page?: number;
  limit?: number;
}

export interface UpdateProductSetOperationRequest {
  id: string;
  updateProductSetRequest: UpdateProductSetRequest;
}

export class ProductSetsApi extends runtime.BaseAPI {

  /**
   * Create a product set (filters, explicit picks, or both).
   */
  async createProductSetRaw(requestParameters: CreateProductSetOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListProductSetsItem>> {
    if (requestParameters.createProductSetRequest === null || requestParameters.createProductSetRequest === undefined) {
      throw new runtime.RequiredError('createProductSetRequest','Required parameter requestParameters.createProductSetRequest was null or undefined when calling createProductSet.');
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
      path: `/v1/product-sets`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateProductSetRequestToJSON(requestParameters.createProductSetRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListProductSetsItemFromJSON(jsonValue));
  }

  /**
   * Create a product set (filters, explicit picks, or both).
   */
  async createProductSet(requestParameters: CreateProductSetOperationRequest, initOverrides?: RequestInit): Promise<ListProductSetsItem> {
    const response = await this.createProductSetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Run a bulk action (delist / relist / check-status) against the set\'s current members.
   */
  async createProductSetBulkRaw(requestParameters: CreateProductSetBulkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateProductSetBulkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createProductSetBulk.');
    }

    if (requestParameters.createProductSetBulkRequest === null || requestParameters.createProductSetBulkRequest === undefined) {
      throw new runtime.RequiredError('createProductSetBulkRequest','Required parameter requestParameters.createProductSetBulkRequest was null or undefined when calling createProductSetBulk.');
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
      path: `/v1/product-sets/{id}/bulk`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateProductSetBulkRequestToJSON(requestParameters.createProductSetBulkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateProductSetBulkResponseFromJSON(jsonValue));
  }

  /**
   * Run a bulk action (delist / relist / check-status) against the set\'s current members.
   */
  async createProductSetBulk(requestParameters: CreateProductSetBulkOperationRequest, initOverrides?: RequestInit): Promise<CreateProductSetBulkResponse> {
    const response = await this.createProductSetBulkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add / exclude / remove explicit picks for a set.
   */
  async createProductSetMemberRaw(requestParameters: CreateProductSetMemberOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListProductSetsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createProductSetMember.');
    }

    if (requestParameters.createProductSetMemberRequest === null || requestParameters.createProductSetMemberRequest === undefined) {
      throw new runtime.RequiredError('createProductSetMemberRequest','Required parameter requestParameters.createProductSetMemberRequest was null or undefined when calling createProductSetMember.');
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
      path: `/v1/product-sets/{id}/members`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateProductSetMemberRequestToJSON(requestParameters.createProductSetMemberRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListProductSetsItemFromJSON(jsonValue));
  }

  /**
   * Add / exclude / remove explicit picks for a set.
   */
  async createProductSetMember(requestParameters: CreateProductSetMemberOperationRequest, initOverrides?: RequestInit): Promise<ListProductSetsItem> {
    const response = await this.createProductSetMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a product set (its id is also dropped from any channel exclusion lists).
   */
  async deleteProductSetRaw(requestParameters: DeleteProductSetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteProductSet.');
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
      path: `/v1/product-sets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a product set (its id is also dropped from any channel exclusion lists).
   */
  async deleteProductSet(requestParameters: DeleteProductSetRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteProductSetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one product set (its filters and pick counts).
   */
  async getProductSetRaw(requestParameters: GetProductSetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListProductSetsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getProductSet.');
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
      path: `/v1/product-sets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListProductSetsItemFromJSON(jsonValue));
  }

  /**
   * Get one product set (its filters and pick counts).
   */
  async getProductSet(requestParameters: GetProductSetRequest, initOverrides?: RequestInit): Promise<ListProductSetsItem> {
    const response = await this.getProductSetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Evaluate a set now and return a page of its member listings.
   */
  async listProductSetMembersRaw(requestParameters: ListProductSetMembersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListProductSetMembersResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listProductSetMembers.');
    }

    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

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
      path: `/v1/product-sets/{id}/members`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListProductSetMembersResponseFromJSON(jsonValue));
  }

  /**
   * Evaluate a set now and return a page of its member listings.
   */
  async listProductSetMembers(requestParameters: ListProductSetMembersRequest, initOverrides?: RequestInit): Promise<ListProductSetMembersResponse> {
    const response = await this.listProductSetMembersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List your saved product sets with their live member counts.
   */
  async listProductSetsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListProductSetsResponse>> {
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
      path: `/v1/product-sets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListProductSetsResponseFromJSON(jsonValue));
  }

  /**
   * List your saved product sets with their live member counts.
   */
  async listProductSets(initOverrides?: RequestInit): Promise<ListProductSetsResponse> {
    const response = await this.listProductSetsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Update a set: rename, description, or replace its filters.
   */
  async updateProductSetRaw(requestParameters: UpdateProductSetOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListProductSetsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateProductSet.');
    }

    if (requestParameters.updateProductSetRequest === null || requestParameters.updateProductSetRequest === undefined) {
      throw new runtime.RequiredError('updateProductSetRequest','Required parameter requestParameters.updateProductSetRequest was null or undefined when calling updateProductSet.');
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
      path: `/v1/product-sets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateProductSetRequestToJSON(requestParameters.updateProductSetRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListProductSetsItemFromJSON(jsonValue));
  }

  /**
   * Update a set: rename, description, or replace its filters.
   */
  async updateProductSet(requestParameters: UpdateProductSetOperationRequest, initOverrides?: RequestInit): Promise<ListProductSetsItem> {
    const response = await this.updateProductSetRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
