import * as runtime from '../runtime.ts';
import {
  CreateListingCommandCompleteRequest,
  CreateListingCommandCompleteRequestFromJSON,
  CreateListingCommandCompleteRequestToJSON,
  CreateListingCommandFailRequest,
  CreateListingCommandFailRequestFromJSON,
  CreateListingCommandFailRequestToJSON,
  CreateListingEvent2Request,
  CreateListingEvent2RequestFromJSON,
  CreateListingEvent2RequestToJSON,
  CreateListingEvent2Response,
  CreateListingEvent2ResponseFromJSON,
  CreateListingEvent2ResponseToJSON,
  CreateListingEventRequest,
  CreateListingEventRequestFromJSON,
  CreateListingEventRequestToJSON,
  CreateListingEventResponse,
  CreateListingEventResponseFromJSON,
  CreateListingEventResponseToJSON,
  CreateListingLinkBulkRequest,
  CreateListingLinkBulkRequestFromJSON,
  CreateListingLinkBulkRequestToJSON,
  CreateListingLinkBulkResponse,
  CreateListingLinkBulkResponseFromJSON,
  CreateListingLinkBulkResponseToJSON,
  CreateListingLinkRequest,
  CreateListingLinkRequestFromJSON,
  CreateListingLinkRequestToJSON,
  CreateListingLinkResponse,
  CreateListingLinkResponseFromJSON,
  CreateListingLinkResponseToJSON,
  CreateListingPlatformRecloneRequest,
  CreateListingPlatformRecloneRequestFromJSON,
  CreateListingPlatformRecloneRequestToJSON,
  CreateListingPlatformRecloneResponse,
  CreateListingPlatformRecloneResponseFromJSON,
  CreateListingPlatformRecloneResponseToJSON,
  CreateListingPlatformTakeOverResponse,
  CreateListingPlatformTakeOverResponseFromJSON,
  CreateListingPlatformTakeOverResponseToJSON,
  CreateListingUnlinkResponse,
  CreateListingUnlinkResponseFromJSON,
  CreateListingUnlinkResponseToJSON,
  CreateOrderEventRequest,
  CreateOrderEventRequestFromJSON,
  CreateOrderEventRequestToJSON,
  CreateOrderEventResponse,
  CreateOrderEventResponseFromJSON,
  CreateOrderEventResponseToJSON,
  CreateOrderTakeOverRequest,
  CreateOrderTakeOverRequestFromJSON,
  CreateOrderTakeOverRequestToJSON,
  CreateOrderTakeOverResponse,
  CreateOrderTakeOverResponseFromJSON,
  CreateOrderTakeOverResponseToJSON,
  GetListingManagementResponse,
  GetListingManagementResponseFromJSON,
  GetListingManagementResponseToJSON,
  GetListingPlatformRecloneResponse,
  GetListingPlatformRecloneResponseFromJSON,
  GetListingPlatformRecloneResponseToJSON,
  ListListingCommandsItem,
  ListListingCommandsItemFromJSON,
  ListListingCommandsItemToJSON,
  ListListingCommandsResponse,
  ListListingCommandsResponseFromJSON,
  ListListingCommandsResponseToJSON,
} from '../models/index.ts';

export interface CreateListingCommandAckRequest {
  id: string;
}

export interface CreateListingCommandCompleteOperationRequest {
  id: string;
  createListingCommandCompleteRequest?: CreateListingCommandCompleteRequest;
}

export interface CreateListingCommandFailOperationRequest {
  id: string;
  createListingCommandFailRequest: CreateListingCommandFailRequest;
}

export interface CreateListingEventOperationRequest {
  id: string;
  createListingEventRequest: CreateListingEventRequest;
}

export interface CreateListingEvent2OperationRequest {
  createListingEvent2Request: CreateListingEvent2Request;
}

export interface CreateListingLinkOperationRequest {
  createListingLinkRequest: CreateListingLinkRequest;
}

export interface CreateListingLinkBulkOperationRequest {
  createListingLinkBulkRequest: CreateListingLinkBulkRequest;
}

export interface CreateListingPlatformRecloneOperationRequest {
  id: string;
  platform: string;
  createListingPlatformRecloneRequest?: CreateListingPlatformRecloneRequest;
}

export interface CreateListingPlatformRecloneCancelRequest {
  id: string;
  platform: string;
}

