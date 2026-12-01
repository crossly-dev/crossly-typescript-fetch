import * as runtime from '../runtime.ts';
import {
  CreateLookbookCampaignPreviewResponse,
  CreateLookbookCampaignPreviewResponseFromJSON,
  CreateLookbookCampaignPreviewResponseToJSON,
  CreateLookbookCampaignRequest,
  CreateLookbookCampaignRequestFromJSON,
  CreateLookbookCampaignRequestToJSON,
  CreateLookbookRequest,
  CreateLookbookRequestFromJSON,
  CreateLookbookRequestToJSON,
  CreateLookbookResponse,
  CreateLookbookResponseFromJSON,
  CreateLookbookResponseToJSON,
  CreateLookbookShareLinkRequest,
  CreateLookbookShareLinkRequestFromJSON,
  CreateLookbookShareLinkRequestToJSON,
  CreateLookbookShareLinkResponse,
  CreateLookbookShareLinkResponseFromJSON,
  CreateLookbookShareLinkResponseToJSON,
  CreatePrintMailJobConfirmRequest,
  CreatePrintMailJobConfirmRequestFromJSON,
  CreatePrintMailJobConfirmRequestToJSON,
  CreatePrintMailJobConfirmResponse,
  CreatePrintMailJobConfirmResponseFromJSON,
  CreatePrintMailJobConfirmResponseToJSON,
  CreatePrintMailJobRequest,
  CreatePrintMailJobRequestFromJSON,
  CreatePrintMailJobRequestToJSON,
  CreatePrintMailJobResponse,
  CreatePrintMailJobResponseFromJSON,
  CreatePrintMailJobResponseToJSON,
  GetLookbookDesignResponse,
  GetLookbookDesignResponseFromJSON,
  GetLookbookDesignResponseToJSON,
  ListEmailProvidersResponse,
  ListEmailProvidersResponseFromJSON,
  ListEmailProvidersResponseToJSON,
  ListLookbookCampaignRecipientsResponse,
  ListLookbookCampaignRecipientsResponseFromJSON,
  ListLookbookCampaignRecipientsResponseToJSON,
  ListLookbookCampaignsResponse,
  ListLookbookCampaignsResponseFromJSON,
  ListLookbookCampaignsResponseToJSON,
  ListLookbooksResponse,
  ListLookbooksResponseFromJSON,
  ListLookbooksResponseToJSON,
  ListPrintMailJobsResponse,
  ListPrintMailJobsResponseFromJSON,
  ListPrintMailJobsResponseToJSON,
  LookbookCampaignResponse,
  LookbookCampaignResponseFromJSON,
  LookbookCampaignResponseToJSON,
  UpdateEmailProviderUsRequest,
  UpdateEmailProviderUsRequestFromJSON,
  UpdateEmailProviderUsRequestToJSON,
  UpdateEmailProviderUsResponse,
  UpdateEmailProviderUsResponseFromJSON,
  UpdateEmailProviderUsResponseToJSON,
  UpdateLookbookDesignRequest,
  UpdateLookbookDesignRequestFromJSON,
  UpdateLookbookDesignRequestToJSON,
  UpdateLookbookDesignResponse,
  UpdateLookbookDesignResponseFromJSON,
  UpdateLookbookDesignResponseToJSON,
} from '../models/index.ts';

export interface CreateLookbookOperationRequest {
  createLookbookRequest?: CreateLookbookRequest;
}

export interface CreateLookbookCampaignOperationRequest {
  createLookbookCampaignRequest?: CreateLookbookCampaignRequest;
}

export interface CreateLookbookCampaignCancelRequest {
  id: string;
}

export interface CreateLookbookCampaignPreviewRequest {
  createLookbookCampaignRequest?: CreateLookbookCampaignRequest;
}

export interface CreateLookbookShareLinkOperationRequest {
  id: string;
  createLookbookShareLinkRequest?: CreateLookbookShareLinkRequest;
}

export interface CreatePrintMailJobOperationRequest {
  createPrintMailJobRequest?: CreatePrintMailJobRequest;
}

export interface CreatePrintMailJobConfirmOperationRequest {
  id: string;
  createPrintMailJobConfirmRequest?: CreatePrintMailJobConfirmRequest;
}

export interface GetLookbookCampaignRequest {
  id: string;
}

export interface GetLookbookDesignRequest {
  id: string;
}

export interface ListLookbookCampaignRecipientsRequest {
  id: string;
  page?: number;
  limit?: number;
  status?: ListLookbookCampaignRecipientsStatusEnum;
}

