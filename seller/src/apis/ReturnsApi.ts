import * as runtime from '../runtime.ts';
import {
  CreatePolicyReturnReceivedRequest,
  CreatePolicyReturnReceivedRequestFromJSON,
  CreatePolicyReturnReceivedRequestToJSON,
  CreatePolicyReturnReceivedResponse,
  CreatePolicyReturnReceivedResponseFromJSON,
  CreatePolicyReturnReceivedResponseToJSON,
  CreateReturnAcceptRequest,
  CreateReturnAcceptRequestFromJSON,
  CreateReturnAcceptRequestToJSON,
  CreateReturnAcceptResponse,
  CreateReturnAcceptResponseFromJSON,
  CreateReturnAcceptResponseToJSON,
  CreateReturnDeclineRequest,
  CreateReturnDeclineRequestFromJSON,
  CreateReturnDeclineRequestToJSON,
  CreateReturnLabelRequest,
  CreateReturnLabelRequestFromJSON,
  CreateReturnLabelRequestToJSON,
  CreateReturnLabelResponse,
  CreateReturnLabelResponseFromJSON,
  CreateReturnLabelResponseToJSON,
  CreateReturnRequest,
  CreateReturnRequestFromJSON,
  CreateReturnRequestToJSON,
  GetReturnBackToSellingResponse,
  GetReturnBackToSellingResponseFromJSON,
  GetReturnBackToSellingResponseToJSON,
  GetReturnRefundQuoteResponse,
  GetReturnRefundQuoteResponseFromJSON,
  GetReturnRefundQuoteResponseToJSON,
  GetReturnResponse,
  GetReturnResponseFromJSON,
  GetReturnResponseToJSON,
  ListPolicyReturnsResponse,
  ListPolicyReturnsResponseFromJSON,
  ListPolicyReturnsResponseToJSON,
  ListReturnsItem,
  ListReturnsItemFromJSON,
  ListReturnsItemToJSON,
  ListReturnsResponse,
  ListReturnsResponseFromJSON,
  ListReturnsResponseToJSON,
  UpdateOrderAssigneeByIdResponse,
  UpdateOrderAssigneeByIdResponseFromJSON,
  UpdateOrderAssigneeByIdResponseToJSON,
  UpdateOrderAssigneeResponse,
  UpdateOrderAssigneeResponseFromJSON,
  UpdateOrderAssigneeResponseToJSON,
  UpdateReturnRequest,
  UpdateReturnRequestFromJSON,
  UpdateReturnRequestToJSON,
} from '../models/index.ts';

export interface CreatePolicyReturnReceivedOperationRequest {
  id: string;
  createPolicyReturnReceivedRequest?: CreatePolicyReturnReceivedRequest;
}

export interface CreateReturnOperationRequest {
  createReturnRequest: CreateReturnRequest;
}

export interface CreateReturnAcceptOperationRequest {
  id: string;
  createReturnAcceptRequest?: CreateReturnAcceptRequest;
}

export interface CreateReturnDeclineOperationRequest {
  id: string;
  createReturnDeclineRequest: CreateReturnDeclineRequest;
}

export interface CreateReturnLabelOperationRequest {
  id: string;
  createReturnLabelRequest?: CreateReturnLabelRequest;
}

export interface CreateReturnLabelSendRequest {
  id: string;
}

export interface GetReturnRequest {
  id: string;
}

export interface GetReturnBackToSellingRequest {
  id: string;
}

export interface GetReturnRefundQuoteRequest {
  id: string;
}

export interface ListPolicyReturnsRequest {
  orderId?: string;
}

export interface ListReturnsRequest {
  status?: string;
  source?: ListReturnsSourceEnum;
  page?: number;
  limit?: number;
  assignee?: string;
}

export interface UpdateReturnOperationRequest {
  id: string;
  updateReturnRequest: UpdateReturnRequest;
}

export interface UpdateReturnAssigneeByIdRequest {
  id: string;
}

export class ReturnsApi extends runtime.BaseAPI {

