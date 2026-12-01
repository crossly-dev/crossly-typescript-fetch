import * as runtime from '../runtime.ts';
import {
  CreateMarketingCampaignPreviewRequest,
  CreateMarketingCampaignPreviewRequestFromJSON,
  CreateMarketingCampaignPreviewRequestToJSON,
  CreateMarketingCampaignPreviewResponse,
  CreateMarketingCampaignPreviewResponseFromJSON,
  CreateMarketingCampaignPreviewResponseToJSON,
  CreateMarketingCampaignTestResponse,
  CreateMarketingCampaignTestResponseFromJSON,
  CreateMarketingCampaignTestResponseToJSON,
  CreateMarketingSegmentPreviewResponse,
  CreateMarketingSegmentPreviewResponseFromJSON,
  CreateMarketingSegmentPreviewResponseToJSON,
  CreateMarketingSubscriberImportResponse,
  CreateMarketingSubscriberImportResponseFromJSON,
  CreateMarketingSubscriberImportResponseToJSON,
  ListMarketingCampaignSendsResponse,
  ListMarketingCampaignSendsResponseFromJSON,
  ListMarketingCampaignSendsResponseToJSON,
  ListMarketingCampaignsResponse,
  ListMarketingCampaignsResponseFromJSON,
  ListMarketingCampaignsResponseToJSON,
  ListMarketingFlowsResponse,
  ListMarketingFlowsResponseFromJSON,
  ListMarketingFlowsResponseToJSON,
  ListMarketingSegmentsResponse,
  ListMarketingSegmentsResponseFromJSON,
  ListMarketingSegmentsResponseToJSON,
  ListMarketingSubscribersResponse,
  ListMarketingSubscribersResponseFromJSON,
  ListMarketingSubscribersResponseToJSON,
  MarketingCampaignResponse,
  MarketingCampaignResponseFromJSON,
  MarketingCampaignResponseToJSON,
  MarketingSegmentResponse,
  MarketingSegmentResponseFromJSON,
  MarketingSegmentResponseToJSON,
  MarketingSubscriberResponse,
  MarketingSubscriberResponseFromJSON,
  MarketingSubscriberResponseToJSON,
  UpdateMarketingFlowResponse,
  UpdateMarketingFlowResponseFromJSON,
  UpdateMarketingFlowResponseToJSON,
} from '../models/index.ts';

export interface CreateMarketingCampaignCancelRequest {
  id: string;
}

export interface CreateMarketingCampaignPreviewOperationRequest {
  createMarketingCampaignPreviewRequest?: CreateMarketingCampaignPreviewRequest;
}

export interface CreateMarketingCampaignPreviewByIdRequest {
  id: string;
  createMarketingCampaignPreviewRequest?: CreateMarketingCampaignPreviewRequest;
}

export interface CreateMarketingCampaignSendRequest {
  id: string;
}

export interface CreateMarketingCampaignTestRequest {
  id: string;
}

export interface CreateMarketingSegmentMemberRequest {
  id: string;
}

export interface CreateMarketingSubscriberUnsubscribeRequest {
  id: string;
}

export interface DeleteMarketingCampaignRequest {
  id: string;
}

export interface DeleteMarketingSegmentRequest {
  id: string;
}

export interface GetMarketingCampaignRequest {
  id: string;
}

export interface GetMarketingSegmentRequest {
  id: string;
}

export interface ListMarketingCampaignSendsRequest {
  id: string;
}

export interface UpdateMarketingCampaignRequest {
  id: string;
}

export interface UpdateMarketingFlowRequest {
  kind: UpdateMarketingFlowKindEnum;
}

export interface UpdateMarketingSegmentRequest {
  id: string;
}

export interface UpdateMarketingSubscriberTagRequest {
  id: string;
}

export class MarketingApi extends runtime.BaseAPI {

