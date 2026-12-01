import * as runtime from '../runtime.ts';
import {
  CreateInboxConversationBulkResponse,
  CreateInboxConversationBulkResponseFromJSON,
  CreateInboxConversationBulkResponseToJSON,
  CreateSandboxResetResponse,
  CreateSandboxResetResponseFromJSON,
  CreateSandboxResetResponseToJSON,
  CreateSandboxSimulateInventoryRequest,
  CreateSandboxSimulateInventoryRequestFromJSON,
  CreateSandboxSimulateInventoryRequestToJSON,
  CreateSandboxSimulateListingSoldOutRequest,
  CreateSandboxSimulateListingSoldOutRequestFromJSON,
  CreateSandboxSimulateListingSoldOutRequestToJSON,
  CreateSandboxSimulateListingSoldOutResponse,
  CreateSandboxSimulateListingSoldOutResponseFromJSON,
  CreateSandboxSimulateListingSoldOutResponseToJSON,
  CreateSandboxSimulateOrderAddressRequest,
  CreateSandboxSimulateOrderAddressRequestFromJSON,
  CreateSandboxSimulateOrderAddressRequestToJSON,
  CreateSandboxSimulateOrderAddressResponse,
  CreateSandboxSimulateOrderAddressResponseFromJSON,
  CreateSandboxSimulateOrderAddressResponseToJSON,
  CreateSandboxSimulateOrderCancelledRequest,
  CreateSandboxSimulateOrderCancelledRequestFromJSON,
  CreateSandboxSimulateOrderCancelledRequestToJSON,
  CreateSandboxSimulateOrderCancelledResponse,
  CreateSandboxSimulateOrderCancelledResponseFromJSON,
  CreateSandboxSimulateOrderCancelledResponseToJSON,
  CreateSandboxSimulateOrderDeliveredResponse,
  CreateSandboxSimulateOrderDeliveredResponseFromJSON,
  CreateSandboxSimulateOrderDeliveredResponseToJSON,
  CreateSandboxSimulateOrderRequest,
  CreateSandboxSimulateOrderRequestFromJSON,
  CreateSandboxSimulateOrderRequestToJSON,
  CreateSandboxSimulateOrderResponse,
  CreateSandboxSimulateOrderResponseFromJSON,
  CreateSandboxSimulateOrderResponseToJSON,
  CreateSandboxSimulateRefundRequest,
  CreateSandboxSimulateRefundRequestFromJSON,
  CreateSandboxSimulateRefundRequestToJSON,
  CreateSandboxSimulateRefundResponse,
  CreateSandboxSimulateRefundResponseFromJSON,
  CreateSandboxSimulateRefundResponseToJSON,
  GetSandboxResponse,
  GetSandboxResponseFromJSON,
  GetSandboxResponseToJSON,
  ListSandboxEventsResponse,
  ListSandboxEventsResponseFromJSON,
  ListSandboxEventsResponseToJSON,
} from '../models/index.ts';

export interface CreateSandboxSimulateInventoryOperationRequest {
  createSandboxSimulateInventoryRequest: CreateSandboxSimulateInventoryRequest;
}

export interface CreateSandboxSimulateListingSoldOutOperationRequest {
  createSandboxSimulateListingSoldOutRequest: CreateSandboxSimulateListingSoldOutRequest;
}

export interface CreateSandboxSimulateOrderOperationRequest {
  createSandboxSimulateOrderRequest: CreateSandboxSimulateOrderRequest;
}

export interface CreateSandboxSimulateOrderAddressOperationRequest {
  createSandboxSimulateOrderAddressRequest: CreateSandboxSimulateOrderAddressRequest;
}

export interface CreateSandboxSimulateOrderCancelledOperationRequest {
  createSandboxSimulateOrderCancelledRequest: CreateSandboxSimulateOrderCancelledRequest;
}

export interface CreateSandboxSimulateOrderDeliveredRequest {
  createSandboxSimulateOrderCancelledRequest: CreateSandboxSimulateOrderCancelledRequest;
}

export interface CreateSandboxSimulateRefundOperationRequest {
  createSandboxSimulateRefundRequest: CreateSandboxSimulateRefundRequest;
}

export interface ListSandboxEventsRequest {
  limit?: number;
}

export class SandboxApi extends runtime.BaseAPI {

