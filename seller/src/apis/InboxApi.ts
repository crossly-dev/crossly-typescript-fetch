import * as runtime from '../runtime.ts';
import {
  BodyRequest,
  BodyRequestFromJSON,
  BodyRequestToJSON,
  CreateFundingInvoiceFileRequest,
  CreateFundingInvoiceFileRequestFromJSON,
  CreateFundingInvoiceFileRequestToJSON,
  CreateInboxAiSuggestRequest,
  CreateInboxAiSuggestRequestFromJSON,
  CreateInboxAiSuggestRequestToJSON,
  CreateInboxAiSuggestResponse,
  CreateInboxAiSuggestResponseFromJSON,
  CreateInboxAiSuggestResponseToJSON,
  CreateInboxCannedResponseRequest,
  CreateInboxCannedResponseRequestFromJSON,
  CreateInboxCannedResponseRequestToJSON,
  CreateInboxCannedResponseResponse,
  CreateInboxCannedResponseResponseFromJSON,
  CreateInboxCannedResponseResponseToJSON,
  CreateInboxConversationBulkAiRespondRequest,
  CreateInboxConversationBulkAiRespondRequestFromJSON,
  CreateInboxConversationBulkAiRespondRequestToJSON,
  CreateInboxConversationBulkAiRespondResponse,
  CreateInboxConversationBulkAiRespondResponseFromJSON,
  CreateInboxConversationBulkAiRespondResponseToJSON,
  CreateInboxConversationBulkRequest,
  CreateInboxConversationBulkRequestFromJSON,
  CreateInboxConversationBulkRequestToJSON,
  CreateInboxConversationBulkResponse,
  CreateInboxConversationBulkResponseFromJSON,
  CreateInboxConversationBulkResponseToJSON,
  CreateInboxConversationOfferActionRequest,
  CreateInboxConversationOfferActionRequestFromJSON,
  CreateInboxConversationOfferActionRequestToJSON,
  CreateInboxMessageTriageResponse,
  CreateInboxMessageTriageResponseFromJSON,
  CreateInboxMessageTriageResponseToJSON,
  CreateInboxOfferRequest,
  CreateInboxOfferRequestFromJSON,
  CreateInboxOfferRequestToJSON,
  CreateInboxOfferResponse,
  CreateInboxOfferResponseFromJSON,
  CreateInboxOfferResponseToJSON,
  CreateInboxReplyResponse,
  CreateInboxReplyResponseFromJSON,
  CreateInboxReplyResponseToJSON,
  CreateInboxSendOfferRequest,
  CreateInboxSendOfferRequestFromJSON,
  CreateInboxSendOfferRequestToJSON,
  CreateInboxSendOfferResponse,
  CreateInboxSendOfferResponseFromJSON,
  CreateInboxSendOfferResponseToJSON,
  CreateVideoRequestAnswerRequest,
  CreateVideoRequestAnswerRequestFromJSON,
  CreateVideoRequestAnswerRequestToJSON,
  CreateVideoRequestAnswerResponse,
  CreateVideoRequestAnswerResponseFromJSON,
  CreateVideoRequestAnswerResponseToJSON,
  CreateVideoRequestDeclineRequest,
  CreateVideoRequestDeclineRequestFromJSON,
  CreateVideoRequestDeclineRequestToJSON,
  CreateVideoRequestUploadUrlResponse,
  CreateVideoRequestUploadUrlResponseFromJSON,
  CreateVideoRequestUploadUrlResponseToJSON,
  CreateWeb3LaunchArtResponse,
  CreateWeb3LaunchArtResponseFromJSON,
  CreateWeb3LaunchArtResponseToJSON,
  GetInboxAssigneeResponse,
  GetInboxAssigneeResponseFromJSON,
  GetInboxAssigneeResponseToJSON,
  GetInboxCannedResponseResponse,
  GetInboxCannedResponseResponseFromJSON,
  GetInboxCannedResponseResponseToJSON,
  GetInboxConversationMessageResponse,
  GetInboxConversationMessageResponseFromJSON,
  GetInboxConversationMessageResponseToJSON,
  GetInboxCountResponse,
  GetInboxCountResponseFromJSON,
  GetInboxCountResponseToJSON,
  GetInboxResponse,
  GetInboxResponseFromJSON,
  GetInboxResponseToJSON,
  GetInboxSettingResponse,
  GetInboxSettingResponseFromJSON,
  GetInboxSettingResponseToJSON,
  ListInboxResponse,
  ListInboxResponseFromJSON,
  ListInboxResponseToJSON,
  ListVideoRequestsResponse,
  ListVideoRequestsResponseFromJSON,
  ListVideoRequestsResponseToJSON,
  UpdateInboxCannedResponseOrderRequest,
  UpdateInboxCannedResponseOrderRequestFromJSON,
  UpdateInboxCannedResponseOrderRequestToJSON,
  UpdateInboxCannedResponseRequest,
  UpdateInboxCannedResponseRequestFromJSON,
  UpdateInboxCannedResponseRequestToJSON,
  UpdateInboxConversationRequest,
  UpdateInboxConversationRequestFromJSON,
  UpdateInboxConversationRequestToJSON,
  UpdateInboxConversationResponse,
  UpdateInboxConversationResponseFromJSON,
  UpdateInboxConversationResponseToJSON,
  UpdateInboxSettingRequest,
  UpdateInboxSettingRequestFromJSON,
  UpdateInboxSettingRequestToJSON,
} from '../models/index.ts';