  /**
   * Mark a return received: refunds the buyer, less the restocking or try fee you keep. `refundAs: \"store_credit\"` refunds it as store credit at your store (plus your return bonus) instead of to the card.
   */
  async createPolicyReturnReceivedRaw(requestParameters: CreatePolicyReturnReceivedOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePolicyReturnReceivedResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createPolicyReturnReceived.');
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
      path: `/v1/policy-returns/{id}/received`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePolicyReturnReceivedRequestToJSON(requestParameters.createPolicyReturnReceivedRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePolicyReturnReceivedResponseFromJSON(jsonValue));
  }

  /**
   * Mark a return received: refunds the buyer, less the restocking or try fee you keep. `refundAs: \"store_credit\"` refunds it as store credit at your store (plus your return bonus) instead of to the card.
   */
  async createPolicyReturnReceived(requestParameters: CreatePolicyReturnReceivedOperationRequest, initOverrides?: RequestInit): Promise<CreatePolicyReturnReceivedResponse> {
    const response = await this.createPolicyReturnReceivedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open a return record on an order (rejects if another open return exists).
   */
  async createReturnRaw(requestParameters: CreateReturnOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetReturnResponse>> {
    if (requestParameters.createReturnRequest === null || requestParameters.createReturnRequest === undefined) {
      throw new runtime.RequiredError('createReturnRequest','Required parameter requestParameters.createReturnRequest was null or undefined when calling createReturn.');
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
      path: `/v1/returns`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateReturnRequestToJSON(requestParameters.createReturnRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetReturnResponseFromJSON(jsonValue));
  }

  /**
   * Open a return record on an order (rejects if another open return exists).
   */
  async createReturn(requestParameters: CreateReturnOperationRequest, initOverrides?: RequestInit): Promise<GetReturnResponse> {
    const response = await this.createReturnRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accept a Crossly-marketplace return request: a prepaid return label to your return address (the buyer has 14 days to ship), a return record linked to it, and optionally a refund now (refund: { amount? } in dollars; needs orders:refund). Without one, the rest is refunded when the return is delivered. Safe to repeat. Crossposted orders: not_supported_on_platform.
   */
  async createReturnAcceptRaw(requestParameters: CreateReturnAcceptOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateReturnAcceptResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createReturnAccept.');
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
      path: `/v1/returns/{id}/accept`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateReturnAcceptRequestToJSON(requestParameters.createReturnAcceptRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateReturnAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Accept a Crossly-marketplace return request: a prepaid return label to your return address (the buyer has 14 days to ship), a return record linked to it, and optionally a refund now (refund: { amount? } in dollars; needs orders:refund). Without one, the rest is refunded when the return is delivered. Safe to repeat. Crossposted orders: not_supported_on_platform.
   */
  async createReturnAccept(requestParameters: CreateReturnAcceptOperationRequest, initOverrides?: RequestInit): Promise<CreateReturnAcceptResponse> {
    const response = await this.createReturnAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decline a Crossly-marketplace return request with a reason (required, 8-2000 chars), posted to the buyer as your response. It does not close the request: the buyer can reply or ask Crossly to decide. Not after the label is issued.
   */
  async createReturnDeclineRaw(requestParameters: CreateReturnDeclineOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListReturnsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createReturnDecline.');
    }

    if (requestParameters.createReturnDeclineRequest === null || requestParameters.createReturnDeclineRequest === undefined) {
      throw new runtime.RequiredError('createReturnDeclineRequest','Required parameter requestParameters.createReturnDeclineRequest was null or undefined when calling createReturnDecline.');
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
      path: `/v1/returns/{id}/decline`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateReturnDeclineRequestToJSON(requestParameters.createReturnDeclineRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListReturnsItemFromJSON(jsonValue));
  }

  /**
   * Decline a Crossly-marketplace return request with a reason (required, 8-2000 chars), posted to the buyer as your response. It does not close the request: the buyer can reply or ask Crossly to decide. Not after the label is issued.
   */
  async createReturnDecline(requestParameters: CreateReturnDeclineOperationRequest, initOverrides?: RequestInit): Promise<ListReturnsItem> {
    const response = await this.createReturnDeclineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buy a prepaid return label for a return record on any order (the order addresses swapped, paid from the shipping wallet). Returns the buyer-shareable label link; sendToBuyer posts it to the buyer through the order messages. A return that has its label returns it (alreadyPurchased).
   */
  async createReturnLabelRaw(requestParameters: CreateReturnLabelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateReturnLabelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createReturnLabel.');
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
      path: `/v1/returns/{id}/label`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateReturnLabelRequestToJSON(requestParameters.createReturnLabelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateReturnLabelResponseFromJSON(jsonValue));
  }

  /**
   * Buy a prepaid return label for a return record on any order (the order addresses swapped, paid from the shipping wallet). Returns the buyer-shareable label link; sendToBuyer posts it to the buyer through the order messages. A return that has its label returns it (alreadyPurchased).
   */
  async createReturnLabel(requestParameters: CreateReturnLabelOperationRequest, initOverrides?: RequestInit): Promise<CreateReturnLabelResponse> {
    const response = await this.createReturnLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send a return record\'s label link to the buyer through the order messages.
   */
  async createReturnLabelSendRaw(requestParameters: CreateReturnLabelSendRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateReturnLabelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createReturnLabelSend.');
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
      path: `/v1/returns/{id}/label/send`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateReturnLabelResponseFromJSON(jsonValue));
  }

  /**
   * Send a return record\'s label link to the buyer through the order messages.
   */
  async createReturnLabelSend(requestParameters: CreateReturnLabelSendRequest, initOverrides?: RequestInit): Promise<CreateReturnLabelResponse> {
    const response = await this.createReturnLabelSendRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one return record.
   */
  async getReturnRaw(requestParameters: GetReturnRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetReturnResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getReturn.');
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
      path: `/v1/returns/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetReturnResponseFromJSON(jsonValue));
  }

  /**
   * Get one return record.
   */
  async getReturn(requestParameters: GetReturnRequest, initOverrides?: RequestInit): Promise<GetReturnResponse> {
    const response = await this.getReturnRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What an inspected or restocked return can do next (\"Back to selling\"): relist on the marketplaces it came off (restockPrompt: republish with POST /v1/restock-prompts/{id}/republish), the condition downgrades (apply with the listing bulk update), and whether grading (worth >= $100), rentals and wholesale apply. choices lists what applies now. Read-only.
   */
  async getReturnBackToSellingRaw(requestParameters: GetReturnBackToSellingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetReturnBackToSellingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getReturnBackToSelling.');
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
      path: `/v1/returns/{id}/back-to-selling`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetReturnBackToSellingResponseFromJSON(jsonValue));
  }

  /**
   * What an inspected or restocked return can do next (\"Back to selling\"): relist on the marketplaces it came off (restockPrompt: republish with POST /v1/restock-prompts/{id}/republish), the condition downgrades (apply with the listing bulk update), and whether grading (worth >= $100), rentals and wholesale apply. choices lists what applies now. Read-only.
   */
  async getReturnBackToSelling(requestParameters: GetReturnBackToSellingRequest, initOverrides?: RequestInit): Promise<GetReturnBackToSellingResponse> {
    const response = await this.getReturnBackToSellingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What a refund on this return sends back, in cents: what is left on the order (capCents less refundedCents) less the restocking fee, plus the fee the store return policy would set (policy.percent / policy.cents).
   */
  async getReturnRefundQuoteRaw(requestParameters: GetReturnRefundQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetReturnRefundQuoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getReturnRefundQuote.');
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
      path: `/v1/returns/{id}/refund-quote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetReturnRefundQuoteResponseFromJSON(jsonValue));
  }

  /**
   * What a refund on this return sends back, in cents: what is left on the order (capCents less refundedCents) less the restocking fee, plus the fee the store return policy would set (policy.percent / policy.cents).
   */
  async getReturnRefundQuote(requestParameters: GetReturnRefundQuoteRequest, initOverrides?: RequestInit): Promise<GetReturnRefundQuoteResponse> {
    const response = await this.getReturnRefundQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns Crossly buyers opened under your return policy or try at home; filter by orderId.
   */
  async listPolicyReturnsRaw(requestParameters: ListPolicyReturnsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPolicyReturnsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.orderId !== undefined) {
      queryParameters['orderId'] = requestParameters.orderId;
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
      path: `/v1/policy-returns`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPolicyReturnsResponseFromJSON(jsonValue));
  }

  /**
   * Returns Crossly buyers opened under your return policy or try at home; filter by orderId.
   */
  async listPolicyReturns(requestParameters: ListPolicyReturnsRequest = {}, initOverrides?: RequestInit): Promise<ListPolicyReturnsResponse> {
    const response = await this.listPolicyReturnsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List returns. Default: your return records (the physical-return workflow), status=open|closed|<exact>. source=request: the OPEN return requests buyers made on the Crossly marketplace, newest first; accept or decline each with POST /v1/returns/{id}/accept | decline.
   */
  async listReturnsRaw(requestParameters: ListReturnsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListReturnsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.source !== undefined) {
      queryParameters['source'] = requestParameters.source;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.assignee !== undefined) {
      queryParameters['assignee'] = requestParameters.assignee;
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
      path: `/v1/returns`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListReturnsResponseFromJSON(jsonValue));
  }

  /**
   * List returns. Default: your return records (the physical-return workflow), status=open|closed|<exact>. source=request: the OPEN return requests buyers made on the Crossly marketplace, newest first; accept or decline each with POST /v1/returns/{id}/accept | decline.
   */
  async listReturns(requestParameters: ListReturnsRequest = {}, initOverrides?: RequestInit): Promise<ListReturnsResponse> {
    const response = await this.listReturnsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Transition return status (received/inspected/restocked) and bump inventory on restock.
   */
  async updateReturnRaw(requestParameters: UpdateReturnOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetReturnResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateReturn.');
    }

    if (requestParameters.updateReturnRequest === null || requestParameters.updateReturnRequest === undefined) {
      throw new runtime.RequiredError('updateReturnRequest','Required parameter requestParameters.updateReturnRequest was null or undefined when calling updateReturn.');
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
      path: `/v1/returns/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateReturnRequestToJSON(requestParameters.updateReturnRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetReturnResponseFromJSON(jsonValue));
  }

  /**
   * Transition return status (received/inspected/restocked) and bump inventory on restock.
   */
  async updateReturn(requestParameters: UpdateReturnOperationRequest, initOverrides?: RequestInit): Promise<GetReturnResponse> {
    const response = await this.updateReturnRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Assign many returns to a teammate, round robin across several, or unassign them (null).
   */
  async updateReturnAssigneeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateOrderAssigneeResponse>> {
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
      path: `/v1/returns/assignee`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateOrderAssigneeResponseFromJSON(jsonValue));
  }

  /**
   * Assign many returns to a teammate, round robin across several, or unassign them (null).
   */
  async updateReturnAssignee(initOverrides?: RequestInit): Promise<UpdateOrderAssigneeResponse> {
    const response = await this.updateReturnAssigneeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Assign one return to a teammate, or unassign it (null).
   */
  async updateReturnAssigneeByIdRaw(requestParameters: UpdateReturnAssigneeByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateOrderAssigneeByIdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateReturnAssigneeById.');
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
      path: `/v1/returns/{id}/assignee`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateOrderAssigneeByIdResponseFromJSON(jsonValue));
  }

  /**
   * Assign one return to a teammate, or unassign it (null).
   */
  async updateReturnAssigneeById(requestParameters: UpdateReturnAssigneeByIdRequest, initOverrides?: RequestInit): Promise<UpdateOrderAssigneeByIdResponse> {
    const response = await this.updateReturnAssigneeByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListReturnsSourceEnum {
  Request = 'request'
}