export interface ListLookbookCampaignsRequest {
  collectionId?: string;
}

export interface UpdateEmailProviderUsOperationRequest {
  id: string;
  updateEmailProviderUsRequest?: UpdateEmailProviderUsRequest;
}

export interface UpdateLookbookDesignOperationRequest {
  id: string;
  updateLookbookDesignRequest?: UpdateLookbookDesignRequest;
}

export class LookbooksApi extends runtime.BaseAPI {

  /**
   * Create a lookbook. Pass templateId (classic, editorial, hero, magazine, drop, sale, postcard) to start it from a template styled with your storefront brand kit.
   */
  async createLookbookRaw(requestParameters: CreateLookbookOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLookbookResponse>> {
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
      path: `/v1/lookbooks`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLookbookRequestToJSON(requestParameters.createLookbookRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLookbookResponseFromJSON(jsonValue));
  }

  /**
   * Create a lookbook. Pass templateId (classic, editorial, hero, magazine, drop, sale, postcard) to start it from a template styled with your storefront brand kit.
   */
  async createLookbook(requestParameters: CreateLookbookOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateLookbookResponse> {
    const response = await this.createLookbookRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Email a lookbook to customers now or at scheduledAt. Audience kind subscribers | all | repeat | segment {filters} | handles {handles}; only people with marketing consent who have not unsubscribed receive it.
   */
  async createLookbookCampaignRaw(requestParameters: CreateLookbookCampaignOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LookbookCampaignResponse>> {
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
      path: `/v1/lookbook-campaigns`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLookbookCampaignRequestToJSON(requestParameters.createLookbookCampaignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LookbookCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Email a lookbook to customers now or at scheduledAt. Audience kind subscribers | all | repeat | segment {filters} | handles {handles}; only people with marketing consent who have not unsubscribed receive it.
   */
  async createLookbookCampaign(requestParameters: CreateLookbookCampaignOperationRequest = {}, initOverrides?: RequestInit): Promise<LookbookCampaignResponse> {
    const response = await this.createLookbookCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel a scheduled campaign or stop one that is sending (emails already sent stay sent).
   */
  async createLookbookCampaignCancelRaw(requestParameters: CreateLookbookCampaignCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LookbookCampaignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLookbookCampaignCancel.');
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
      path: `/v1/lookbook-campaigns/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LookbookCampaignResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a scheduled campaign or stop one that is sending (emails already sent stay sent).
   */
  async createLookbookCampaignCancel(requestParameters: CreateLookbookCampaignCancelRequest, initOverrides?: RequestInit): Promise<LookbookCampaignResponse> {
    const response = await this.createLookbookCampaignCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Preview a lookbook email campaign without sending: how many of the audience can receive it (opted in, not suppressed) and the rendered HTML/text.
   */
  async createLookbookCampaignPreviewRaw(requestParameters: CreateLookbookCampaignPreviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLookbookCampaignPreviewResponse>> {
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
      path: `/v1/lookbook-campaigns/preview`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLookbookCampaignRequestToJSON(requestParameters.createLookbookCampaignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLookbookCampaignPreviewResponseFromJSON(jsonValue));
  }

  /**
   * Preview a lookbook email campaign without sending: how many of the audience can receive it (opted in, not suppressed) and the rendered HTML/text.
   */
  async createLookbookCampaignPreview(requestParameters: CreateLookbookCampaignPreviewRequest = {}, initOverrides?: RequestInit): Promise<CreateLookbookCampaignPreviewResponse> {
    const response = await this.createLookbookCampaignPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make a share link for someone without a Crossly login: role view, comment or edit; expires after ttlHours (1 to 2160, default 168). The url is shown once.
   */
  async createLookbookShareLinkRaw(requestParameters: CreateLookbookShareLinkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateLookbookShareLinkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createLookbookShareLink.');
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
      path: `/v1/lookbooks/{id}/share-links`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLookbookShareLinkRequestToJSON(requestParameters.createLookbookShareLinkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateLookbookShareLinkResponseFromJSON(jsonValue));
  }

  /**
   * Make a share link for someone without a Crossly login: role view, comment or edit; expires after ttlHours (1 to 2160, default 168). The url is shown once.
   */
  async createLookbookShareLink(requestParameters: CreateLookbookShareLinkOperationRequest, initOverrides?: RequestInit): Promise<CreateLookbookShareLinkResponse> {
    const response = await this.createLookbookShareLinkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Draft a printed lookbook mailing (beta): renders the print-ready PDF with bleed and estimates the cost from your per-piece price. Mails nothing until confirmed.
   */
  async createPrintMailJobRaw(requestParameters: CreatePrintMailJobOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePrintMailJobResponse>> {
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
      path: `/v1/print-mail/jobs`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePrintMailJobRequestToJSON(requestParameters.createPrintMailJobRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePrintMailJobResponseFromJSON(jsonValue));
  }

  /**
   * Draft a printed lookbook mailing (beta): renders the print-ready PDF with bleed and estimates the cost from your per-piece price. Mails nothing until confirmed.
   */
  async createPrintMailJob(requestParameters: CreatePrintMailJobOperationRequest = {}, initOverrides?: RequestInit): Promise<CreatePrintMailJobResponse> {
    const response = await this.createPrintMailJobRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Confirm a drafted print job: acknowledgeCharges must be true and pieces must equal the job\'s piece count. Your Lob or PostGrid account is billed.
   */
  async createPrintMailJobConfirmRaw(requestParameters: CreatePrintMailJobConfirmOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePrintMailJobConfirmResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createPrintMailJobConfirm.');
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
      path: `/v1/print-mail/jobs/{id}/confirm`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePrintMailJobConfirmRequestToJSON(requestParameters.createPrintMailJobConfirmRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePrintMailJobConfirmResponseFromJSON(jsonValue));
  }

  /**
   * Confirm a drafted print job: acknowledgeCharges must be true and pieces must equal the job\'s piece count. Your Lob or PostGrid account is billed.
   */
  async createPrintMailJobConfirm(requestParameters: CreatePrintMailJobConfirmOperationRequest, initOverrides?: RequestInit): Promise<CreatePrintMailJobConfirmResponse> {
    const response = await this.createPrintMailJobConfirmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One lookbook campaign and its counts.
   */
  async getLookbookCampaignRaw(requestParameters: GetLookbookCampaignRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LookbookCampaignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getLookbookCampaign.');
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
      path: `/v1/lookbook-campaigns/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LookbookCampaignResponseFromJSON(jsonValue));
  }

  /**
   * One lookbook campaign and its counts.
   */
  async getLookbookCampaign(requestParameters: GetLookbookCampaignRequest, initOverrides?: RequestInit): Promise<LookbookCampaignResponse> {
    const response = await this.getLookbookCampaignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A lookbook design document (pages of text, photo, listing, shape and sticker elements) with live listing title/price/photo, your brand kit and rendered page images.
   */
  async getLookbookDesignRaw(requestParameters: GetLookbookDesignRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLookbookDesignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getLookbookDesign.');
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
      path: `/v1/lookbooks/{id}/design`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLookbookDesignResponseFromJSON(jsonValue));
  }

  /**
   * A lookbook design document (pages of text, photo, listing, shape and sticker elements) with live listing title/price/photo, your brand kit and rendered page images.
   */
  async getLookbookDesign(requestParameters: GetLookbookDesignRequest, initOverrides?: RequestInit): Promise<GetLookbookDesignResponse> {
    const response = await this.getLookbookDesignRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your BYOK email providers (SMTP, Mailgun, SendGrid, SES, Resend, Postmark, Brevo, Mailjet, SparkPost, MailerSend, Mandrill, Plunk and more): label, from address, default, last test. Secrets are never returned.
   */
  async listEmailProvidersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListEmailProvidersResponse>> {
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
      path: `/v1/email-providers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListEmailProvidersResponseFromJSON(jsonValue));
  }

  /**
   * Your BYOK email providers (SMTP, Mailgun, SendGrid, SES, Resend, Postmark, Brevo, Mailjet, SparkPost, MailerSend, Mandrill, Plunk and more): label, from address, default, last test. Secrets are never returned.
   */
  async listEmailProviders(initOverrides?: RequestInit): Promise<ListEmailProvidersResponse> {
    const response = await this.listEmailProvidersRaw(initOverrides);
    return await response.value();
  }

  /**
   * Per-recipient results for a campaign: status (queued, sent, failed, skipped + reason), provider message id, opens, clicks, bounce, unsubscribe.
   */
  async listLookbookCampaignRecipientsRaw(requestParameters: ListLookbookCampaignRecipientsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLookbookCampaignRecipientsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listLookbookCampaignRecipients.');
    }

    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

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
      path: `/v1/lookbook-campaigns/{id}/recipients`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLookbookCampaignRecipientsResponseFromJSON(jsonValue));
  }

  /**
   * Per-recipient results for a campaign: status (queued, sent, failed, skipped + reason), provider message id, opens, clicks, bounce, unsubscribe.
   */
  async listLookbookCampaignRecipients(requestParameters: ListLookbookCampaignRecipientsRequest, initOverrides?: RequestInit): Promise<ListLookbookCampaignRecipientsResponse> {
    const response = await this.listLookbookCampaignRecipientsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your lookbook campaigns, newest first, with sent / failed / skipped / opened / clicked / bounced / unsubscribed counts.
   */
  async listLookbookCampaignsRaw(requestParameters: ListLookbookCampaignsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLookbookCampaignsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.collectionId !== undefined) {
      queryParameters['collectionId'] = requestParameters.collectionId;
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
      path: `/v1/lookbook-campaigns`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLookbookCampaignsResponseFromJSON(jsonValue));
  }

  /**
   * Your lookbook campaigns, newest first, with sent / failed / skipped / opened / clicked / bounced / unsubscribed counts.
   */
  async listLookbookCampaigns(requestParameters: ListLookbookCampaignsRequest = {}, initOverrides?: RequestInit): Promise<ListLookbookCampaignsResponse> {
    const response = await this.listLookbookCampaignsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your lookbooks: id, slug, title, published, current design version and item count.
   */
  async listLookbooksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLookbooksResponse>> {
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
      path: `/v1/lookbooks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLookbooksResponseFromJSON(jsonValue));
  }

  /**
   * Your lookbooks: id, slug, title, published, current design version and item count.
   */
  async listLookbooks(initOverrides?: RequestInit): Promise<ListLookbooksResponse> {
    const response = await this.listLookbooksRaw(initOverrides);
    return await response.value();
  }

  /**
   * Print-and-mail jobs (beta): provider, format, pieces, estimate, status and per-piece results.
   */
  async listPrintMailJobsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPrintMailJobsResponse>> {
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
      path: `/v1/print-mail/jobs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPrintMailJobsResponseFromJSON(jsonValue));
  }

  /**
   * Print-and-mail jobs (beta): provider, format, pieces, estimate, status and per-piece results.
   */
  async listPrintMailJobs(initOverrides?: RequestInit): Promise<ListPrintMailJobsResponse> {
    const response = await this.listPrintMailJobsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Set what an email provider sends: uses ⊆ [lookbooks, invoices, receipts]. lookbooks is always on; invoices = wholesale invoices and quotes, receipts = other buyer notices, sent from this address instead of from Crossly.
   */
  async updateEmailProviderUsRaw(requestParameters: UpdateEmailProviderUsOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateEmailProviderUsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateEmailProviderUs.');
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
      path: `/v1/email-providers/{id}/uses`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateEmailProviderUsRequestToJSON(requestParameters.updateEmailProviderUsRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateEmailProviderUsResponseFromJSON(jsonValue));
  }

  /**
   * Set what an email provider sends: uses ⊆ [lookbooks, invoices, receipts]. lookbooks is always on; invoices = wholesale invoices and quotes, receipts = other buyer notices, sent from this address instead of from Crossly.
   */
  async updateEmailProviderUs(requestParameters: UpdateEmailProviderUsOperationRequest, initOverrides?: RequestInit): Promise<UpdateEmailProviderUsResponse> {
    const response = await this.updateEmailProviderUsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save a new design version. Images must already be on the Crossly CDN; listings must be your own Crossly listings. Pass baseVersion to get a 409 instead of overwriting a newer save.
   */
  async updateLookbookDesignRaw(requestParameters: UpdateLookbookDesignOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateLookbookDesignResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateLookbookDesign.');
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
      path: `/v1/lookbooks/{id}/design`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLookbookDesignRequestToJSON(requestParameters.updateLookbookDesignRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateLookbookDesignResponseFromJSON(jsonValue));
  }

  /**
   * Save a new design version. Images must already be on the Crossly CDN; listings must be your own Crossly listings. Pass baseVersion to get a 409 instead of overwriting a newer save.
   */
  async updateLookbookDesign(requestParameters: UpdateLookbookDesignOperationRequest, initOverrides?: RequestInit): Promise<UpdateLookbookDesignResponse> {
    const response = await this.updateLookbookDesignRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListLookbookCampaignRecipientsStatusEnum {
  Skipped = 'skipped',
  Sent = 'sent',
  Failed = 'failed',
  Queued = 'queued'
}