  /**
   * Create a draft campaign: `{ name, subject?, preheader?, blocks?, audience?: { kind: subscribers } | { kind: segment, segmentId }, footerAddress?, credentialId? }`. Blocks: hero, text, listings (picks, newest or a saved listings view), discount (a code), live (a show), drop, button. Nothing is sent until …/send.
   */
  async createMarketingCampaignRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingCampaignResponse>> {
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
      path: `/v1/marketing/campaigns`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Create a draft campaign: `{ name, subject?, preheader?, blocks?, audience?: { kind: subscribers } | { kind: segment, segmentId }, footerAddress?, credentialId? }`. Blocks: hero, text, listings (picks, newest or a saved listings view), discount (a code), live (a show), drop, button. Nothing is sent until …/send.
   */
  async createMarketingCampaign(initOverrides?: RequestInit): Promise<MarketingCampaignResponse> {
    const response = await this.createMarketingCampaignRaw(initOverrides);
    return await response.value();
  }

  /**
   * Unschedule a scheduled campaign (it goes back to draft) or stop one that is sending (what went stays sent).
   */
  async createMarketingCampaignCancelRaw(requestParameters: CreateMarketingCampaignCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingCampaignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createMarketingCampaignCancel.');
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
      path: `/v1/marketing/campaigns/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Unschedule a scheduled campaign (it goes back to draft) or stop one that is sending (what went stays sent).
   */
  async createMarketingCampaignCancel(requestParameters: CreateMarketingCampaignCancelRequest, initOverrides?: RequestInit): Promise<MarketingCampaignResponse> {
    const response = await this.createMarketingCampaignCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Preview unsaved campaign content (`{ edits }`: any create fields): who would get it and the rendered email, plus blocks that do not resolve. Nothing is saved.
   */
  async createMarketingCampaignPreviewRaw(requestParameters: CreateMarketingCampaignPreviewOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMarketingCampaignPreviewResponse>> {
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
      path: `/v1/marketing/campaigns/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMarketingCampaignPreviewRequestToJSON(requestParameters.createMarketingCampaignPreviewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMarketingCampaignPreviewResponseFromJSON(jsonValue));
  }

  /**
   * Preview unsaved campaign content (`{ edits }`: any create fields): who would get it and the rendered email, plus blocks that do not resolve. Nothing is saved.
   */
  async createMarketingCampaignPreview(requestParameters: CreateMarketingCampaignPreviewOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateMarketingCampaignPreviewResponse> {
    const response = await this.createMarketingCampaignPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Who would get it (eligible, skipped) and the email rendered for one sample address, plus any block that does not resolve (a code that ended, a show that is over). `{ edits? }` previews unsaved changes.
   */
  async createMarketingCampaignPreviewByIdRaw(requestParameters: CreateMarketingCampaignPreviewByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMarketingCampaignPreviewResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createMarketingCampaignPreviewById.');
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
      path: `/v1/marketing/campaigns/{id}/preview`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMarketingCampaignPreviewRequestToJSON(requestParameters.createMarketingCampaignPreviewRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMarketingCampaignPreviewResponseFromJSON(jsonValue));
  }

  /**
   * Who would get it (eligible, skipped) and the email rendered for one sample address, plus any block that does not resolve (a code that ended, a show that is over). `{ edits? }` previews unsaved changes.
   */
  async createMarketingCampaignPreviewById(requestParameters: CreateMarketingCampaignPreviewByIdRequest, initOverrides?: RequestInit): Promise<CreateMarketingCampaignPreviewResponse> {
    const response = await this.createMarketingCampaignPreviewByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send a draft now or schedule it: `{ scheduledAt? }` (ISO time, at most 60 days ahead; omitted = now). It emails real people from the store’s own sender: agents stage it as the campaigns_send agent change for a person to approve.
   */
  async createMarketingCampaignSendRaw(requestParameters: CreateMarketingCampaignSendRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingCampaignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createMarketingCampaignSend.');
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
      path: `/v1/marketing/campaigns/{id}/send`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Send a draft now or schedule it: `{ scheduledAt? }` (ISO time, at most 60 days ahead; omitted = now). It emails real people from the store’s own sender: agents stage it as the campaigns_send agent change for a person to approve.
   */
  async createMarketingCampaignSend(requestParameters: CreateMarketingCampaignSendRequest, initOverrides?: RequestInit): Promise<MarketingCampaignResponse> {
    const response = await this.createMarketingCampaignSendRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send the campaign to one address (`{ email }`), subject marked [Test], from the store’s own sender.
   */
  async createMarketingCampaignTestRaw(requestParameters: CreateMarketingCampaignTestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMarketingCampaignTestResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createMarketingCampaignTest.');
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
      path: `/v1/marketing/campaigns/{id}/test`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMarketingCampaignTestResponseFromJSON(jsonValue));
  }

  /**
   * Send the campaign to one address (`{ email }`), subject marked [Test], from the store’s own sender.
   */
  async createMarketingCampaignTest(requestParameters: CreateMarketingCampaignTestRequest, initOverrides?: RequestInit): Promise<CreateMarketingCampaignTestResponse> {
    const response = await this.createMarketingCampaignTestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a segment: `{ name, rules: { match: all|any, conditions: [{ field, op, value }], includeHandles?, includeEmails? } }`. Fields: orders_count, total_spent_cents, last_order_days, loyalty_tier, watched_not_bought, bought_category, bought_brand, subscriber_source, subscribed, subscriber_tag, store_credit_cents, rental_customer, wholesale_buyer.
   */
  async createMarketingSegmentRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingSegmentResponse>> {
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
      path: `/v1/marketing/segments`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingSegmentResponseFromJSON(jsonValue));
  }

  /**
   * Create a segment: `{ name, rules: { match: all|any, conditions: [{ field, op, value }], includeHandles?, includeEmails? } }`. Fields: orders_count, total_spent_cents, last_order_days, loyalty_tier, watched_not_bought, bought_category, bought_brand, subscriber_source, subscribed, subscriber_tag, store_credit_cents, rental_customer, wholesale_buyer.
   */
  async createMarketingSegment(initOverrides?: RequestInit): Promise<MarketingSegmentResponse> {
    const response = await this.createMarketingSegmentRaw(initOverrides);
    return await response.value();
  }

  /**
   * Add customers to a segment by hand: `{ handles?: string[], emails?: string[] }` (≤ 500 each). They are members whatever the conditions say.
   */
  async createMarketingSegmentMemberRaw(requestParameters: CreateMarketingSegmentMemberRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingSegmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createMarketingSegmentMember.');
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
      path: `/v1/marketing/segments/{id}/members`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingSegmentResponseFromJSON(jsonValue));
  }

  /**
   * Add customers to a segment by hand: `{ handles?: string[], emails?: string[] }` (≤ 500 each). They are members whatever the conditions say.
   */
  async createMarketingSegmentMember(requestParameters: CreateMarketingSegmentMemberRequest, initOverrides?: RequestInit): Promise<MarketingSegmentResponse> {
    const response = await this.createMarketingSegmentMemberRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Count who a rule set would hold, without saving it: `{ count, subscribedCount, sample, truncated }`.
   */
  async createMarketingSegmentPreviewRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMarketingSegmentPreviewResponse>> {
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
      path: `/v1/marketing/segments/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMarketingSegmentPreviewResponseFromJSON(jsonValue));
  }

  /**
   * Count who a rule set would hold, without saving it: `{ count, subscribedCount, sample, truncated }`.
   */
  async createMarketingSegmentPreview(initOverrides?: RequestInit): Promise<CreateMarketingSegmentPreviewResponse> {
    const response = await this.createMarketingSegmentPreviewRaw(initOverrides);
    return await response.value();
  }

  /**
   * Add one address to the store’s list: `{ email, name?, tags?, attested: true }`. `attested` confirms the person agreed to get the store’s emails. Someone who unsubscribed cannot be re-added.
   */
  async createMarketingSubscriberRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingSubscriberResponse>> {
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
      path: `/v1/marketing/subscribers`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingSubscriberResponseFromJSON(jsonValue));
  }

  /**
   * Add one address to the store’s list: `{ email, name?, tags?, attested: true }`. `attested` confirms the person agreed to get the store’s emails. Someone who unsubscribed cannot be re-added.
   */
  async createMarketingSubscriber(initOverrides?: RequestInit): Promise<MarketingSubscriberResponse> {
    const response = await this.createMarketingSubscriberRaw(initOverrides);
    return await response.value();
  }

  /**
   * Import up to 5,000 addresses: `{ rows: [{ email, name?, tags? }], tags?, attested: true }`. Answers how many were added and updated, and each skipped row (invalid, duplicate, or a person who unsubscribed).
   */
  async createMarketingSubscriberImportRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMarketingSubscriberImportResponse>> {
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
      path: `/v1/marketing/subscribers/import`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMarketingSubscriberImportResponseFromJSON(jsonValue));
  }

  /**
   * Import up to 5,000 addresses: `{ rows: [{ email, name?, tags? }], tags?, attested: true }`. Answers how many were added and updated, and each skipped row (invalid, duplicate, or a person who unsubscribed).
   */
  async createMarketingSubscriberImport(initOverrides?: RequestInit): Promise<CreateMarketingSubscriberImportResponse> {
    const response = await this.createMarketingSubscriberImportRaw(initOverrides);
    return await response.value();
  }

  /**
   * Take a subscriber off the store’s list. Only the person can join again, from the store’s site.
   */
  async createMarketingSubscriberUnsubscribeRaw(requestParameters: CreateMarketingSubscriberUnsubscribeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingSubscriberResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createMarketingSubscriberUnsubscribe.');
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
      path: `/v1/marketing/subscribers/{id}/unsubscribe`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingSubscriberResponseFromJSON(jsonValue));
  }

  /**
   * Take a subscriber off the store’s list. Only the person can join again, from the store’s site.
   */
  async createMarketingSubscriberUnsubscribe(requestParameters: CreateMarketingSubscriberUnsubscribeRequest, initOverrides?: RequestInit): Promise<MarketingSubscriberResponse> {
    const response = await this.createMarketingSubscriberUnsubscribeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a draft or canceled campaign. A sent campaign keeps its results.
   */
  async deleteMarketingCampaignRaw(requestParameters: DeleteMarketingCampaignRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteMarketingCampaign.');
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
      path: `/v1/marketing/campaigns/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Delete a draft or canceled campaign. A sent campaign keeps its results.
   */
  async deleteMarketingCampaign(requestParameters: DeleteMarketingCampaignRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteMarketingCampaignRaw(requestParameters, initOverrides);
  }

  /**
   * Delete a segment. A discount code kept to it stops applying until another segment is picked.
   */
  async deleteMarketingSegmentRaw(requestParameters: DeleteMarketingSegmentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteMarketingSegment.');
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
      path: `/v1/marketing/segments/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Delete a segment. A discount code kept to it stops applying until another segment is picked.
   */
  async deleteMarketingSegment(requestParameters: DeleteMarketingSegmentRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteMarketingSegmentRaw(requestParameters, initOverrides);
  }

  /**
   * One campaign: its content, audience, status and counts.
   */
  async getMarketingCampaignRaw(requestParameters: GetMarketingCampaignRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingCampaignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getMarketingCampaign.');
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
      path: `/v1/marketing/campaigns/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingCampaignResponseFromJSON(jsonValue));
  }

  /**
   * One campaign: its content, audience, status and counts.
   */
  async getMarketingCampaign(requestParameters: GetMarketingCampaignRequest, initOverrides?: RequestInit): Promise<MarketingCampaignResponse> {
    const response = await this.getMarketingCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One segment.
   */
  async getMarketingSegmentRaw(requestParameters: GetMarketingSegmentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingSegmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getMarketingSegment.');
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
      path: `/v1/marketing/segments/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingSegmentResponseFromJSON(jsonValue));
  }

  /**
   * One segment.
   */
  async getMarketingSegment(requestParameters: GetMarketingSegmentRequest, initOverrides?: RequestInit): Promise<MarketingSegmentResponse> {
    const response = await this.getMarketingSegmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The per-recipient log: each address with its status (queued, sent, skipped and why, failed) and when it was opened and clicked. `?status&page&pageSize` (≤ 200).
   */
  async listMarketingCampaignSendsRaw(requestParameters: ListMarketingCampaignSendsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketingCampaignSendsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listMarketingCampaignSends.');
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
      path: `/v1/marketing/campaigns/{id}/sends`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketingCampaignSendsResponseFromJSON(jsonValue));
  }

  /**
   * The per-recipient log: each address with its status (queued, sent, skipped and why, failed) and when it was opened and clicked. `?status&page&pageSize` (≤ 200).
   */
  async listMarketingCampaignSends(requestParameters: ListMarketingCampaignSendsRequest, initOverrides?: RequestInit): Promise<ListMarketingCampaignSendsResponse> {
    const response = await this.listMarketingCampaignSendsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store’s email campaigns, newest first, each with its status and counts (sent, opened, clicked, unsubscribed). Filters: `q` (name), `status`, `page`, `pageSize` (≤ 100).
   */
  async listMarketingCampaignsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketingCampaignsResponse>> {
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
      path: `/v1/marketing/campaigns`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketingCampaignsResponseFromJSON(jsonValue));
  }

  /**
   * The store’s email campaigns, newest first, each with its status and counts (sent, opened, clicked, unsubscribed). Filters: `q` (name), `status`, `page`, `pageSize` (≤ 100).
   */
  async listMarketingCampaigns(initOverrides?: RequestInit): Promise<ListMarketingCampaignsResponse> {
    const response = await this.listMarketingCampaignsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store’s five prebuilt email flows (abandoned cart, browse abandonment, win-back, back in stock, post-purchase): on or off, delay, auto-code, subject and intro.
   */
  async listMarketingFlowsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketingFlowsResponse>> {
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
      path: `/v1/marketing/flows`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketingFlowsResponseFromJSON(jsonValue));
  }

  /**
   * The store’s five prebuilt email flows (abandoned cart, browse abandonment, win-back, back in stock, post-purchase): on or off, delay, auto-code, subject and intro.
   */
  async listMarketingFlows(initOverrides?: RequestInit): Promise<ListMarketingFlowsResponse> {
    const response = await this.listMarketingFlowsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store’s segments, newest first, each with its rules and last member count.
   */
  async listMarketingSegmentsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketingSegmentsResponse>> {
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
      path: `/v1/marketing/segments`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketingSegmentsResponseFromJSON(jsonValue));
  }

  /**
   * The store’s segments, newest first, each with its rules and last member count.
   */
  async listMarketingSegments(initOverrides?: RequestInit): Promise<ListMarketingSegmentsResponse> {
    const response = await this.listMarketingSegmentsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store’s email list, newest first. Filters: `q` (email or name), `source`, `status` (subscribed | unsubscribed | all; default subscribed), `tag`, `sort` (newest | oldest | email), `page`, `pageSize` (≤ 100).
   */
  async listMarketingSubscribersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketingSubscribersResponse>> {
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
      path: `/v1/marketing/subscribers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketingSubscribersResponseFromJSON(jsonValue));
  }

  /**
   * The store’s email list, newest first. Filters: `q` (email or name), `source`, `status` (subscribed | unsubscribed | all; default subscribed), `tag`, `sort` (newest | oldest | email), `page`, `pageSize` (≤ 100).
   */
  async listMarketingSubscribers(initOverrides?: RequestInit): Promise<ListMarketingSubscribersResponse> {
    const response = await this.listMarketingSubscribersRaw(initOverrides);
    return await response.value();
  }

  /**
   * Change a draft campaign (any field of create). A scheduled campaign must be unscheduled (…/cancel) first.
   */
  async updateMarketingCampaignRaw(requestParameters: UpdateMarketingCampaignRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingCampaignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateMarketingCampaign.');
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
      path: `/v1/marketing/campaigns/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Change a draft campaign (any field of create). A scheduled campaign must be unscheduled (…/cancel) first.
   */
  async updateMarketingCampaign(requestParameters: UpdateMarketingCampaignRequest, initOverrides?: RequestInit): Promise<MarketingCampaignResponse> {
    const response = await this.updateMarketingCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a flow: `{ enabled?, delay?, autoCode?: { enabled, percentOff }, subject?, intro?, footerAddress? }`. Delay is in the flow’s unit (hours, or days for win-back and post-purchase). Switching on needs a postal address and an email sender for the store.
   */
  async updateMarketingFlowRaw(requestParameters: UpdateMarketingFlowRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateMarketingFlowResponse>> {
    if (requestParameters.kind === null || requestParameters.kind === undefined) {
      throw new runtime.RequiredError('kind','Required parameter requestParameters.kind was null or undefined when calling updateMarketingFlow.');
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
      path: `/v1/marketing/flows/{kind}`.replace(`{${"kind"}}`, encodeURIComponent(String(requestParameters.kind))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateMarketingFlowResponseFromJSON(jsonValue));
  }

  /**
   * Change a flow: `{ enabled?, delay?, autoCode?: { enabled, percentOff }, subject?, intro?, footerAddress? }`. Delay is in the flow’s unit (hours, or days for win-back and post-purchase). Switching on needs a postal address and an email sender for the store.
   */
  async updateMarketingFlow(requestParameters: UpdateMarketingFlowRequest, initOverrides?: RequestInit): Promise<UpdateMarketingFlowResponse> {
    const response = await this.updateMarketingFlowRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename a segment or replace its rules: `{ name?, rules? }`. The member count is refreshed.
   */
  async updateMarketingSegmentRaw(requestParameters: UpdateMarketingSegmentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingSegmentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateMarketingSegment.');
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
      path: `/v1/marketing/segments/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingSegmentResponseFromJSON(jsonValue));
  }

  /**
   * Rename a segment or replace its rules: `{ name?, rules? }`. The member count is refreshed.
   */
  async updateMarketingSegment(requestParameters: UpdateMarketingSegmentRequest, initOverrides?: RequestInit): Promise<MarketingSegmentResponse> {
    const response = await this.updateMarketingSegmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace a subscriber’s tags: `{ tags: string[] }` (≤ 20).
   */
  async updateMarketingSubscriberTagRaw(requestParameters: UpdateMarketingSubscriberTagRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<MarketingSubscriberResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateMarketingSubscriberTag.');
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
      path: `/v1/marketing/subscribers/{id}/tags`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => MarketingSubscriberResponseFromJSON(jsonValue));
  }

  /**
   * Replace a subscriber’s tags: `{ tags: string[] }` (≤ 20).
   */
  async updateMarketingSubscriberTag(requestParameters: UpdateMarketingSubscriberTagRequest, initOverrides?: RequestInit): Promise<MarketingSubscriberResponse> {
    const response = await this.updateMarketingSubscriberTagRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum UpdateMarketingFlowKindEnum {
  AbandonedCart = 'abandoned_cart',
  BrowseAbandon = 'browse_abandon',
  WinBack = 'win_back',
  BackInStock = 'back_in_stock',
  PostPurchase = 'post_purchase'
}
