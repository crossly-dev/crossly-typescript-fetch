import * as runtime from '../runtime.ts';
import {
  CreateConversationMessageRequest,
  CreateConversationMessageRequestFromJSON,
  CreateConversationMessageRequestToJSON,
  CreateConversationMessageResponse,
  CreateConversationMessageResponseFromJSON,
  CreateConversationMessageResponseToJSON,
  ListConversationMessagesResponse,
  ListConversationMessagesResponseFromJSON,
  ListConversationMessagesResponseToJSON,
  ListConversationsResponse,
  ListConversationsResponseFromJSON,
  ListConversationsResponseToJSON,
} from '../models/index.ts';

export interface CreateConversationMessageOperationRequest {
  id: string;
  createConversationMessageRequest: CreateConversationMessageRequest;
}

export interface ListConversationMessagesRequest {
  id: string;
  page?: number;
  limit?: number;
  since?: Date;
}

export interface ListConversationsRequest {
  page?: number;
  limit?: number;
  orderId?: string;
  listingId?: string;
  platform?: string;
  updatedSince?: Date;
  search?: string;
}

export class ConversationsApi extends runtime.BaseAPI {

  /**
   * Reply to the buyer, on the marketplace the conversation is on (Crossly marketplace: straight into the thread). The message is in the thread at once with deliveryStatus \'sending\'; it settles to \'sent\' or \'failed\'. reply_not_supported when the thread cannot take a reply (a no-reply sender, a platform with no reply wire).
   */
  async createConversationMessageRaw(requestParameters: CreateConversationMessageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateConversationMessageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createConversationMessage.');
    }

    if (requestParameters.createConversationMessageRequest === null || requestParameters.createConversationMessageRequest === undefined) {
      throw new runtime.RequiredError('createConversationMessageRequest','Required parameter requestParameters.createConversationMessageRequest was null or undefined when calling createConversationMessage.');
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
      path: `/v1/conversations/{id}/messages`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateConversationMessageRequestToJSON(requestParameters.createConversationMessageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateConversationMessageResponseFromJSON(jsonValue));
  }

  /**
   * Reply to the buyer, on the marketplace the conversation is on (Crossly marketplace: straight into the thread). The message is in the thread at once with deliveryStatus \'sending\'; it settles to \'sent\' or \'failed\'. reply_not_supported when the thread cannot take a reply (a no-reply sender, a platform with no reply wire).
   */
  async createConversationMessage(requestParameters: CreateConversationMessageOperationRequest, initOverrides?: RequestInit): Promise<CreateConversationMessageResponse> {
    const response = await this.createConversationMessageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A conversation\'s messages, oldest first. sender is buyer | seller; a reply you sent shows deliveryStatus sending → sent | failed. since (ISO 8601): only messages sent at or after it.
   */
  async listConversationMessagesRaw(requestParameters: ListConversationMessagesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListConversationMessagesResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listConversationMessages.');
    }

    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.since !== undefined) {
      queryParameters['since'] = (requestParameters.since as any).toISOString();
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
      path: `/v1/conversations/{id}/messages`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListConversationMessagesResponseFromJSON(jsonValue));
  }

  /**
   * A conversation\'s messages, oldest first. sender is buyer | seller; a reply you sent shows deliveryStatus sending → sent | failed. since (ISO 8601): only messages sent at or after it.
   */
  async listConversationMessages(requestParameters: ListConversationMessagesRequest, initOverrides?: RequestInit): Promise<ListConversationMessagesResponse> {
    const response = await this.listConversationMessagesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List buyer conversations, newest activity first. orderId: the conversation(s) about that order (same platform, its listing, its buyer). listingId: about that listing. updatedSince (ISO 8601): only threads with activity at or after it, for polling. search: contains-match on the buyer username or the subject (case-insensitive). Pair with the message.received webhook.
   */
  async listConversationsRaw(requestParameters: ListConversationsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListConversationsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.orderId !== undefined) {
      queryParameters['orderId'] = requestParameters.orderId;
    }

    if (requestParameters.listingId !== undefined) {
      queryParameters['listingId'] = requestParameters.listingId;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.updatedSince !== undefined) {
      queryParameters['updatedSince'] = (requestParameters.updatedSince as any).toISOString();
    }

    if (requestParameters.search !== undefined) {
      queryParameters['search'] = requestParameters.search;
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
      path: `/v1/conversations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListConversationsResponseFromJSON(jsonValue));
  }

  /**
   * List buyer conversations, newest activity first. orderId: the conversation(s) about that order (same platform, its listing, its buyer). listingId: about that listing. updatedSince (ISO 8601): only threads with activity at or after it, for polling. search: contains-match on the buyer username or the subject (case-insensitive). Pair with the message.received webhook.
   */
  async listConversations(requestParameters: ListConversationsRequest = {}, initOverrides?: RequestInit): Promise<ListConversationsResponse> {
    const response = await this.listConversationsRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