  /**
   * Restore the sandbox seller to its seed. Your grant and webhook subscriptions are kept.
   */
  async createSandboxResetRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSandboxResetResponse>> {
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
      path: `/v1/sandbox/reset`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSandboxResetResponseFromJSON(jsonValue));
  }

  /**
   * Restore the sandbox seller to its seed. Your grant and webhook subscriptions are kept.
   */
  async createSandboxReset(initOverrides?: RequestInit): Promise<CreateSandboxResetResponse> {
    const response = await this.createSandboxResetRaw(initOverrides);
    return await response.value();
  }

  /**
   * Change stock (set, increase or decrease); the new quantity is pushed to every channel.
   */
  async createSandboxSimulateInventoryRaw(requestParameters: CreateSandboxSimulateInventoryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInboxConversationBulkResponse>> {
    if (requestParameters.createSandboxSimulateInventoryRequest === null || requestParameters.createSandboxSimulateInventoryRequest === undefined) {
      throw new runtime.RequiredError('createSandboxSimulateInventoryRequest','Required parameter requestParameters.createSandboxSimulateInventoryRequest was null or undefined when calling createSandboxSimulateInventory.');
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
      path: `/v1/sandbox/simulate/inventory`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSandboxSimulateInventoryRequestToJSON(requestParameters.createSandboxSimulateInventoryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInboxConversationBulkResponseFromJSON(jsonValue));
  }

  /**
   * Change stock (set, increase or decrease); the new quantity is pushed to every channel.
   */
  async createSandboxSimulateInventory(requestParameters: CreateSandboxSimulateInventoryOperationRequest, initOverrides?: RequestInit): Promise<CreateInboxConversationBulkResponse> {
    const response = await this.createSandboxSimulateInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A listing sells out on a marketplace with no order (stock moves, other channels delist).
   */
  async createSandboxSimulateListingSoldOutRaw(requestParameters: CreateSandboxSimulateListingSoldOutOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSandboxSimulateListingSoldOutResponse>> {
    if (requestParameters.createSandboxSimulateListingSoldOutRequest === null || requestParameters.createSandboxSimulateListingSoldOutRequest === undefined) {
      throw new runtime.RequiredError('createSandboxSimulateListingSoldOutRequest','Required parameter requestParameters.createSandboxSimulateListingSoldOutRequest was null or undefined when calling createSandboxSimulateListingSoldOut.');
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
      path: `/v1/sandbox/simulate/listing.sold_out`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSandboxSimulateListingSoldOutRequestToJSON(requestParameters.createSandboxSimulateListingSoldOutRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSandboxSimulateListingSoldOutResponseFromJSON(jsonValue));
  }

  /**
   * A listing sells out on a marketplace with no order (stock moves, other channels delist).
   */
  async createSandboxSimulateListingSoldOut(requestParameters: CreateSandboxSimulateListingSoldOutOperationRequest, initOverrides?: RequestInit): Promise<CreateSandboxSimulateListingSoldOutResponse> {
    const response = await this.createSandboxSimulateListingSoldOutRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Simulate a sale through the real sale pipeline (order.created, sale.detected, stock and cross-channel updates).
   */
  async createSandboxSimulateOrderRaw(requestParameters: CreateSandboxSimulateOrderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSandboxSimulateOrderResponse>> {
    if (requestParameters.createSandboxSimulateOrderRequest === null || requestParameters.createSandboxSimulateOrderRequest === undefined) {
      throw new runtime.RequiredError('createSandboxSimulateOrderRequest','Required parameter requestParameters.createSandboxSimulateOrderRequest was null or undefined when calling createSandboxSimulateOrder.');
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
      path: `/v1/sandbox/simulate/order`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSandboxSimulateOrderRequestToJSON(requestParameters.createSandboxSimulateOrderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSandboxSimulateOrderResponseFromJSON(jsonValue));
  }

  /**
   * Simulate a sale through the real sale pipeline (order.created, sale.detected, stock and cross-channel updates).
   */
  async createSandboxSimulateOrder(requestParameters: CreateSandboxSimulateOrderOperationRequest, initOverrides?: RequestInit): Promise<CreateSandboxSimulateOrderResponse> {
    const response = await this.createSandboxSimulateOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The buyer address of an order simulated with address \"delayed\" arrives now (order.address_available).
   */
  async createSandboxSimulateOrderAddressRaw(requestParameters: CreateSandboxSimulateOrderAddressOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSandboxSimulateOrderAddressResponse>> {
    if (requestParameters.createSandboxSimulateOrderAddressRequest === null || requestParameters.createSandboxSimulateOrderAddressRequest === undefined) {
      throw new runtime.RequiredError('createSandboxSimulateOrderAddressRequest','Required parameter requestParameters.createSandboxSimulateOrderAddressRequest was null or undefined when calling createSandboxSimulateOrderAddress.');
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
      path: `/v1/sandbox/simulate/order.address`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSandboxSimulateOrderAddressRequestToJSON(requestParameters.createSandboxSimulateOrderAddressRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSandboxSimulateOrderAddressResponseFromJSON(jsonValue));
  }

  /**
   * The buyer address of an order simulated with address \"delayed\" arrives now (order.address_available).
   */
  async createSandboxSimulateOrderAddress(requestParameters: CreateSandboxSimulateOrderAddressOperationRequest, initOverrides?: RequestInit): Promise<CreateSandboxSimulateOrderAddressResponse> {
    const response = await this.createSandboxSimulateOrderAddressRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The buyer or the marketplace cancels an order (order.cancelled).
   */
  async createSandboxSimulateOrderCancelledRaw(requestParameters: CreateSandboxSimulateOrderCancelledOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSandboxSimulateOrderCancelledResponse>> {
    if (requestParameters.createSandboxSimulateOrderCancelledRequest === null || requestParameters.createSandboxSimulateOrderCancelledRequest === undefined) {
      throw new runtime.RequiredError('createSandboxSimulateOrderCancelledRequest','Required parameter requestParameters.createSandboxSimulateOrderCancelledRequest was null or undefined when calling createSandboxSimulateOrderCancelled.');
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
      path: `/v1/sandbox/simulate/order.cancelled`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSandboxSimulateOrderCancelledRequestToJSON(requestParameters.createSandboxSimulateOrderCancelledRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSandboxSimulateOrderCancelledResponseFromJSON(jsonValue));
  }

  /**
   * The buyer or the marketplace cancels an order (order.cancelled).
   */
  async createSandboxSimulateOrderCancelled(requestParameters: CreateSandboxSimulateOrderCancelledOperationRequest, initOverrides?: RequestInit): Promise<CreateSandboxSimulateOrderCancelledResponse> {
    const response = await this.createSandboxSimulateOrderCancelledRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The carrier delivers a shipped order (order.delivered).
   */
  async createSandboxSimulateOrderDeliveredRaw(requestParameters: CreateSandboxSimulateOrderDeliveredRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSandboxSimulateOrderDeliveredResponse>> {
    if (requestParameters.createSandboxSimulateOrderCancelledRequest === null || requestParameters.createSandboxSimulateOrderCancelledRequest === undefined) {
      throw new runtime.RequiredError('createSandboxSimulateOrderCancelledRequest','Required parameter requestParameters.createSandboxSimulateOrderCancelledRequest was null or undefined when calling createSandboxSimulateOrderDelivered.');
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
      path: `/v1/sandbox/simulate/order.delivered`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSandboxSimulateOrderCancelledRequestToJSON(requestParameters.createSandboxSimulateOrderCancelledRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSandboxSimulateOrderDeliveredResponseFromJSON(jsonValue));
  }

  /**
   * The carrier delivers a shipped order (order.delivered).
   */
  async createSandboxSimulateOrderDelivered(requestParameters: CreateSandboxSimulateOrderDeliveredRequest, initOverrides?: RequestInit): Promise<CreateSandboxSimulateOrderDeliveredResponse> {
    const response = await this.createSandboxSimulateOrderDeliveredRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Refund an order in full or in part (refund.issued).
   */
  async createSandboxSimulateRefundRaw(requestParameters: CreateSandboxSimulateRefundOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSandboxSimulateRefundResponse>> {
    if (requestParameters.createSandboxSimulateRefundRequest === null || requestParameters.createSandboxSimulateRefundRequest === undefined) {
      throw new runtime.RequiredError('createSandboxSimulateRefundRequest','Required parameter requestParameters.createSandboxSimulateRefundRequest was null or undefined when calling createSandboxSimulateRefund.');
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
      path: `/v1/sandbox/simulate/refund`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSandboxSimulateRefundRequestToJSON(requestParameters.createSandboxSimulateRefundRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSandboxSimulateRefundResponseFromJSON(jsonValue));
  }

  /**
   * Refund an order in full or in part (refund.issued).
   */
  async createSandboxSimulateRefund(requestParameters: CreateSandboxSimulateRefundOperationRequest, initOverrides?: RequestInit): Promise<CreateSandboxSimulateRefundResponse> {
    const response = await this.createSandboxSimulateRefundRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The sandbox seller this token acts on, its simulated channels and the failure modes.
   */
  async getSandboxRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSandboxResponse>> {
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
      path: `/v1/sandbox`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSandboxResponseFromJSON(jsonValue));
  }

  /**
   * The sandbox seller this token acts on, its simulated channels and the failure modes.
   */
  async getSandbox(initOverrides?: RequestInit): Promise<GetSandboxResponse> {
    const response = await this.getSandboxRaw(initOverrides);
    return await response.value();
  }

  /**
   * The simulated marketplaces\' call log: verb, channel, outcome, latency.
   */
  async listSandboxEventsRaw(requestParameters: ListSandboxEventsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSandboxEventsResponse>> {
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
      path: `/v1/sandbox/events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSandboxEventsResponseFromJSON(jsonValue));
  }

  /**
   * The simulated marketplaces\' call log: verb, channel, outcome, latency.
   */
  async listSandboxEvents(requestParameters: ListSandboxEventsRequest = {}, initOverrides?: RequestInit): Promise<ListSandboxEventsResponse> {
    const response = await this.listSandboxEventsRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