export interface CreateListingPlatformRecloneSellerEndedRequest {
  id: string;
  platform: string;
}

export interface CreateListingPlatformTakeOverRequest {
  id: string;
  platform: string;
  createOrderTakeOverRequest?: CreateOrderTakeOverRequest;
}

export interface CreateListingUnlinkRequest {
  id: string;
}

export interface CreateOrderEventOperationRequest {
  createOrderEventRequest: CreateOrderEventRequest;
}

export interface CreateOrderTakeOverOperationRequest {
  id: string;
  createOrderTakeOverRequest?: CreateOrderTakeOverRequest;
}

export interface GetListingManagementRequest {
  id: string;
}

export interface GetListingPlatformRecloneRequest {
  id: string;
  platform: string;
}

export interface ListListingCommandsRequest {
  state?: string;
  type?: string;
  limit?: number;
  page?: number;
}

export class AppManagedListingsApi extends runtime.BaseAPI {

  /**
   * Acknowledge a command (you will act on it). Extends its deadline: 24 h for listing commands; tracking 2 h, cancel 4 h, refund 24 h, message 1 h.
   */
  async createListingCommandAckRaw(requestParameters: CreateListingCommandAckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingCommandsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingCommandAck.');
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
      path: `/v1/listing-commands/{id}/ack`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingCommandsItemFromJSON(jsonValue));
  }

  /**
   * Acknowledge a command (you will act on it). Extends its deadline: 24 h for listing commands; tracking 2 h, cancel 4 h, refund 24 h, message 1 h.
   */
  async createListingCommandAck(requestParameters: CreateListingCommandAckRequest, initOverrides?: RequestInit): Promise<ListListingCommandsItem> {
    const response = await this.createListingCommandAckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Report a command done on the marketplace. relist: newExternalId when a new id was issued; refund_order: platformRefundId + amount (required); submit_tracking: trackingNumber/carrier as the marketplace holds them; message_buyer: platformMessageId.
   */
  async createListingCommandCompleteRaw(requestParameters: CreateListingCommandCompleteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingCommandsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingCommandComplete.');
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
      path: `/v1/listing-commands/{id}/complete`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingCommandCompleteRequestToJSON(requestParameters.createListingCommandCompleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingCommandsItemFromJSON(jsonValue));
  }

  /**
   * Report a command done on the marketplace. relist: newExternalId when a new id was issued; refund_order: platformRefundId + amount (required); submit_tracking: trackingNumber/carrier as the marketplace holds them; message_buyer: platformMessageId.
   */
  async createListingCommandComplete(requestParameters: CreateListingCommandCompleteOperationRequest, initOverrides?: RequestInit): Promise<ListListingCommandsItem> {
    const response = await this.createListingCommandCompleteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Report a command failed, with a reason the seller will see.
   */
  async createListingCommandFailRaw(requestParameters: CreateListingCommandFailOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingCommandsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingCommandFail.');
    }

    if (requestParameters.createListingCommandFailRequest === null || requestParameters.createListingCommandFailRequest === undefined) {
      throw new runtime.RequiredError('createListingCommandFailRequest','Required parameter requestParameters.createListingCommandFailRequest was null or undefined when calling createListingCommandFail.');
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
      path: `/v1/listing-commands/{id}/fail`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingCommandFailRequestToJSON(requestParameters.createListingCommandFailRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingCommandsItemFromJSON(jsonValue));
  }

  /**
   * Report a command failed, with a reason the seller will see.
   */
  async createListingCommandFail(requestParameters: CreateListingCommandFailOperationRequest, initOverrides?: RequestInit): Promise<ListListingCommandsItem> {
    const response = await this.createListingCommandFailRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Idempotent on `eventId`. State events apply only when `sequence` is higher than the last applied one (else `stale`, ignored). `item.sold` runs Crossly\'s sale cascade (other channels delist) and is never dropped as stale.
   * Report a marketplace event (item.updated / ended / sold / relisted) for a listing your app manages.
   */
  async createListingEventRaw(requestParameters: CreateListingEventOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingEventResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingEvent.');
    }

    if (requestParameters.createListingEventRequest === null || requestParameters.createListingEventRequest === undefined) {
      throw new runtime.RequiredError('createListingEventRequest','Required parameter requestParameters.createListingEventRequest was null or undefined when calling createListingEvent.');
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
      path: `/v1/listings/{id}/events`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingEventRequestToJSON(requestParameters.createListingEventRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingEventResponseFromJSON(jsonValue));
  }

  /**
   * Idempotent on `eventId`. State events apply only when `sequence` is higher than the last applied one (else `stale`, ignored). `item.sold` runs Crossly\'s sale cascade (other channels delist) and is never dropped as stale.
   * Report a marketplace event (item.updated / ended / sold / relisted) for a listing your app manages.
   */
  async createListingEvent(requestParameters: CreateListingEventOperationRequest, initOverrides?: RequestInit): Promise<CreateListingEventResponse> {
    const response = await this.createListingEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Report up to 100 marketplace events keyed by platform + externalId. One bad event never fails the rest.
   */
  async createListingEvent2Raw(requestParameters: CreateListingEvent2OperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingEvent2Response>> {
    if (requestParameters.createListingEvent2Request === null || requestParameters.createListingEvent2Request === undefined) {
      throw new runtime.RequiredError('createListingEvent2Request','Required parameter requestParameters.createListingEvent2Request was null or undefined when calling createListingEvent2.');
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
      path: `/v1/listings/events`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingEvent2RequestToJSON(requestParameters.createListingEvent2Request),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingEvent2ResponseFromJSON(jsonValue));
  }

  /**
   * Report up to 100 marketplace events keyed by platform + externalId. One bad event never fails the rest.
   */
  async createListingEvent2(requestParameters: CreateListingEvent2OperationRequest, initOverrides?: RequestInit): Promise<CreateListingEvent2Response> {
    const response = await this.createListingEvent2Raw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Direct when Crossly holds the seller\'s own connection (verified by item id: exists, active, theirs); relayed otherwise, on your attestation plus `snapshot`. The listing shows \"Managed by <your app>\". Your revenue share is charged only on sales made on Crossly Shop; sales on eBay or any other marketplace never carry an app fee.
   * Link a live marketplace listing your app already manages into Crossly (no re-listing). Idempotent.
   */
  async createListingLinkRaw(requestParameters: CreateListingLinkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingLinkResponse>> {
    if (requestParameters.createListingLinkRequest === null || requestParameters.createListingLinkRequest === undefined) {
      throw new runtime.RequiredError('createListingLinkRequest','Required parameter requestParameters.createListingLinkRequest was null or undefined when calling createListingLink.');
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
      path: `/v1/listings/link`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingLinkRequestToJSON(requestParameters.createListingLinkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingLinkResponseFromJSON(jsonValue));
  }

  /**
   * Direct when Crossly holds the seller\'s own connection (verified by item id: exists, active, theirs); relayed otherwise, on your attestation plus `snapshot`. The listing shows \"Managed by <your app>\". Your revenue share is charged only on sales made on Crossly Shop; sales on eBay or any other marketplace never carry an app fee.
   * Link a live marketplace listing your app already manages into Crossly (no re-listing). Idempotent.
   */
  async createListingLink(requestParameters: CreateListingLinkOperationRequest, initOverrides?: RequestInit): Promise<CreateListingLinkResponse> {
    const response = await this.createListingLinkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Link up to 100 live marketplace listings. Each item succeeds or fails on its own; re-sending is safe.
   */
  async createListingLinkBulkRaw(requestParameters: CreateListingLinkBulkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingLinkBulkResponse>> {
    if (requestParameters.createListingLinkBulkRequest === null || requestParameters.createListingLinkBulkRequest === undefined) {
      throw new runtime.RequiredError('createListingLinkBulkRequest','Required parameter requestParameters.createListingLinkBulkRequest was null or undefined when calling createListingLinkBulk.');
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
      path: `/v1/listings/link/bulk`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingLinkBulkRequestToJSON(requestParameters.createListingLinkBulkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingLinkBulkResponseFromJSON(jsonValue));
  }

  /**
   * Link up to 100 live marketplace listings. Each item succeeds or fails on its own; re-sending is safe.
   */
  async createListingLinkBulk(requestParameters: CreateListingLinkBulkOperationRequest, initOverrides?: RequestInit): Promise<CreateListingLinkBulkResponse> {
    const response = await this.createListingLinkBulkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Loses the item\'s watchers, sold count, sales history, Promoted Listings and open offers; the item number changes. Refused while an order awaits fulfilment or an auction has bids. The new listing is published only after the old one is confirmed ended.
   * End this marketplace item and relist it under Crossly. Requires consent: true.
   */
  async createListingPlatformRecloneRaw(requestParameters: CreateListingPlatformRecloneOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingPlatformRecloneResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingPlatformReclone.');
    }

    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createListingPlatformReclone.');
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
      path: `/v1/listings/{id}/platforms/{platform}/reclone`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingPlatformRecloneRequestToJSON(requestParameters.createListingPlatformRecloneRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingPlatformRecloneResponseFromJSON(jsonValue));
  }

  /**
   * Loses the item\'s watchers, sold count, sales history, Promoted Listings and open offers; the item number changes. Refused while an order awaits fulfilment or an auction has bids. The new listing is published only after the old one is confirmed ended.
   * End this marketplace item and relist it under Crossly. Requires consent: true.
   */
  async createListingPlatformReclone(requestParameters: CreateListingPlatformRecloneOperationRequest, initOverrides?: RequestInit): Promise<CreateListingPlatformRecloneResponse> {
    const response = await this.createListingPlatformRecloneRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a relist still waiting for you to end the old item.
   */
  async createListingPlatformRecloneCancelRaw(requestParameters: CreateListingPlatformRecloneCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingPlatformRecloneResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingPlatformRecloneCancel.');
    }

    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createListingPlatformRecloneCancel.');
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
      path: `/v1/listings/{id}/platforms/{platform}/reclone/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingPlatformRecloneResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a relist still waiting for you to end the old item.
   */
  async createListingPlatformRecloneCancel(requestParameters: CreateListingPlatformRecloneCancelRequest, initOverrides?: RequestInit): Promise<CreateListingPlatformRecloneResponse> {
    const response = await this.createListingPlatformRecloneCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * You ended the old item on the marketplace yourself (Done).
   */
  async createListingPlatformRecloneSellerEndedRaw(requestParameters: CreateListingPlatformRecloneSellerEndedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingPlatformRecloneResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingPlatformRecloneSellerEnded.');
    }

    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createListingPlatformRecloneSellerEnded.');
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
      path: `/v1/listings/{id}/platforms/{platform}/reclone/seller-ended`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingPlatformRecloneResponseFromJSON(jsonValue));
  }

  /**
   * You ended the old item on the marketplace yourself (Done).
   */
  async createListingPlatformRecloneSellerEnded(requestParameters: CreateListingPlatformRecloneSellerEndedRequest, initOverrides?: RequestInit): Promise<CreateListingPlatformRecloneResponse> {
    const response = await this.createListingPlatformRecloneSellerEndedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Verifies the item is on your connected account first. mode \'direct\' (default) keeps the app as manager; \'full\' also unlinks it (listing.unlinked reason \'taken_over\'; its Crossly Shop fee stops). An app command already acknowledged answers 409 app_command_in_flight until you send confirm: true.
   * Take over an app-managed item: Crossly acts on the marketplace itself (needs your own connection).
   */
  async createListingPlatformTakeOverRaw(requestParameters: CreateListingPlatformTakeOverRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingPlatformTakeOverResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingPlatformTakeOver.');
    }

    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createListingPlatformTakeOver.');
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
      path: `/v1/listings/{id}/platforms/{platform}/take-over`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderTakeOverRequestToJSON(requestParameters.createOrderTakeOverRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingPlatformTakeOverResponseFromJSON(jsonValue));
  }

  /**
   * Verifies the item is on your connected account first. mode \'direct\' (default) keeps the app as manager; \'full\' also unlinks it (listing.unlinked reason \'taken_over\'; its Crossly Shop fee stops). An app command already acknowledged answers 409 app_command_in_flight until you send confirm: true.
   * Take over an app-managed item: Crossly acts on the marketplace itself (needs your own connection).
   */
  async createListingPlatformTakeOver(requestParameters: CreateListingPlatformTakeOverRequest, initOverrides?: RequestInit): Promise<CreateListingPlatformTakeOverResponse> {
    const response = await this.createListingPlatformTakeOverRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop the app managing this listing. It stays live everywhere; the app\'s Crossly Shop fee ends for future sales.
   */
  async createListingUnlinkRaw(requestParameters: CreateListingUnlinkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateListingUnlinkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createListingUnlink.');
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
      path: `/v1/listings/{id}/unlink`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateListingUnlinkResponseFromJSON(jsonValue));
  }

  /**
   * Stop the app managing this listing. It stays live everywhere; the app\'s Crossly Shop fee ends for future sales.
   */
  async createListingUnlink(requestParameters: CreateListingUnlinkRequest, initOverrides?: RequestInit): Promise<CreateListingUnlinkResponse> {
    const response = await this.createListingUnlinkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Report up to 100 order events (shipped, cancelled, refunded, delivered) keyed by platform + platformOrderId. Each completes the matching open order command. One bad event never fails the rest.
   */
  async createOrderEventRaw(requestParameters: CreateOrderEventOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderEventResponse>> {
    if (requestParameters.createOrderEventRequest === null || requestParameters.createOrderEventRequest === undefined) {
      throw new runtime.RequiredError('createOrderEventRequest','Required parameter requestParameters.createOrderEventRequest was null or undefined when calling createOrderEvent.');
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
      path: `/v1/orders/events`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderEventRequestToJSON(requestParameters.createOrderEventRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderEventResponseFromJSON(jsonValue));
  }

  /**
   * Report up to 100 order events (shipped, cancelled, refunded, delivered) keyed by platform + platformOrderId. Each completes the matching open order command. One bad event never fails the rest.
   */
  async createOrderEvent(requestParameters: CreateOrderEventOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderEventResponse> {
    const response = await this.createOrderEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take over the app-managed item behind an order; its actions then go through your own connection.
   */
  async createOrderTakeOverRaw(requestParameters: CreateOrderTakeOverOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOrderTakeOverResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOrderTakeOver.');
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
      path: `/v1/orders/{id}/take-over`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOrderTakeOverRequestToJSON(requestParameters.createOrderTakeOverRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOrderTakeOverResponseFromJSON(jsonValue));
  }

  /**
   * Take over the app-managed item behind an order; its actions then go through your own connection.
   */
  async createOrderTakeOver(requestParameters: CreateOrderTakeOverOperationRequest, initOverrides?: RequestInit): Promise<CreateOrderTakeOverResponse> {
    const response = await this.createOrderTakeOverRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Which app manages this listing (null when none). Its fee is charged only on Crossly Shop sales, never on eBay or other marketplaces.
   */
  async getListingManagementRaw(requestParameters: GetListingManagementRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingManagementResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getListingManagement.');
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
      path: `/v1/listings/{id}/management`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingManagementResponseFromJSON(jsonValue));
  }

  /**
   * Which app manages this listing (null when none). Its fee is charged only on Crossly Shop sales, never on eBay or other marketplaces.
   */
  async getListingManagement(requestParameters: GetListingManagementRequest, initOverrides?: RequestInit): Promise<GetListingManagementResponse> {
    const response = await this.getListingManagementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The latest relist-under-Crossly run for this listing on a platform (null when none).
   */
  async getListingPlatformRecloneRaw(requestParameters: GetListingPlatformRecloneRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingPlatformRecloneResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getListingPlatformReclone.');
    }

    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getListingPlatformReclone.');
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
      path: `/v1/listings/{id}/platforms/{platform}/reclone`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingPlatformRecloneResponseFromJSON(jsonValue));
  }

  /**
   * The latest relist-under-Crossly run for this listing on a platform (null when none).
   */
  async getListingPlatformReclone(requestParameters: GetListingPlatformRecloneRequest, initOverrides?: RequestInit): Promise<GetListingPlatformRecloneResponse> {
    const response = await this.getListingPlatformRecloneRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your app\'s listing (delist/update/relist) and order (submit_tracking, remove_tracking, cancel_order, refund_order, message_buyer) commands for this seller (default: open ones), oldest first.
   */
  async listListingCommandsRaw(requestParameters: ListListingCommandsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingCommandsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.state !== undefined) {
      queryParameters['state'] = requestParameters.state;
    }

    if (requestParameters.type !== undefined) {
      queryParameters['type'] = requestParameters.type;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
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
      path: `/v1/listing-commands`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingCommandsResponseFromJSON(jsonValue));
  }

  /**
   * Your app\'s listing (delist/update/relist) and order (submit_tracking, remove_tracking, cancel_order, refund_order, message_buyer) commands for this seller (default: open ones), oldest first.
   */
  async listListingCommands(requestParameters: ListListingCommandsRequest = {}, initOverrides?: RequestInit): Promise<ListListingCommandsResponse> {
    const response = await this.listListingCommandsRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