export interface CreateInboxAiSuggestOperationRequest {
  createInboxAiSuggestRequest: CreateInboxAiSuggestRequest;
}

export interface CreateInboxCannedResponseOperationRequest {
  createInboxCannedResponseRequest: CreateInboxCannedResponseRequest;
}

export interface CreateInboxConversationBulkOperationRequest {
  createInboxConversationBulkRequest: CreateInboxConversationBulkRequest;
}

export interface CreateInboxConversationBulkAiRespondOperationRequest {
  createInboxConversationBulkAiRespondRequest: CreateInboxConversationBulkAiRespondRequest;
}

export interface CreateInboxConversationOfferActionOperationRequest {
  id: string;
  createInboxConversationOfferActionRequest: CreateInboxConversationOfferActionRequest;
}

export interface CreateInboxMessageTriageRequest {
  id: string;
}

export interface CreateInboxOfferOperationRequest {
  id: string;
  createInboxOfferRequest: CreateInboxOfferRequest;
}

export interface CreateInboxReplyRequest {
  id: string;
  bodyRequest: BodyRequest;
}

export interface CreateInboxSendOfferOperationRequest {
  id: string;
  createInboxSendOfferRequest: CreateInboxSendOfferRequest;
}

export interface CreateVideoRequestAnswerOperationRequest {
  id: string;
  createVideoRequestAnswerRequest: CreateVideoRequestAnswerRequest;
}

export interface CreateVideoRequestDeclineOperationRequest {
  id: string;
  createVideoRequestDeclineRequest?: CreateVideoRequestDeclineRequest;
}

export interface CreateVideoRequestUploadUrlRequest {
  createFundingInvoiceFileRequest: CreateFundingInvoiceFileRequest;
}

export interface DeleteInboxCannedResponseRequest {
  id: string;
}

export interface GetInboxRequest {
  id: string;
}

export interface GetInboxConversationMessageRequest {
  id: string;
}

export interface ListInboxRequest {
  page?: number;
  limit?: number;
  filter?: ListInboxFilterEnum;
  assignee?: string;
  snoozed?: boolean;
}

export interface ListVideoRequestsRequest {
  status?: ListVideoRequestsStatusEnum;
}

export interface UpdateInboxCannedResponseOperationRequest {
  id: string;
  updateInboxCannedResponseRequest: UpdateInboxCannedResponseRequest;
}

export interface UpdateInboxCannedResponseOrderOperationRequest {
  updateInboxCannedResponseOrderRequest: UpdateInboxCannedResponseOrderRequest;
}

export interface UpdateInboxConversationOperationRequest {
  id: string;
  updateInboxConversationRequest: UpdateInboxConversationRequest;
}

