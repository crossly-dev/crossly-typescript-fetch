import * as runtime from '../runtime.ts';
import {
  CreateWebhookDeliveryRedeliverResponse,
  CreateWebhookDeliveryRedeliverResponseFromJSON,
  CreateWebhookDeliveryRedeliverResponseToJSON,
  CreateWebhookRequest,
  CreateWebhookRequestFromJSON,
  CreateWebhookRequestToJSON,
  CreateWebhookResponse,
  CreateWebhookResponseFromJSON,
  CreateWebhookResponseToJSON,
  CreateWebhookRotateSecretResponse,
  CreateWebhookRotateSecretResponseFromJSON,
  CreateWebhookRotateSecretResponseToJSON,
  CreateWebhookTestRequest,
  CreateWebhookTestRequestFromJSON,
  CreateWebhookTestRequestToJSON,
  CreateWebhookTestResponse,
  CreateWebhookTestResponseFromJSON,
  CreateWebhookTestResponseToJSON,
  GetWebhookDeliveryResponse,
  GetWebhookDeliveryResponseFromJSON,
  GetWebhookDeliveryResponseToJSON,
  ListWebhookDeliveriesResponse,
  ListWebhookDeliveriesResponseFromJSON,
  ListWebhookDeliveriesResponseToJSON,
  ListWebhookEventsResponse,
  ListWebhookEventsResponseFromJSON,
  ListWebhookEventsResponseToJSON,
  ListWebhookTypesResponse,
  ListWebhookTypesResponseFromJSON,
  ListWebhookTypesResponseToJSON,
  ListWebhooksResponse,
  ListWebhooksResponseFromJSON,
  ListWebhooksResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  UpdateWebhookRequest,
  UpdateWebhookRequestFromJSON,
  UpdateWebhookRequestToJSON,
  UpdateWebhookResponse,
  UpdateWebhookResponseFromJSON,
  UpdateWebhookResponseToJSON,
} from '../models/index.ts';

export interface CreateWebhookOperationRequest {
  createWebhookRequest: CreateWebhookRequest;
}

export interface CreateWebhookDeliveryRedeliverRequest {
  id: string;
  deliveryId: string;
}

export interface CreateWebhookRotateSecretRequest {
  id: string;
}

export interface CreateWebhookTestOperationRequest {
  id: string;
  createWebhookTestRequest?: CreateWebhookTestRequest;
}

export interface DeleteWebhookRequest {
  id: string;
}

export interface GetWebhookDeliveryRequest {
  id: string;
  deliveryId: string;
}

export interface ListWebhookDeliveriesRequest {
  id: string;
  status?: ListWebhookDeliveriesStatusEnum;
  limit?: number;
}

export interface UpdateWebhookOperationRequest {
  id: string;
  updateWebhookRequest?: UpdateWebhookRequest;
}

export class WebhooksApi extends runtime.BaseAPI {

