import * as runtime from '../runtime.ts';
import {
  CreateSaleBulkDeleteRequest,
  CreateSaleBulkDeleteRequestFromJSON,
  CreateSaleBulkDeleteRequestToJSON,
  CreateSaleBulkDeleteResponse,
  CreateSaleBulkDeleteResponseFromJSON,
  CreateSaleBulkDeleteResponseToJSON,
  ListSalesResponse,
  ListSalesResponseFromJSON,
  ListSalesResponseToJSON,
} from '../models/index.ts';

export interface CreateSaleBulkDeleteOperationRequest {
  createSaleBulkDeleteRequest: CreateSaleBulkDeleteRequest;
}

export interface ListSalesRequest {
  page?: number;
  limit?: number;
}

export class SalesApi extends runtime.BaseAPI {

  /**
   * Bulk soft-delete sales rows.
   */
  async createSaleBulkDeleteRaw(requestParameters: CreateSaleBulkDeleteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSaleBulkDeleteResponse>> {
    if (requestParameters.createSaleBulkDeleteRequest === null || requestParameters.createSaleBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createSaleBulkDeleteRequest','Required parameter requestParameters.createSaleBulkDeleteRequest was null or undefined when calling createSaleBulkDelete.');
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
      path: `/v1/sales/bulk-delete`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSaleBulkDeleteRequestToJSON(requestParameters.createSaleBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSaleBulkDeleteResponseFromJSON(jsonValue));
  }

  /**
   * Bulk soft-delete sales rows.
   */
  async createSaleBulkDelete(requestParameters: CreateSaleBulkDeleteOperationRequest, initOverrides?: RequestInit): Promise<CreateSaleBulkDeleteResponse> {
    const response = await this.createSaleBulkDeleteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List sales (each unique sale event).
   */
  async listSalesRaw(requestParameters: ListSalesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSalesResponse>> {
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
      path: `/v1/sales`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSalesResponseFromJSON(jsonValue));
  }

  /**
   * List sales (each unique sale event).
   */
  async listSales(requestParameters: ListSalesRequest = {}, initOverrides?: RequestInit): Promise<ListSalesResponse> {
    const response = await this.listSalesRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