export interface UpdateInboxSettingOperationRequest {
  updateInboxSettingRequest: UpdateInboxSettingRequest;
}

export class InboxApi extends runtime.BaseAPI {

  /**
   * AI reply suggestion for a conversation.
   */
  async createInboxAiSuggestRaw(requestParameters: CreateInboxAiSuggestOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInboxAiSuggestResponse>> {
    if (requestParameters.createInboxAiSuggestRequest === null || requestParameters.createInboxAiSuggestRequest === undefined) {
      throw new runtime.RequiredError('createInboxAiSuggestRequest','Required parameter requestParameters.createInboxAiSuggestRequest was null or undefined when calling createInboxAiSuggest.');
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
      path: `/v1/inbox/ai-suggest`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInboxAiSuggestRequestToJSON(requestParameters.createInboxAiSuggestRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInboxAiSuggestResponseFromJSON(jsonValue));
  }

  /**
   * AI reply suggestion for a conversation.
   */
  async createInboxAiSuggest(requestParameters: CreateInboxAiSuggestOperationRequest, initOverrides?: RequestInit): Promise<CreateInboxAiSuggestResponse> {
    const response = await this.createInboxAiSuggestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a canned response (added to the end of the list).
   */
  async createInboxCannedResponseRaw(requestParameters: CreateInboxCannedResponseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInboxCannedResponseResponse>> {
    if (requestParameters.createInboxCannedResponseRequest === null || requestParameters.createInboxCannedResponseRequest === undefined) {
      throw new runtime.RequiredError('createInboxCannedResponseRequest','Required parameter requestParameters.createInboxCannedResponseRequest was null or undefined when calling createInboxCannedResponse.');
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
      path: `/v1/inbox/canned-responses`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInboxCannedResponseRequestToJSON(requestParameters.createInboxCannedResponseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInboxCannedResponseResponseFromJSON(jsonValue));
  }

  /**
   * Create a canned response (added to the end of the list).
   */
  async createInboxCannedResponse(requestParameters: CreateInboxCannedResponseOperationRequest, initOverrides?: RequestInit): Promise<CreateInboxCannedResponseResponse> {
    const response = await this.createInboxCannedResponseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk mark read / mark unread / soft-delete / assign / unassign / snooze / unsnooze conversations.
   */
  async createInboxConversationBulkRaw(requestParameters: CreateInboxConversationBulkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInboxConversationBulkResponse>> {
    if (requestParameters.createInboxConversationBulkRequest === null || requestParameters.createInboxConversationBulkRequest === undefined) {
      throw new runtime.RequiredError('createInboxConversationBulkRequest','Required parameter requestParameters.createInboxConversationBulkRequest was null or undefined when calling createInboxConversationBulk.');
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
      path: `/v1/inbox/conversations/bulk`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInboxConversationBulkRequestToJSON(requestParameters.createInboxConversationBulkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInboxConversationBulkResponseFromJSON(jsonValue));
  }

  /**
   * Bulk mark read / mark unread / soft-delete / assign / unassign / snooze / unsnooze conversations.
   */
  async createInboxConversationBulk(requestParameters: CreateInboxConversationBulkOperationRequest, initOverrides?: RequestInit): Promise<CreateInboxConversationBulkResponse> {
    const response = await this.createInboxConversationBulkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * AI reply suggestion for multiple conversations — draft or send.
   */
  async createInboxConversationBulkAiRespondRaw(requestParameters: CreateInboxConversationBulkAiRespondOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInboxConversationBulkAiRespondResponse>> {
    if (requestParameters.createInboxConversationBulkAiRespondRequest === null || requestParameters.createInboxConversationBulkAiRespondRequest === undefined) {
      throw new runtime.RequiredError('createInboxConversationBulkAiRespondRequest','Required parameter requestParameters.createInboxConversationBulkAiRespondRequest was null or undefined when calling createInboxConversationBulkAiRespond.');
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
      path: `/v1/inbox/conversations/bulk-ai-respond`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInboxConversationBulkAiRespondRequestToJSON(requestParameters.createInboxConversationBulkAiRespondRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInboxConversationBulkAiRespondResponseFromJSON(jsonValue));
  }

  /**
   * AI reply suggestion for multiple conversations — draft or send.
   */
  async createInboxConversationBulkAiRespond(requestParameters: CreateInboxConversationBulkAiRespondOperationRequest, initOverrides?: RequestInit): Promise<CreateInboxConversationBulkAiRespondResponse> {
    const response = await this.createInboxConversationBulkAiRespondRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accept / counter / decline an active offer on a conversation.
   */
  async createInboxConversationOfferActionRaw(requestParameters: CreateInboxConversationOfferActionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateInboxConversationResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createInboxConversationOfferAction.');
    }

    if (requestParameters.createInboxConversationOfferActionRequest === null || requestParameters.createInboxConversationOfferActionRequest === undefined) {
      throw new runtime.RequiredError('createInboxConversationOfferActionRequest','Required parameter requestParameters.createInboxConversationOfferActionRequest was null or undefined when calling createInboxConversationOfferAction.');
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
      path: `/v1/inbox/conversations/{id}/offer-action`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInboxConversationOfferActionRequestToJSON(requestParameters.createInboxConversationOfferActionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateInboxConversationResponseFromJSON(jsonValue));
  }

  /**
   * Accept / counter / decline an active offer on a conversation.
   */
  async createInboxConversationOfferAction(requestParameters: CreateInboxConversationOfferActionOperationRequest, initOverrides?: RequestInit): Promise<UpdateInboxConversationResponse> {
    const response = await this.createInboxConversationOfferActionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Manually re-triage a buyer message.
   */
  async createInboxMessageTriageRaw(requestParameters: CreateInboxMessageTriageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInboxMessageTriageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createInboxMessageTriage.');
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
      path: `/v1/inbox/messages/{id}/triage`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInboxMessageTriageResponseFromJSON(jsonValue));
  }

  /**
   * Manually re-triage a buyer message.
   */
  async createInboxMessageTriage(requestParameters: CreateInboxMessageTriageRequest, initOverrides?: RequestInit): Promise<CreateInboxMessageTriageResponse> {
    const response = await this.createInboxMessageTriageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accept, counter, or decline an offer on a conversation.
   */
  async createInboxOfferRaw(requestParameters: CreateInboxOfferOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInboxOfferResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createInboxOffer.');
    }

    if (requestParameters.createInboxOfferRequest === null || requestParameters.createInboxOfferRequest === undefined) {
      throw new runtime.RequiredError('createInboxOfferRequest','Required parameter requestParameters.createInboxOfferRequest was null or undefined when calling createInboxOffer.');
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
      path: `/v1/inbox/{id}/offer`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInboxOfferRequestToJSON(requestParameters.createInboxOfferRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInboxOfferResponseFromJSON(jsonValue));
  }

  /**
   * Accept, counter, or decline an offer on a conversation.
   */
  async createInboxOffer(requestParameters: CreateInboxOfferOperationRequest, initOverrides?: RequestInit): Promise<CreateInboxOfferResponse> {
    const response = await this.createInboxOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send a reply to a conversation thread.
   */
  async createInboxReplyRaw(requestParameters: CreateInboxReplyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInboxReplyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createInboxReply.');
    }

    if (requestParameters.bodyRequest === null || requestParameters.bodyRequest === undefined) {
      throw new runtime.RequiredError('bodyRequest','Required parameter requestParameters.bodyRequest was null or undefined when calling createInboxReply.');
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
      path: `/v1/inbox/{id}/reply`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: BodyRequestToJSON(requestParameters.bodyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInboxReplyResponseFromJSON(jsonValue));
  }

  /**
   * Send a reply to a conversation thread.
   */
  async createInboxReply(requestParameters: CreateInboxReplyRequest, initOverrides?: RequestInit): Promise<CreateInboxReplyResponse> {
    const response = await this.createInboxReplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make the buyer an offer inside a conversation (seller → buyer). Only where the conversation\'s canSendOffer is true (Grailed today). `amount` is in the listing\'s currency, above 0 and below the listing price (whole dollars on Grailed). The offer is in the thread at once as a message with offerAmount + offerStatus, deliveryStatus \'sending\' until the platform confirms.
   */
  async createInboxSendOfferRaw(requestParameters: CreateInboxSendOfferOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInboxSendOfferResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createInboxSendOffer.');
    }

    if (requestParameters.createInboxSendOfferRequest === null || requestParameters.createInboxSendOfferRequest === undefined) {
      throw new runtime.RequiredError('createInboxSendOfferRequest','Required parameter requestParameters.createInboxSendOfferRequest was null or undefined when calling createInboxSendOffer.');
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
      path: `/v1/inbox/{id}/send-offer`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInboxSendOfferRequestToJSON(requestParameters.createInboxSendOfferRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInboxSendOfferResponseFromJSON(jsonValue));
  }

  /**
   * Make the buyer an offer inside a conversation (seller → buyer). Only where the conversation\'s canSendOffer is true (Grailed today). `amount` is in the listing\'s currency, above 0 and below the listing price (whole dollars on Grailed). The offer is in the thread at once as a message with offerAmount + offerStatus, deliveryStatus \'sending\' until the platform confirms.
   */
  async createInboxSendOffer(requestParameters: CreateInboxSendOfferOperationRequest, initOverrides?: RequestInit): Promise<CreateInboxSendOfferResponse> {
    const response = await this.createInboxSendOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Answer a video request with a clip you uploaded (POST /v1/video-requests/upload-url, then PUT the file to uploadUrl). The buyer is notified and the clip shows on the listing.
   */
  async createVideoRequestAnswerRaw(requestParameters: CreateVideoRequestAnswerOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVideoRequestAnswerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createVideoRequestAnswer.');
    }

    if (requestParameters.createVideoRequestAnswerRequest === null || requestParameters.createVideoRequestAnswerRequest === undefined) {
      throw new runtime.RequiredError('createVideoRequestAnswerRequest','Required parameter requestParameters.createVideoRequestAnswerRequest was null or undefined when calling createVideoRequestAnswer.');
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
      path: `/v1/video-requests/{id}/answer`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVideoRequestAnswerRequestToJSON(requestParameters.createVideoRequestAnswerRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVideoRequestAnswerResponseFromJSON(jsonValue));
  }

  /**
   * Answer a video request with a clip you uploaded (POST /v1/video-requests/upload-url, then PUT the file to uploadUrl). The buyer is notified and the clip shows on the listing.
   */
  async createVideoRequestAnswer(requestParameters: CreateVideoRequestAnswerOperationRequest, initOverrides?: RequestInit): Promise<CreateVideoRequestAnswerResponse> {
    const response = await this.createVideoRequestAnswerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decline a video request, with an optional note to the buyer.
   */
  async createVideoRequestDeclineRaw(requestParameters: CreateVideoRequestDeclineOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVideoRequestAnswerResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createVideoRequestDecline.');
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
      path: `/v1/video-requests/{id}/decline`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateVideoRequestDeclineRequestToJSON(requestParameters.createVideoRequestDeclineRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVideoRequestAnswerResponseFromJSON(jsonValue));
  }

  /**
   * Decline a video request, with an optional note to the buyer.
   */
  async createVideoRequestDecline(requestParameters: CreateVideoRequestDeclineOperationRequest, initOverrides?: RequestInit): Promise<CreateVideoRequestAnswerResponse> {
    const response = await this.createVideoRequestDeclineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A presigned upload for a video answer: PUT the file to uploadUrl with the same Content-Type and exact Content-Length, then answer with publicUrl.
   */
  async createVideoRequestUploadUrlRaw(requestParameters: CreateVideoRequestUploadUrlRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateVideoRequestUploadUrlResponse>> {
    if (requestParameters.createFundingInvoiceFileRequest === null || requestParameters.createFundingInvoiceFileRequest === undefined) {
      throw new runtime.RequiredError('createFundingInvoiceFileRequest','Required parameter requestParameters.createFundingInvoiceFileRequest was null or undefined when calling createVideoRequestUploadUrl.');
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
      path: `/v1/video-requests/upload-url`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingInvoiceFileRequestToJSON(requestParameters.createFundingInvoiceFileRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateVideoRequestUploadUrlResponseFromJSON(jsonValue));
  }

  /**
   * A presigned upload for a video answer: PUT the file to uploadUrl with the same Content-Type and exact Content-Length, then answer with publicUrl.
   */
  async createVideoRequestUploadUrl(requestParameters: CreateVideoRequestUploadUrlRequest, initOverrides?: RequestInit): Promise<CreateVideoRequestUploadUrlResponse> {
    const response = await this.createVideoRequestUploadUrlRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a canned response.
   */
  async deleteInboxCannedResponseRaw(requestParameters: DeleteInboxCannedResponseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteInboxCannedResponse.');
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
      path: `/v1/inbox/canned-responses/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Delete a canned response.
   */
  async deleteInboxCannedResponse(requestParameters: DeleteInboxCannedResponseRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteInboxCannedResponseRaw(requestParameters, initOverrides);
  }

  /**
   * Get one conversation with its messages and the item it is about (itemTitle, itemThumbnail, itemPrice, itemCurrency, itemUrl on the platform, listingId in Crossly, crosslyListingSlug, canSendOffer). An offer made in the thread is a message with offerAmount + offerStatus.
   */
  async getInboxRaw(requestParameters: GetInboxRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInboxResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getInbox.');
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
      path: `/v1/inbox/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInboxResponseFromJSON(jsonValue));
  }

  /**
   * Get one conversation with its messages and the item it is about (itemTitle, itemThumbnail, itemPrice, itemCurrency, itemUrl on the platform, listingId in Crossly, crosslyListingSlug, canSendOffer). An offer made in the thread is a message with offerAmount + offerStatus.
   */
  async getInbox(requestParameters: GetInboxRequest, initOverrides?: RequestInit): Promise<GetInboxResponse> {
    const response = await this.getInboxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Who a conversation can be assigned to: the account owner and every active teammate.
   */
  async getInboxAssigneeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInboxAssigneeResponse>> {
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
      path: `/v1/inbox/assignees`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInboxAssigneeResponseFromJSON(jsonValue));
  }

  /**
   * Who a conversation can be assigned to: the account owner and every active teammate.
   */
  async getInboxAssignee(initOverrides?: RequestInit): Promise<GetInboxAssigneeResponse> {
    const response = await this.getInboxAssigneeRaw(initOverrides);
    return await response.value();
  }

  /**
   * List canned responses in the seller\'s order.
   */
  async getInboxCannedResponseRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInboxCannedResponseResponse>> {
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
      path: `/v1/inbox/canned-responses`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInboxCannedResponseResponseFromJSON(jsonValue));
  }

  /**
   * List canned responses in the seller\'s order.
   */
  async getInboxCannedResponse(initOverrides?: RequestInit): Promise<GetInboxCannedResponseResponse> {
    const response = await this.getInboxCannedResponseRaw(initOverrides);
    return await response.value();
  }

  /**
   * Paginated messages for a conversation.
   */
  async getInboxConversationMessageRaw(requestParameters: GetInboxConversationMessageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInboxConversationMessageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getInboxConversationMessage.');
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
      path: `/v1/inbox/conversations/{id}/messages`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInboxConversationMessageResponseFromJSON(jsonValue));
  }

  /**
   * Paginated messages for a conversation.
   */
  async getInboxConversationMessage(requestParameters: GetInboxConversationMessageRequest, initOverrides?: RequestInit): Promise<GetInboxConversationMessageResponse> {
    const response = await this.getInboxConversationMessageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Unread conversation count (threads only; /v1/inbox/counts adds offers).
   */
  async getInboxConversationUnreadCountRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3LaunchArtResponse>> {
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
      path: `/v1/inbox/conversations/unread-count`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3LaunchArtResponseFromJSON(jsonValue));
  }

  /**
   * Unread conversation count (threads only; /v1/inbox/counts adds offers).
   */
  async getInboxConversationUnreadCount(initOverrides?: RequestInit): Promise<CreateWeb3LaunchArtResponse> {
    const response = await this.getInboxConversationUnreadCountRaw(initOverrides);
    return await response.value();
  }

  /**
   * Inbox badges: unread and needs-reply, split into conversations and offers.
   */
  async getInboxCountRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInboxCountResponse>> {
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
      path: `/v1/inbox/counts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInboxCountResponseFromJSON(jsonValue));
  }

  /**
   * Inbox badges: unread and needs-reply, split into conversations and offers.
   */
  async getInboxCount(initOverrides?: RequestInit): Promise<GetInboxCountResponse> {
    const response = await this.getInboxCountRaw(initOverrides);
    return await response.value();
  }

  /**
   * Inbox settings: the needs-reply SLA thresholds (warnHours, breachHours) and the auto-assign rules.
   */
  async getInboxSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInboxSettingResponse>> {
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
      path: `/v1/inbox/settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInboxSettingResponseFromJSON(jsonValue));
  }

  /**
   * Inbox settings: the needs-reply SLA thresholds (warnHours, breachHours) and the auto-assign rules.
   */
  async getInboxSetting(initOverrides?: RequestInit): Promise<GetInboxSettingResponse> {
    const response = await this.getInboxSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * List conversations. `filter` narrows to the rows GET /v1/inbox/counts counts; `assignee` (me | none | a user id) and `snoozed` to the team-triage views. Each row carries assigneeUserId, snoozedUntil and firstUnansweredAt (the needs-reply clock).
   */
  async listInboxRaw(requestParameters: ListInboxRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListInboxResponse>> {
    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.filter !== undefined) {
      queryParameters['filter'] = requestParameters.filter;
    }

    if (requestParameters.assignee !== undefined) {
      queryParameters['assignee'] = requestParameters.assignee;
    }

    if (requestParameters.snoozed !== undefined) {
      queryParameters['snoozed'] = requestParameters.snoozed;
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
      path: `/v1/inbox`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListInboxResponseFromJSON(jsonValue));
  }

  /**
   * List conversations. `filter` narrows to the rows GET /v1/inbox/counts counts; `assignee` (me | none | a user id) and `snoozed` to the team-triage views. Each row carries assigneeUserId, snoozedUntil and firstUnansweredAt (the needs-reply clock).
   */
  async listInbox(requestParameters: ListInboxRequest = {}, initOverrides?: RequestInit): Promise<ListInboxResponse> {
    const response = await this.listInboxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buyers asking for a video of your items. status: open (default), answered, declined or all.
   */
  async listVideoRequestsRaw(requestParameters: ListVideoRequestsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListVideoRequestsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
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
      path: `/v1/video-requests`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListVideoRequestsResponseFromJSON(jsonValue));
  }

  /**
   * Buyers asking for a video of your items. status: open (default), answered, declined or all.
   */
  async listVideoRequests(requestParameters: ListVideoRequestsRequest = {}, initOverrides?: RequestInit): Promise<ListVideoRequestsResponse> {
    const response = await this.listVideoRequestsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update a canned response.
   */
  async updateInboxCannedResponseRaw(requestParameters: UpdateInboxCannedResponseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInboxCannedResponseResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateInboxCannedResponse.');
    }

    if (requestParameters.updateInboxCannedResponseRequest === null || requestParameters.updateInboxCannedResponseRequest === undefined) {
      throw new runtime.RequiredError('updateInboxCannedResponseRequest','Required parameter requestParameters.updateInboxCannedResponseRequest was null or undefined when calling updateInboxCannedResponse.');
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
      path: `/v1/inbox/canned-responses/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateInboxCannedResponseRequestToJSON(requestParameters.updateInboxCannedResponseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInboxCannedResponseResponseFromJSON(jsonValue));
  }

  /**
   * Update a canned response.
   */
  async updateInboxCannedResponse(requestParameters: UpdateInboxCannedResponseOperationRequest, initOverrides?: RequestInit): Promise<CreateInboxCannedResponseResponse> {
    const response = await this.updateInboxCannedResponseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pass EVERY canned response id in the new order (first = top of the picker). A list with an unknown, missing or repeated id is refused with a validation error and nothing changes.
   * Reorder canned responses.
   */
  async updateInboxCannedResponseOrderRaw(requestParameters: UpdateInboxCannedResponseOrderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInboxCannedResponseResponse>> {
    if (requestParameters.updateInboxCannedResponseOrderRequest === null || requestParameters.updateInboxCannedResponseOrderRequest === undefined) {
      throw new runtime.RequiredError('updateInboxCannedResponseOrderRequest','Required parameter requestParameters.updateInboxCannedResponseOrderRequest was null or undefined when calling updateInboxCannedResponseOrder.');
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
      path: `/v1/inbox/canned-responses/order`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateInboxCannedResponseOrderRequestToJSON(requestParameters.updateInboxCannedResponseOrderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInboxCannedResponseResponseFromJSON(jsonValue));
  }

  /**
   * Pass EVERY canned response id in the new order (first = top of the picker). A list with an unknown, missing or repeated id is refused with a validation error and nothing changes.
   * Reorder canned responses.
   */
  async updateInboxCannedResponseOrder(requestParameters: UpdateInboxCannedResponseOrderOperationRequest, initOverrides?: RequestInit): Promise<GetInboxCannedResponseResponse> {
    const response = await this.updateInboxCannedResponseOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mark read / change status / close a conversation; assign it (assigneeUserId: the owner or an active teammate, null = unassign) or snooze it (snoozedUntil ISO, null = bring it back).
   */
  async updateInboxConversationRaw(requestParameters: UpdateInboxConversationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateInboxConversationResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateInboxConversation.');
    }

    if (requestParameters.updateInboxConversationRequest === null || requestParameters.updateInboxConversationRequest === undefined) {
      throw new runtime.RequiredError('updateInboxConversationRequest','Required parameter requestParameters.updateInboxConversationRequest was null or undefined when calling updateInboxConversation.');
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
      path: `/v1/inbox/conversations/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateInboxConversationRequestToJSON(requestParameters.updateInboxConversationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateInboxConversationResponseFromJSON(jsonValue));
  }

  /**
   * Mark read / change status / close a conversation; assign it (assigneeUserId: the owner or an active teammate, null = unassign) or snooze it (snoozedUntil ISO, null = bring it back).
   */
  async updateInboxConversation(requestParameters: UpdateInboxConversationOperationRequest, initOverrides?: RequestInit): Promise<UpdateInboxConversationResponse> {
    const response = await this.updateInboxConversationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save the inbox settings: slaWarnHours / slaBreachHours (1-720, red at or after amber) and autoAssignRules (each names a platform and/or a label and an assigneeUserId on the team). Fields left out keep their value.
   */
  async updateInboxSettingRaw(requestParameters: UpdateInboxSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInboxSettingResponse>> {
    if (requestParameters.updateInboxSettingRequest === null || requestParameters.updateInboxSettingRequest === undefined) {
      throw new runtime.RequiredError('updateInboxSettingRequest','Required parameter requestParameters.updateInboxSettingRequest was null or undefined when calling updateInboxSetting.');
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
      path: `/v1/inbox/settings`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateInboxSettingRequestToJSON(requestParameters.updateInboxSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInboxSettingResponseFromJSON(jsonValue));
  }

  /**
   * Save the inbox settings: slaWarnHours / slaBreachHours (1-720, red at or after amber) and autoAssignRules (each names a platform and/or a label and an assigneeUserId on the team). Fields left out keep their value.
   */
  async updateInboxSetting(requestParameters: UpdateInboxSettingOperationRequest, initOverrides?: RequestInit): Promise<GetInboxSettingResponse> {
    const response = await this.updateInboxSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListInboxFilterEnum {
  Unread = 'unread',
  NeedsReply = 'needs_reply'
}
export enum ListVideoRequestsStatusEnum {
  All = 'all',
  Open = 'open',
  Declined = 'declined',
  Answered = 'answered'
}