  /**
   * Register a webhook of any type (kind: json|slack|discord|teams|telegram|google_chat|mattermost|basecamp|zapier; default json). eventDelivery false = automation only (notify.* steps). Returns the signing secret once (json).
   */
  async createWebhookRaw(requestParameters: CreateWebhookOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWebhookResponse>> {
    if (requestParameters.createWebhookRequest === null || requestParameters.createWebhookRequest === undefined) {
      throw new runtime.RequiredError('createWebhookRequest','Required parameter requestParameters.createWebhookRequest was null or undefined when calling createWebhook.');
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
      path: `/v1/webhooks`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWebhookRequestToJSON(requestParameters.createWebhookRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWebhookResponseFromJSON(jsonValue));
  }

  /**
   * Register a webhook of any type (kind: json|slack|discord|teams|telegram|google_chat|mattermost|basecamp|zapier; default json). eventDelivery false = automation only (notify.* steps). Returns the signing secret once (json).
   */
  async createWebhook(requestParameters: CreateWebhookOperationRequest, initOverrides?: RequestInit): Promise<CreateWebhookResponse> {
    const response = await this.createWebhookRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Redeliver one past delivery: a new delivery (new Crossly-Delivery-Id) of the same event id and payload.
   */
  async createWebhookDeliveryRedeliverRaw(requestParameters: CreateWebhookDeliveryRedeliverRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWebhookDeliveryRedeliverResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWebhookDeliveryRedeliver.');
    }

    if (requestParameters.deliveryId === null || requestParameters.deliveryId === undefined) {
      throw new runtime.RequiredError('deliveryId','Required parameter requestParameters.deliveryId was null or undefined when calling createWebhookDeliveryRedeliver.');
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
      path: `/v1/webhooks/{id}/deliveries/{deliveryId}/redeliver`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"deliveryId"}}`, encodeURIComponent(String(requestParameters.deliveryId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWebhookDeliveryRedeliverResponseFromJSON(jsonValue));
  }

  /**
   * Redeliver one past delivery: a new delivery (new Crossly-Delivery-Id) of the same event id and payload.
   */
  async createWebhookDeliveryRedeliver(requestParameters: CreateWebhookDeliveryRedeliverRequest, initOverrides?: RequestInit): Promise<CreateWebhookDeliveryRedeliverResponse> {
    const response = await this.createWebhookDeliveryRedeliverRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rotate a signed (json) webhook’s signing secret. Returns the new secret once; for 24 h every delivery is signed with the old and the new secret (two v1 values in Crossly-Signature), so you can swap it without missing a delivery.
   */
  async createWebhookRotateSecretRaw(requestParameters: CreateWebhookRotateSecretRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWebhookRotateSecretResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWebhookRotateSecret.');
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
      path: `/v1/webhooks/{id}/rotate-secret`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWebhookRotateSecretResponseFromJSON(jsonValue));
  }

  /**
   * Rotate a signed (json) webhook’s signing secret. Returns the new secret once; for 24 h every delivery is signed with the old and the new secret (two v1 values in Crossly-Signature), so you can swap it without missing a delivery.
   */
  async createWebhookRotateSecret(requestParameters: CreateWebhookRotateSecretRequest, initOverrides?: RequestInit): Promise<CreateWebhookRotateSecretResponse> {
    const response = await this.createWebhookRotateSecretRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Fire a test to one webhook: test.ping (json/zapier) or a test message (chat types), or a sample of any event (body {\"event\":\"order.created\"}, payload marked test: true).
   */
  async createWebhookTestRaw(requestParameters: CreateWebhookTestOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWebhookTestResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWebhookTest.');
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
      path: `/v1/webhooks/{id}/test`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWebhookTestRequestToJSON(requestParameters.createWebhookTestRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWebhookTestResponseFromJSON(jsonValue));
  }

  /**
   * Fire a test to one webhook: test.ping (json/zapier) or a test message (chat types), or a sample of any event (body {\"event\":\"order.created\"}, payload marked test: true).
   */
  async createWebhookTest(requestParameters: CreateWebhookTestOperationRequest, initOverrides?: RequestInit): Promise<CreateWebhookTestResponse> {
    const response = await this.createWebhookTestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a webhook endpoint.
   */
  async deleteWebhookRaw(requestParameters: DeleteWebhookRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWebhook.');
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
      path: `/v1/webhooks/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a webhook endpoint.
   */
  async deleteWebhook(requestParameters: DeleteWebhookRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteWebhookRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one delivery to a webhook: event, status, attempts, the request sent (body and non-secret headers) and the response (HTTP status, body truncated to 2,000 characters, latency).
   */
  async getWebhookDeliveryRaw(requestParameters: GetWebhookDeliveryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWebhookDeliveryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWebhookDelivery.');
    }

    if (requestParameters.deliveryId === null || requestParameters.deliveryId === undefined) {
      throw new runtime.RequiredError('deliveryId','Required parameter requestParameters.deliveryId was null or undefined when calling getWebhookDelivery.');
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
      path: `/v1/webhooks/{id}/deliveries/{deliveryId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"deliveryId"}}`, encodeURIComponent(String(requestParameters.deliveryId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWebhookDeliveryResponseFromJSON(jsonValue));
  }

  /**
   * Get one delivery to a webhook: event, status, attempts, the request sent (body and non-secret headers) and the response (HTTP status, body truncated to 2,000 characters, latency).
   */
  async getWebhookDelivery(requestParameters: GetWebhookDeliveryRequest, initOverrides?: RequestInit): Promise<GetWebhookDeliveryResponse> {
    const response = await this.getWebhookDeliveryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A long-lived text/event-stream. Each event is one `data:` line of JSON: {eventName, eventId, createdAt, payload}. Used by `crossly dev` to forward live events to a local URL without exposing the machine to the internet. Does not replay history — you see what happens from the moment you connect.
   * Stream this account\'s webhook events as they happen (SSE).
   */
  async getWebhookStreamRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<string>> {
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
      path: `/v1/webhooks/stream`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.TextApiResponse(response) as any;
  }

  /**
   * A long-lived text/event-stream. Each event is one `data:` line of JSON: {eventName, eventId, createdAt, payload}. Used by `crossly dev` to forward live events to a local URL without exposing the machine to the internet. Does not replay history — you see what happens from the moment you connect.
   * Stream this account\'s webhook events as they happen (SSE).
   */
  async getWebhookStream(initOverrides?: RequestInit): Promise<string> {
    const response = await this.getWebhookStreamRaw(initOverrides);
    return await response.value();
  }

  /**
   * List deliveries to one webhook (30 days, newest first): event, status, attempts, last HTTP status and error, payload.
   */
  async listWebhookDeliveriesRaw(requestParameters: ListWebhookDeliveriesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWebhookDeliveriesResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listWebhookDeliveries.');
    }

    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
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
      path: `/v1/webhooks/{id}/deliveries`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWebhookDeliveriesResponseFromJSON(jsonValue));
  }

  /**
   * List deliveries to one webhook (30 days, newest first): event, status, attempts, last HTTP status and error, payload.
   */
  async listWebhookDeliveries(requestParameters: ListWebhookDeliveriesRequest, initOverrides?: RequestInit): Promise<ListWebhookDeliveriesResponse> {
    const response = await this.listWebhookDeliveriesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List every webhook event you can subscribe to: id, group (family), label, description, and whether a workflow can start on it.
   */
  async listWebhookEventsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWebhookEventsResponse>> {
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
      path: `/v1/webhooks/events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWebhookEventsResponseFromJSON(jsonValue));
  }

  /**
   * List every webhook event you can subscribe to: id, group (family), label, description, and whether a workflow can start on it.
   */
  async listWebhookEvents(initOverrides?: RequestInit): Promise<ListWebhookEventsResponse> {
    const response = await this.listWebhookEventsRaw(initOverrides);
    return await response.value();
  }

  /**
   * List webhook types (json, slack, discord, teams, telegram, google_chat, mattermost, basecamp, zapier) with their fields and hosts.
   */
  async listWebhookTypesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWebhookTypesResponse>> {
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
      path: `/v1/webhooks/types`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWebhookTypesResponseFromJSON(jsonValue));
  }

  /**
   * List webhook types (json, slack, discord, teams, telegram, google_chat, mattermost, basecamp, zapier) with their fields and hosts.
   */
  async listWebhookTypes(initOverrides?: RequestInit): Promise<ListWebhookTypesResponse> {
    const response = await this.listWebhookTypesRaw(initOverrides);
    return await response.value();
  }

  /**
   * List your webhooks of every type. Optional: q (url, name, label or app), status (healthy|failing|disabled), event, kind, failing=true, page, pageSize.
   */
  async listWebhooksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWebhooksResponse>> {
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
      path: `/v1/webhooks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWebhooksResponseFromJSON(jsonValue));
  }

  /**
   * List your webhooks of every type. Optional: q (url, name, label or app), status (healthy|failing|disabled), event, kind, failing=true, page, pageSize.
   */
  async listWebhooks(initOverrides?: RequestInit): Promise<ListWebhooksResponse> {
    const response = await this.listWebhooksRaw(initOverrides);
    return await response.value();
  }

  /**
   * Edit a webhook: name, description, events, enabled, eventDelivery, and its destination fields (url, botToken, chatId, channel, headers). The type never changes.
   */
  async updateWebhookRaw(requestParameters: UpdateWebhookOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWebhookResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWebhook.');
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
      path: `/v1/webhooks/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWebhookRequestToJSON(requestParameters.updateWebhookRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWebhookResponseFromJSON(jsonValue));
  }

  /**
   * Edit a webhook: name, description, events, enabled, eventDelivery, and its destination fields (url, botToken, chatId, channel, headers). The type never changes.
   */
  async updateWebhook(requestParameters: UpdateWebhookOperationRequest, initOverrides?: RequestInit): Promise<UpdateWebhookResponse> {
    const response = await this.updateWebhookRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListWebhookDeliveriesStatusEnum {
  Pending = 'pending',
  Succeeded = 'succeeded',
  Failed = 'failed'
}
