import * as runtime from '../runtime.ts';
import {
  CreateCrmIntegrationRequest,
  CreateCrmIntegrationRequestFromJSON,
  CreateCrmIntegrationRequestToJSON,
  CreateCrmIntegrationResponse,
  CreateCrmIntegrationResponseFromJSON,
  CreateCrmIntegrationResponseToJSON,
  CreateCrmIntegrationTestResponse,
  CreateCrmIntegrationTestResponseFromJSON,
  CreateCrmIntegrationTestResponseToJSON,
  CreateDesignToolImportRequest,
  CreateDesignToolImportRequestFromJSON,
  CreateDesignToolImportRequestToJSON,
  CreateDesignToolImportResponse,
  CreateDesignToolImportResponseFromJSON,
  CreateDesignToolImportResponseToJSON,
  CreateEmailProviderRequest,
  CreateEmailProviderRequestFromJSON,
  CreateEmailProviderRequestToJSON,
  CreateEmailProviderResponse,
  CreateEmailProviderResponseFromJSON,
  CreateEmailProviderResponseToJSON,
  CreateEmailProviderTestRequest,
  CreateEmailProviderTestRequestFromJSON,
  CreateEmailProviderTestRequestToJSON,
  CreateEmailProviderTestResponse,
  CreateEmailProviderTestResponseFromJSON,
  CreateEmailProviderTestResponseToJSON,
  CreateEmailProviderWebhookUrlResponse,
  CreateEmailProviderWebhookUrlResponseFromJSON,
  CreateEmailProviderWebhookUrlResponseToJSON,
  CreateIntegrationLinearIssueRequest,
  CreateIntegrationLinearIssueRequestFromJSON,
  CreateIntegrationLinearIssueRequestToJSON,
  CreateIntegrationLinearIssueResponse,
  CreateIntegrationLinearIssueResponseFromJSON,
  CreateIntegrationLinearIssueResponseToJSON,
  CreateIntegrationQuickbookDocRepostResponse,
  CreateIntegrationQuickbookDocRepostResponseFromJSON,
  CreateIntegrationQuickbookDocRepostResponseToJSON,
  CreateIntegrationQuickbookStartResponse,
  CreateIntegrationQuickbookStartResponseFromJSON,
  CreateIntegrationQuickbookStartResponseToJSON,
  CreateIntegrationSlackTestResponse,
  CreateIntegrationSlackTestResponseFromJSON,
  CreateIntegrationSlackTestResponseToJSON,
  CreateNotificationIntegrationRequest,
  CreateNotificationIntegrationRequestFromJSON,
  CreateNotificationIntegrationRequestToJSON,
  CreateNotificationIntegrationResponse,
  CreateNotificationIntegrationResponseFromJSON,
  CreateNotificationIntegrationResponseToJSON,
  CreateNotificationIntegrationTestResponse,
  CreateNotificationIntegrationTestResponseFromJSON,
  CreateNotificationIntegrationTestResponseToJSON,
  CreateNotifyActionResponse,
  CreateNotifyActionResponseFromJSON,
  CreateNotifyActionResponseToJSON,
  CreatePrintMailCredentialRequest,
  CreatePrintMailCredentialRequestFromJSON,
  CreatePrintMailCredentialRequestToJSON,
  CreatePrintMailCredentialResponse,
  CreatePrintMailCredentialResponseFromJSON,
  CreatePrintMailCredentialResponseToJSON,
  CreatePrintMailCredentialTestByIdResponse,
  CreatePrintMailCredentialTestByIdResponseFromJSON,
  CreatePrintMailCredentialTestByIdResponseToJSON,
  CreatePrintMailCredentialTestRequest,
  CreatePrintMailCredentialTestRequestFromJSON,
  CreatePrintMailCredentialTestRequestToJSON,
  CreatePrintMailCredentialTestResponse,
  CreatePrintMailCredentialTestResponseFromJSON,
  CreatePrintMailCredentialTestResponseToJSON,
  DeleteDiscordResponse,
  DeleteDiscordResponseFromJSON,
  DeleteDiscordResponseToJSON,
  DeleteIntegrationLinearResponse,
  DeleteIntegrationLinearResponseFromJSON,
  DeleteIntegrationLinearResponseToJSON,
  DeleteIntegrationSentryResponse,
  DeleteIntegrationSentryResponseFromJSON,
  DeleteIntegrationSentryResponseToJSON,
  DeleteLiveClipResponse,
  DeleteLiveClipResponseFromJSON,
  DeleteLiveClipResponseToJSON,
  GetDesignToolResponse,
  GetDesignToolResponseFromJSON,
  GetDesignToolResponseToJSON,
  GetDiscordResponse,
  GetDiscordResponseFromJSON,
  GetDiscordResponseToJSON,
  GetIntegrationLinearResponse,
  GetIntegrationLinearResponseFromJSON,
  GetIntegrationLinearResponseToJSON,
  GetIntegrationQuickbookResponse,
  GetIntegrationQuickbookResponseFromJSON,
  GetIntegrationQuickbookResponseToJSON,
  GetIntegrationResponse,
  GetIntegrationResponseFromJSON,
  GetIntegrationResponseToJSON,
  GetIntegrationSentryResponse,
  GetIntegrationSentryResponseFromJSON,
  GetIntegrationSentryResponseToJSON,
  GetIntegrationSlackChannelResponse,
  GetIntegrationSlackChannelResponseFromJSON,
  GetIntegrationSlackChannelResponseToJSON,
  GetIntegrationSlackResponse,
  GetIntegrationSlackResponseFromJSON,
  GetIntegrationSlackResponseToJSON,
  GetIntegrationSupabaseResponse,
  GetIntegrationSupabaseResponseFromJSON,
  GetIntegrationSupabaseResponseToJSON,
  GetPrintMailEstimateResponse,
  GetPrintMailEstimateResponseFromJSON,
  GetPrintMailEstimateResponseToJSON,
  IntegrationNotionResponse,
  IntegrationNotionResponseFromJSON,
  IntegrationNotionResponseToJSON,
  IntegrationResponse,
  IntegrationResponseFromJSON,
  IntegrationResponseToJSON,
  IntegrationResponse2,
  IntegrationResponse2FromJSON,
  IntegrationResponse2ToJSON,
  IntegrationResponse3,
  IntegrationResponse3FromJSON,
  IntegrationResponse3ToJSON,
  ListCrmIntegrationLogsResponse,
  ListCrmIntegrationLogsResponseFromJSON,
  ListCrmIntegrationLogsResponseToJSON,
  ListCrmIntegrationsResponse,
  ListCrmIntegrationsResponseFromJSON,
  ListCrmIntegrationsResponseToJSON,
  ListIntegrationLinearIssuesResponse,
  ListIntegrationLinearIssuesResponseFromJSON,
  ListIntegrationLinearIssuesResponseToJSON,
  ListIntegrationLinearTeamLabelsResponse,
  ListIntegrationLinearTeamLabelsResponseFromJSON,
  ListIntegrationLinearTeamLabelsResponseToJSON,
  ListIntegrationLinearTeamsResponse,
  ListIntegrationLinearTeamsResponseFromJSON,
  ListIntegrationLinearTeamsResponseToJSON,
  ListIntegrationNotionPagesResponse,
  ListIntegrationNotionPagesResponseFromJSON,
  ListIntegrationNotionPagesResponseToJSON,
  ListIntegrationQuickbookAccountsResponse,
  ListIntegrationQuickbookAccountsResponseFromJSON,
  ListIntegrationQuickbookAccountsResponseToJSON,
  ListIntegrationQuickbookDocsResponse,
  ListIntegrationQuickbookDocsResponseFromJSON,
  ListIntegrationQuickbookDocsResponseToJSON,
  ListIntegrationQuickbookTaxCodesResponse,
  ListIntegrationQuickbookTaxCodesResponseFromJSON,
  ListIntegrationQuickbookTaxCodesResponseToJSON,
  ListIntegrationSentryActionsResponse,
  ListIntegrationSentryActionsResponseFromJSON,
  ListIntegrationSentryActionsResponseToJSON,
  ListIntegrationSentryLinksResponse,
  ListIntegrationSentryLinksResponseFromJSON,
  ListIntegrationSentryLinksResponseToJSON,
  ListIntegrationSupabaseProjectsResponse,
  ListIntegrationSupabaseProjectsResponseFromJSON,
  ListIntegrationSupabaseProjectsResponseToJSON,
  ListNotificationIntegrationsResponse,
  ListNotificationIntegrationsResponseFromJSON,
  ListNotificationIntegrationsResponseToJSON,
  ListPrintMailCredentialsResponse,
  ListPrintMailCredentialsResponseFromJSON,
  ListPrintMailCredentialsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  SuccessResponse,
  SuccessResponseFromJSON,
  SuccessResponseToJSON,
  TokenObject,
  TokenObjectFromJSON,
  TokenObjectToJSON,
  UpdateCrmIntegrationRequest,
  UpdateCrmIntegrationRequestFromJSON,
  UpdateCrmIntegrationRequestToJSON,
  UpdateDesignToolResponse,
  UpdateDesignToolResponseFromJSON,
  UpdateDesignToolResponseToJSON,
  UpdateDiscordAlertRequest,
  UpdateDiscordAlertRequestFromJSON,
  UpdateDiscordAlertRequestToJSON,
  UpdateDiscordAlertResponse,
  UpdateDiscordAlertResponseFromJSON,
  UpdateDiscordAlertResponseToJSON,
  UpdateEmailProviderRequest,
  UpdateEmailProviderRequestFromJSON,
  UpdateEmailProviderRequestToJSON,
  UpdateEmailProviderResponse,
  UpdateEmailProviderResponseFromJSON,
  UpdateEmailProviderResponseToJSON,
  UpdateIntegrationLinearRequest,
  UpdateIntegrationLinearRequestFromJSON,
  UpdateIntegrationLinearRequestToJSON,
  UpdateIntegrationLinearResponse,
  UpdateIntegrationLinearResponseFromJSON,
  UpdateIntegrationLinearResponseToJSON,
  UpdateIntegrationNotionPageRequest,
  UpdateIntegrationNotionPageRequestFromJSON,
  UpdateIntegrationNotionPageRequestToJSON,
  UpdateIntegrationNotionSettingRequest,
  UpdateIntegrationNotionSettingRequestFromJSON,
  UpdateIntegrationNotionSettingRequestToJSON,
  UpdateIntegrationQuickbookSettingRequest,
  UpdateIntegrationQuickbookSettingRequestFromJSON,
  UpdateIntegrationQuickbookSettingRequestToJSON,
  UpdateIntegrationSlackRequest,
  UpdateIntegrationSlackRequestFromJSON,
  UpdateIntegrationSlackRequestToJSON,
  UpdateIntegrationSlackResponse,
  UpdateIntegrationSlackResponseFromJSON,
  UpdateIntegrationSlackResponseToJSON,
  UpdateIntegrationSupabaseProjectRequest,
  UpdateIntegrationSupabaseProjectRequestFromJSON,
  UpdateIntegrationSupabaseProjectRequestToJSON,
  UpdateNotificationIntegrationRequest,
  UpdateNotificationIntegrationRequestFromJSON,
  UpdateNotificationIntegrationRequestToJSON,
  UpdatePrintMailCredentialRequest,
  UpdatePrintMailCredentialRequestFromJSON,
  UpdatePrintMailCredentialRequestToJSON,
} from '../models/index.ts';

export interface CreateCrmIntegrationOperationRequest {
  createCrmIntegrationRequest?: CreateCrmIntegrationRequest;
}

export interface CreateCrmIntegrationTestRequest {
  id: string;
}

export interface CreateDesignToolImportOperationRequest {
  createDesignToolImportRequest?: CreateDesignToolImportRequest;
}

export interface CreateEmailProviderOperationRequest {
  createEmailProviderRequest?: CreateEmailProviderRequest;
}

export interface CreateEmailProviderTestOperationRequest {
  id: string;
  createEmailProviderTestRequest?: CreateEmailProviderTestRequest;
}

export interface CreateEmailProviderWebhookUrlRequest {
  id: string;
}

export interface CreateIntegrationLinearIssueOperationRequest {
  createIntegrationLinearIssueRequest?: CreateIntegrationLinearIssueRequest;
}

export interface CreateIntegrationQuickbookDocRepostRequest {
  id: string;
}

export interface CreateIntegrationSlackTestRequest {
  id: string;
}

export interface CreateNotificationIntegrationOperationRequest {
  createNotificationIntegrationRequest: CreateNotificationIntegrationRequest;
}

export interface CreateNotificationIntegrationTestRequest {
  id: string;
}

export interface CreateNotifyActionRequest {
  tokenObject: TokenObject;
}

export interface CreatePrintMailCredentialOperationRequest {
  createPrintMailCredentialRequest?: CreatePrintMailCredentialRequest;
}

export interface CreatePrintMailCredentialTestOperationRequest {
  createPrintMailCredentialTestRequest?: CreatePrintMailCredentialTestRequest;
}

export interface CreatePrintMailCredentialTestByIdRequest {
  id: string;
}

export interface DeleteCrmIntegrationRequest {
  id: string;
}

export interface DeleteDesignToolRequest {
  tool: string;
}

export interface DeleteDiscordFeedRequest {
  id: string;
}

export interface DeleteEmailProviderRequest {
  id: string;
}

export interface DeleteIntegrationSentryLinkRequest {
  id: string;
}

export interface DeleteIntegrationSlackRequest {
  id: string;
}

export interface DeleteNotificationIntegrationRequest {
  id: string;
}

export interface DeletePrintMailCredentialRequest {
  id: string;
}

export interface GetDesignToolRequest {
  tool: string;
}

export interface GetIntegrationSlackChannelRequest {
  id: string;
}

export interface GetPrintMailEstimateRequest {
  lookbookId: string;
  count: number;
  credentialId?: string;
  format?: GetPrintMailEstimateFormatEnum;
}

export interface ListCrmIntegrationLogsRequest {
  id: string;
  page?: number;
  pageSize?: number;
  status?: ListCrmIntegrationLogsStatusEnum;
}

export interface ListIntegrationLinearIssuesRequest {
  recordType?: ListIntegrationLinearIssuesRecordTypeEnum;
  recordId?: string;
  state?: ListIntegrationLinearIssuesStateEnum;
  limit?: number;
}

export interface ListIntegrationLinearTeamLabelsRequest {
  teamId: string;
}

export interface ListIntegrationLinearTeamProjectsRequest {
  teamId: string;
}

export interface ListIntegrationQuickbookDocsRequest {
  status?: ListIntegrationQuickbookDocsStatusEnum;
  limit?: number;
  cursor?: string;
}

export interface ListIntegrationSentryLinksRequest {
  recordType?: ListIntegrationSentryLinksRecordTypeEnum;
  recordId?: string;
  limit?: number;
}

export interface UpdateCrmIntegrationOperationRequest {
  id: string;
  updateCrmIntegrationRequest?: UpdateCrmIntegrationRequest;
}

export interface UpdateDesignToolRequest {
  tool: string;
  tokenObject?: TokenObject;
}

export interface UpdateDiscordAlertOperationRequest {
  updateDiscordAlertRequest?: UpdateDiscordAlertRequest;
}

export interface UpdateEmailProviderOperationRequest {
  id: string;
  updateEmailProviderRequest?: UpdateEmailProviderRequest;
}

export interface UpdateIntegrationLinearOperationRequest {
  updateIntegrationLinearRequest?: UpdateIntegrationLinearRequest;
}

export interface UpdateIntegrationNotionPageOperationRequest {
  updateIntegrationNotionPageRequest?: UpdateIntegrationNotionPageRequest;
}

export interface UpdateIntegrationNotionSettingOperationRequest {
  updateIntegrationNotionSettingRequest?: UpdateIntegrationNotionSettingRequest;
}

export interface UpdateIntegrationQuickbookSettingOperationRequest {
  updateIntegrationQuickbookSettingRequest?: UpdateIntegrationQuickbookSettingRequest;
}

export interface UpdateIntegrationSlackOperationRequest {
  id: string;
  updateIntegrationSlackRequest?: UpdateIntegrationSlackRequest;
}

export interface UpdateIntegrationSupabaseProjectOperationRequest {
  updateIntegrationSupabaseProjectRequest?: UpdateIntegrationSupabaseProjectRequest;
}

export interface UpdateNotificationIntegrationOperationRequest {
  id: string;
  updateNotificationIntegrationRequest: UpdateNotificationIntegrationRequest;
}

export interface UpdatePrintMailCredentialOperationRequest {
  id: string;
  updatePrintMailCredentialRequest?: UpdatePrintMailCredentialRequest;
}

export class IntegrationsApi extends runtime.BaseAPI {

  /**
   * Connect a custom webhook CRM or Mailchimp. HubSpot, Salesforce, Pipedrive and Zoho connect by signing in from the dashboard.
   */
  async createCrmIntegrationRaw(requestParameters: CreateCrmIntegrationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCrmIntegrationResponse>> {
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
      path: `/v1/crm/integrations`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCrmIntegrationRequestToJSON(requestParameters.createCrmIntegrationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCrmIntegrationResponseFromJSON(jsonValue));
  }

  /**
   * Connect a custom webhook CRM or Mailchimp. HubSpot, Salesforce, Pipedrive and Zoho connect by signing in from the dashboard.
   */
  async createCrmIntegration(requestParameters: CreateCrmIntegrationOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateCrmIntegrationResponse> {
    const response = await this.createCrmIntegrationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send a sample buyer to the CRM and report whether it arrived, in one sanitized line.
   */
  async createCrmIntegrationTestRaw(requestParameters: CreateCrmIntegrationTestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCrmIntegrationTestResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCrmIntegrationTest.');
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
      path: `/v1/crm/integrations/{id}/test`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCrmIntegrationTestResponseFromJSON(jsonValue));
  }

  /**
   * Send a sample buyer to the CRM and report whether it arrived, in one sanitized line.
   */
  async createCrmIntegrationTest(requestParameters: CreateCrmIntegrationTestRequest, initOverrides?: RequestInit): Promise<CreateCrmIntegrationTestResponse> {
    const response = await this.createCrmIntegrationTestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Import Figma frames or Canva pages as images on the Crossly CDN, for the site editor, share cards, ad creatives, Branding drops or lookbooks.
   */
  async createDesignToolImportRaw(requestParameters: CreateDesignToolImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDesignToolImportResponse>> {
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
      path: `/v1/design-tools/import`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDesignToolImportRequestToJSON(requestParameters.createDesignToolImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDesignToolImportResponseFromJSON(jsonValue));
  }

  /**
   * Import Figma frames or Canva pages as images on the Crossly CDN, for the site editor, share cards, ad creatives, Branding drops or lookbooks.
   */
  async createDesignToolImport(requestParameters: CreateDesignToolImportOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateDesignToolImportResponse> {
    const response = await this.createDesignToolImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Connect an email sender (16 providers). The key is encrypted; the event webhook URL is returned once.
   */
  async createEmailProviderRaw(requestParameters: CreateEmailProviderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateEmailProviderResponse>> {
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
      path: `/v1/email-providers`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateEmailProviderRequestToJSON(requestParameters.createEmailProviderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateEmailProviderResponseFromJSON(jsonValue));
  }

  /**
   * Connect an email sender (16 providers). The key is encrypted; the event webhook URL is returned once.
   */
  async createEmailProvider(requestParameters: CreateEmailProviderOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateEmailProviderResponse> {
    const response = await this.createEmailProviderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send a real test email through the sender; the result is one sanitized line.
   */
  async createEmailProviderTestRaw(requestParameters: CreateEmailProviderTestOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateEmailProviderTestResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createEmailProviderTest.');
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
      path: `/v1/email-providers/{id}/test`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateEmailProviderTestRequestToJSON(requestParameters.createEmailProviderTestRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateEmailProviderTestResponseFromJSON(jsonValue));
  }

  /**
   * Send a real test email through the sender; the result is one sanitized line.
   */
  async createEmailProviderTest(requestParameters: CreateEmailProviderTestOperationRequest, initOverrides?: RequestInit): Promise<CreateEmailProviderTestResponse> {
    const response = await this.createEmailProviderTestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make a new event webhook URL for the sender (the old one stops working). It is returned once.
   */
  async createEmailProviderWebhookUrlRaw(requestParameters: CreateEmailProviderWebhookUrlRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateEmailProviderWebhookUrlResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createEmailProviderWebhookUrl.');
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
      path: `/v1/email-providers/{id}/webhook-url`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateEmailProviderWebhookUrlResponseFromJSON(jsonValue));
  }

  /**
   * Make a new event webhook URL for the sender (the old one stops working). It is returned once.
   */
  async createEmailProviderWebhookUrl(requestParameters: CreateEmailProviderWebhookUrlRequest, initOverrides?: RequestInit): Promise<CreateEmailProviderWebhookUrlResponse> {
    const response = await this.createEmailProviderWebhookUrlRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a Linear issue from a listing, order, inventory item, workflow or marketplace connection, in the connection\'s team (or `teamId`). The body links back to the record in Crossly.
   */
  async createIntegrationLinearIssueRaw(requestParameters: CreateIntegrationLinearIssueOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateIntegrationLinearIssueResponse>> {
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
      path: `/v1/integrations/linear/issues`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateIntegrationLinearIssueRequestToJSON(requestParameters.createIntegrationLinearIssueRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateIntegrationLinearIssueResponseFromJSON(jsonValue));
  }

  /**
   * Create a Linear issue from a listing, order, inventory item, workflow or marketplace connection, in the connection\'s team (or `teamId`). The body links back to the record in Crossly.
   */
  async createIntegrationLinearIssue(requestParameters: CreateIntegrationLinearIssueOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateIntegrationLinearIssueResponse> {
    const response = await this.createIntegrationLinearIssueRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Notion consent URL to open in a browser. Share one page in Notion\'s picker; Crossly makes its databases there.
   */
  async createIntegrationNotionConnectUrlRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationResponse>> {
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
      path: `/v1/integrations/notion/connect-url`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationResponseFromJSON(jsonValue));
  }

  /**
   * The Notion consent URL to open in a browser. Share one page in Notion\'s picker; Crossly makes its databases there.
   */
  async createIntegrationNotionConnectUrl(initOverrides?: RequestInit): Promise<IntegrationResponse> {
    const response = await this.createIntegrationNotionConnectUrlRaw(initOverrides);
    return await response.value();
  }

  /**
   * Sync now: queue a full sync (changed rows written, rows gone from Crossly moved to the Notion trash).
   */
  async createIntegrationNotionSyncRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationResponse2>> {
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
      path: `/v1/integrations/notion/sync`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationResponse2FromJSON(jsonValue));
  }

  /**
   * Sync now: queue a full sync (changed rows written, rows gone from Crossly moved to the Notion trash).
   */
  async createIntegrationNotionSync(initOverrides?: RequestInit): Promise<IntegrationResponse2> {
    const response = await this.createIntegrationNotionSyncRaw(initOverrides);
    return await response.value();
  }

  /**
   * Create the default accounts and items the company is missing (Marketplace Sales, Marketplace Fees, …) and map them.
   */
  async createIntegrationQuickbookAccountDefaultRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateIntegrationQuickbookStartResponse>> {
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
      path: `/v1/integrations/quickbooks/accounts/defaults`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateIntegrationQuickbookStartResponseFromJSON(jsonValue));
  }

  /**
   * Create the default accounts and items the company is missing (Marketplace Sales, Marketplace Fees, …) and map them.
   */
  async createIntegrationQuickbookAccountDefault(initOverrides?: RequestInit): Promise<CreateIntegrationQuickbookStartResponse> {
    const response = await this.createIntegrationQuickbookAccountDefaultRaw(initOverrides);
    return await response.value();
  }

  /**
   * Intuit\'s consent URL to open in a browser. Connecting lands on the QuickBooks settings page.
   */
  async createIntegrationQuickbookConnectUrlRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationResponse>> {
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
      path: `/v1/integrations/quickbooks/connect-url`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationResponseFromJSON(jsonValue));
  }

  /**
   * Intuit\'s consent URL to open in a browser. Connecting lands on the QuickBooks settings page.
   */
  async createIntegrationQuickbookConnectUrl(initOverrides?: RequestInit): Promise<IntegrationResponse> {
    const response = await this.createIntegrationQuickbookConnectUrlRaw(initOverrides);
    return await response.value();
  }

  /**
   * Post a failed document, or one deleted or voided in QuickBooks, again (queued with the next sync).
   */
  async createIntegrationQuickbookDocRepostRaw(requestParameters: CreateIntegrationQuickbookDocRepostRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateIntegrationQuickbookDocRepostResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createIntegrationQuickbookDocRepost.');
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
      path: `/v1/integrations/quickbooks/docs/{id}/repost`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateIntegrationQuickbookDocRepostResponseFromJSON(jsonValue));
  }

  /**
   * Post a failed document, or one deleted or voided in QuickBooks, again (queued with the next sync).
   */
  async createIntegrationQuickbookDocRepost(requestParameters: CreateIntegrationQuickbookDocRepostRequest, initOverrides?: RequestInit): Promise<CreateIntegrationQuickbookDocRepostResponse> {
    const response = await this.createIntegrationQuickbookDocRepostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start syncing with the current settings: posts every sale since the start date, then keeps posting daily.
   */
  async createIntegrationQuickbookStartRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateIntegrationQuickbookStartResponse>> {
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
      path: `/v1/integrations/quickbooks/start`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateIntegrationQuickbookStartResponseFromJSON(jsonValue));
  }

  /**
   * Start syncing with the current settings: posts every sale since the start date, then keeps posting daily.
   */
  async createIntegrationQuickbookStart(initOverrides?: RequestInit): Promise<CreateIntegrationQuickbookStartResponse> {
    const response = await this.createIntegrationQuickbookStartRaw(initOverrides);
    return await response.value();
  }

  /**
   * Sync now: queue a sync (new sales and refunds assigned and posted, failed documents retried).
   */
  async createIntegrationQuickbookSyncRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationResponse2>> {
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
      path: `/v1/integrations/quickbooks/sync`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationResponse2FromJSON(jsonValue));
  }

  /**
   * Sync now: queue a sync (new sales and refunds assigned and posted, failed documents retried).
   */
  async createIntegrationQuickbookSync(initOverrides?: RequestInit): Promise<IntegrationResponse2> {
    const response = await this.createIntegrationQuickbookSyncRaw(initOverrides);
    return await response.value();
  }

  /**
   * Post a test message to the chosen channel.
   */
  async createIntegrationSlackTestRaw(requestParameters: CreateIntegrationSlackTestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateIntegrationSlackTestResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createIntegrationSlackTest.');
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
      path: `/v1/integrations/slack/{id}/test`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateIntegrationSlackTestResponseFromJSON(jsonValue));
  }

  /**
   * Post a test message to the chosen channel.
   */
  async createIntegrationSlackTest(requestParameters: CreateIntegrationSlackTestRequest, initOverrides?: RequestInit): Promise<CreateIntegrationSlackTestResponse> {
    const response = await this.createIntegrationSlackTestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Supabase consent URL to open in a browser. After consent the seller lands on Settings › Integrations › Supabase to pick a project.
   */
  async createIntegrationSupabaseConnectUrlRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationResponse>> {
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
      path: `/v1/integrations/supabase/connect-url`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationResponseFromJSON(jsonValue));
  }

  /**
   * The Supabase consent URL to open in a browser. After consent the seller lands on Settings › Integrations › Supabase to pick a project.
   */
  async createIntegrationSupabaseConnectUrl(initOverrides?: RequestInit): Promise<IntegrationResponse> {
    const response = await this.createIntegrationSupabaseConnectUrlRaw(initOverrides);
    return await response.value();
  }

  /**
   * Sync now: queue a full sync (every row upserted, rows gone from Crossly removed).
   */
  async createIntegrationSupabaseSyncRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationResponse2>> {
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
      path: `/v1/integrations/supabase/sync`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationResponse2FromJSON(jsonValue));
  }

  /**
   * Sync now: queue a full sync (every row upserted, rows gone from Crossly removed).
   */
  async createIntegrationSupabaseSync(initOverrides?: RequestInit): Promise<IntegrationResponse2> {
    const response = await this.createIntegrationSupabaseSyncRaw(initOverrides);
    return await response.value();
  }

  /**
   * Deprecated alias: add a Slack/Discord/JSON webhook for automations. Use POST /api/v1/webhooks with kind.
   */
  async createNotificationIntegrationRaw(requestParameters: CreateNotificationIntegrationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateNotificationIntegrationResponse>> {
    if (requestParameters.createNotificationIntegrationRequest === null || requestParameters.createNotificationIntegrationRequest === undefined) {
      throw new runtime.RequiredError('createNotificationIntegrationRequest','Required parameter requestParameters.createNotificationIntegrationRequest was null or undefined when calling createNotificationIntegration.');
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
      path: `/v1/notification-integrations`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateNotificationIntegrationRequestToJSON(requestParameters.createNotificationIntegrationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateNotificationIntegrationResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated alias: add a Slack/Discord/JSON webhook for automations. Use POST /api/v1/webhooks with kind.
   */
  async createNotificationIntegration(requestParameters: CreateNotificationIntegrationOperationRequest, initOverrides?: RequestInit): Promise<CreateNotificationIntegrationResponse> {
    const response = await this.createNotificationIntegrationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated alias: send a test message to a destination. Use POST /api/v1/webhooks/{id}/test.
   */
  async createNotificationIntegrationTestRaw(requestParameters: CreateNotificationIntegrationTestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateNotificationIntegrationTestResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createNotificationIntegrationTest.');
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
      path: `/v1/notification-integrations/{id}/test`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateNotificationIntegrationTestResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated alias: send a test message to a destination. Use POST /api/v1/webhooks/{id}/test.
   */
  async createNotificationIntegrationTest(requestParameters: CreateNotificationIntegrationTestRequest, initOverrides?: RequestInit): Promise<CreateNotificationIntegrationTestResponse> {
    const response = await this.createNotificationIntegrationTestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Decide a notification action from its signed token (an offer, a reprice, a label buy, a workflow approval). Single use; the token must be your own. Errors: expired (410), already decided (409).
   */
  async createNotifyActionRaw(requestParameters: CreateNotifyActionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateNotifyActionResponse>> {
    if (requestParameters.tokenObject === null || requestParameters.tokenObject === undefined) {
      throw new runtime.RequiredError('tokenObject','Required parameter requestParameters.tokenObject was null or undefined when calling createNotifyAction.');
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
      path: `/v1/notify/actions`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: TokenObjectToJSON(requestParameters.tokenObject),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateNotifyActionResponseFromJSON(jsonValue));
  }

  /**
   * Decide a notification action from its signed token (an offer, a reprice, a label buy, a workflow approval). Single use; the token must be your own. Errors: expired (410), already decided (409).
   */
  async createNotifyAction(requestParameters: CreateNotifyActionRequest, initOverrides?: RequestInit): Promise<CreateNotifyActionResponse> {
    const response = await this.createNotifyActionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save a Lob or PostGrid key (tested against the provider first), with the return address and your per-piece prices.
   */
  async createPrintMailCredentialRaw(requestParameters: CreatePrintMailCredentialOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePrintMailCredentialResponse>> {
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
      path: `/v1/print-mail/credentials`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePrintMailCredentialRequestToJSON(requestParameters.createPrintMailCredentialRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePrintMailCredentialResponseFromJSON(jsonValue));
  }

  /**
   * Save a Lob or PostGrid key (tested against the provider first), with the return address and your per-piece prices.
   */
  async createPrintMailCredential(requestParameters: CreatePrintMailCredentialOperationRequest = {}, initOverrides?: RequestInit): Promise<CreatePrintMailCredentialResponse> {
    const response = await this.createPrintMailCredentialRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check a Lob or PostGrid key with the provider before saving it. Saves nothing, mails nothing.
   */
  async createPrintMailCredentialTestRaw(requestParameters: CreatePrintMailCredentialTestOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePrintMailCredentialTestResponse>> {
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
      path: `/v1/print-mail/credentials/test`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePrintMailCredentialTestRequestToJSON(requestParameters.createPrintMailCredentialTestRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePrintMailCredentialTestResponseFromJSON(jsonValue));
  }

  /**
   * Check a Lob or PostGrid key with the provider before saving it. Saves nothing, mails nothing.
   */
  async createPrintMailCredentialTest(requestParameters: CreatePrintMailCredentialTestOperationRequest = {}, initOverrides?: RequestInit): Promise<CreatePrintMailCredentialTestResponse> {
    const response = await this.createPrintMailCredentialTestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Re-check a saved Lob or PostGrid key; the result is one sanitized line.
   */
  async createPrintMailCredentialTestByIdRaw(requestParameters: CreatePrintMailCredentialTestByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePrintMailCredentialTestByIdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createPrintMailCredentialTestById.');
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
      path: `/v1/print-mail/credentials/{id}/test`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePrintMailCredentialTestByIdResponseFromJSON(jsonValue));
  }

  /**
   * Re-check a saved Lob or PostGrid key; the result is one sanitized line.
   */
  async createPrintMailCredentialTestById(requestParameters: CreatePrintMailCredentialTestByIdRequest, initOverrides?: RequestInit): Promise<CreatePrintMailCredentialTestByIdResponse> {
    const response = await this.createPrintMailCredentialTestByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect a CRM. Buyers stop flowing to it; its delivery log goes with it.
   */
  async deleteCrmIntegrationRaw(requestParameters: DeleteCrmIntegrationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteCrmIntegration.');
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
      path: `/v1/crm/integrations/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect a CRM. Buyers stop flowing to it; its delivery log goes with it.
   */
  async deleteCrmIntegration(requestParameters: DeleteCrmIntegrationRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteCrmIntegrationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect Figma or Canva for the store.
   */
  async deleteDesignToolRaw(requestParameters: DeleteDesignToolRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.tool === null || requestParameters.tool === undefined) {
      throw new runtime.RequiredError('tool','Required parameter requestParameters.tool was null or undefined when calling deleteDesignTool.');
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
      path: `/v1/design-tools/{tool}`.replace(`{${"tool"}}`, encodeURIComponent(String(requestParameters.tool))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect Figma or Canva for the store.
   */
  async deleteDesignTool(requestParameters: DeleteDesignToolRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteDesignToolRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect your Discord account: alerts and store commands stop.
   */
  async deleteDiscordRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteDiscordResponse>> {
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
      path: `/v1/discord`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteDiscordResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect your Discord account: alerts and store commands stop.
   */
  async deleteDiscord(initOverrides?: RequestInit): Promise<DeleteDiscordResponse> {
    const response = await this.deleteDiscordRaw(initOverrides);
    return await response.value();
  }

  /**
   * Turn off a store feed you set up in a Discord channel.
   */
  async deleteDiscordFeedRaw(requestParameters: DeleteDiscordFeedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteDiscordFeed.');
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
      path: `/v1/discord/feeds/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Turn off a store feed you set up in a Discord channel.
   */
  async deleteDiscordFeed(requestParameters: DeleteDiscordFeedRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteDiscordFeedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect an email sender. The next newest becomes the default.
   */
  async deleteEmailProviderRaw(requestParameters: DeleteEmailProviderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteEmailProvider.');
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
      path: `/v1/email-providers/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect an email sender. The next newest becomes the default.
   */
  async deleteEmailProvider(requestParameters: DeleteEmailProviderRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deleteEmailProviderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect Linear from the store: the token is revoked at Linear and deleted from Crossly.
   */
  async deleteIntegrationLinearRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteIntegrationLinearResponse>> {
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
      path: `/v1/integrations/linear`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteIntegrationLinearResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect Linear from the store: the token is revoked at Linear and deleted from Crossly.
   */
  async deleteIntegrationLinear(initOverrides?: RequestInit): Promise<DeleteIntegrationLinearResponse> {
    const response = await this.deleteIntegrationLinearRaw(initOverrides);
    return await response.value();
  }

  /**
   * Disconnect Notion for this store: Crossly revokes and forgets its token and stops syncing. The databases stay in Notion.
   */
  async deleteIntegrationNotionRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationResponse3>> {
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
      path: `/v1/integrations/notion`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationResponse3FromJSON(jsonValue));
  }

  /**
   * Disconnect Notion for this store: Crossly revokes and forgets its token and stops syncing. The databases stay in Notion.
   */
  async deleteIntegrationNotion(initOverrides?: RequestInit): Promise<IntegrationResponse3> {
    const response = await this.deleteIntegrationNotionRaw(initOverrides);
    return await response.value();
  }

  /**
   * Disconnect QuickBooks for this store: Crossly revokes and forgets its tokens and stops posting. Posted documents stay in QuickBooks.
   */
  async deleteIntegrationQuickbookRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationResponse3>> {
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
      path: `/v1/integrations/quickbooks`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationResponse3FromJSON(jsonValue));
  }

  /**
   * Disconnect QuickBooks for this store: Crossly revokes and forgets its tokens and stops posting. Posted documents stay in QuickBooks.
   */
  async deleteIntegrationQuickbook(initOverrides?: RequestInit): Promise<IntegrationResponse3> {
    const response = await this.deleteIntegrationQuickbookRaw(initOverrides);
    return await response.value();
  }

  /**
   * Disconnect the store\'s Sentry integration (its tokens are deleted).
   */
  async deleteIntegrationSentryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteIntegrationSentryResponse>> {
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
      path: `/v1/integrations/sentry`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteIntegrationSentryResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect the store\'s Sentry integration (its tokens are deleted).
   */
  async deleteIntegrationSentry(initOverrides?: RequestInit): Promise<DeleteIntegrationSentryResponse> {
    const response = await this.deleteIntegrationSentryRaw(initOverrides);
    return await response.value();
  }

  /**
   * Unlink one Sentry issue from its Crossly record.
   */
  async deleteIntegrationSentryLinkRaw(requestParameters: DeleteIntegrationSentryLinkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SuccessResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteIntegrationSentryLink.');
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
      path: `/v1/integrations/sentry/links/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SuccessResponseFromJSON(jsonValue));
  }

  /**
   * Unlink one Sentry issue from its Crossly record.
   */
  async deleteIntegrationSentryLink(requestParameters: DeleteIntegrationSentryLinkRequest, initOverrides?: RequestInit): Promise<SuccessResponse> {
    const response = await this.deleteIntegrationSentryLinkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect a Slack workspace from the store: Slack revokes the bot token and Crossly deletes it.
   */
  async deleteIntegrationSlackRaw(requestParameters: DeleteIntegrationSlackRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteIntegrationSlack.');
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
      path: `/v1/integrations/slack/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect a Slack workspace from the store: Slack revokes the bot token and Crossly deletes it.
   */
  async deleteIntegrationSlack(requestParameters: DeleteIntegrationSlackRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteIntegrationSlackRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect Supabase: Crossly forgets its tokens and stops syncing. The crossly tables stay in the project.
   */
  async deleteIntegrationSupabaseRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationResponse3>> {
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
      path: `/v1/integrations/supabase`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationResponse3FromJSON(jsonValue));
  }

  /**
   * Disconnect Supabase: Crossly forgets its tokens and stops syncing. The crossly tables stay in the project.
   */
  async deleteIntegrationSupabase(initOverrides?: RequestInit): Promise<IntegrationResponse3> {
    const response = await this.deleteIntegrationSupabaseRaw(initOverrides);
    return await response.value();
  }

  /**
   * Deprecated alias: delete a notification destination. Use DELETE /api/v1/webhooks/{id}.
   */
  async deleteNotificationIntegrationRaw(requestParameters: DeleteNotificationIntegrationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteNotificationIntegration.');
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
      path: `/v1/notification-integrations/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated alias: delete a notification destination. Use DELETE /api/v1/webhooks/{id}.
   */
  async deleteNotificationIntegration(requestParameters: DeleteNotificationIntegrationRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteNotificationIntegrationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a print and mail account.
   */
  async deletePrintMailCredentialRaw(requestParameters: DeletePrintMailCredentialRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteLiveClipResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deletePrintMailCredential.');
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
      path: `/v1/print-mail/credentials/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteLiveClipResponseFromJSON(jsonValue));
  }

  /**
   * Remove a print and mail account.
   */
  async deletePrintMailCredential(requestParameters: DeletePrintMailCredentialRequest, initOverrides?: RequestInit): Promise<DeleteLiveClipResponse> {
    const response = await this.deletePrintMailCredentialRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whether Figma or Canva is connected for the store, and as whom. Never the token.
   */
  async getDesignToolRaw(requestParameters: GetDesignToolRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDesignToolResponse>> {
    if (requestParameters.tool === null || requestParameters.tool === undefined) {
      throw new runtime.RequiredError('tool','Required parameter requestParameters.tool was null or undefined when calling getDesignTool.');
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
      path: `/v1/design-tools/{tool}`.replace(`{${"tool"}}`, encodeURIComponent(String(requestParameters.tool))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDesignToolResponseFromJSON(jsonValue));
  }

  /**
   * Whether Figma or Canva is connected for the store, and as whom. Never the token.
   */
  async getDesignTool(requestParameters: GetDesignToolRequest, initOverrides?: RequestInit): Promise<GetDesignToolResponse> {
    const response = await this.getDesignToolRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly Discord app link: Discord account, whether DMs reach you, install links, alert settings and channel feeds.
   */
  async getDiscordRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDiscordResponse>> {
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
      path: `/v1/discord`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDiscordResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly Discord app link: Discord account, whether DMs reach you, install links, alert settings and channel feeds.
   */
  async getDiscord(initOverrides?: RequestInit): Promise<GetDiscordResponse> {
    const response = await this.getDiscordRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every connected integration of the store (AI, CRM, email senders, design apps) as uniform rows.
   */
  async getIntegrationRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetIntegrationResponse>> {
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
      path: `/v1/integrations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetIntegrationResponseFromJSON(jsonValue));
  }

  /**
   * Every connected integration of the store (AI, CRM, email senders, design apps) as uniform rows.
   */
  async getIntegration(initOverrides?: RequestInit): Promise<GetIntegrationResponse> {
    const response = await this.getIntegrationRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store\'s Linear connection: workspace, team, project, labels, event toggles and status (never a token). `configured` is false when this deployment has no Linear app.
   */
  async getIntegrationLinearRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetIntegrationLinearResponse>> {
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
      path: `/v1/integrations/linear`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetIntegrationLinearResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s Linear connection: workspace, team, project, labels, event toggles and status (never a token). `configured` is false when this deployment has no Linear app.
   */
  async getIntegrationLinear(initOverrides?: RequestInit): Promise<GetIntegrationLinearResponse> {
    const response = await this.getIntegrationLinearRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store\'s Notion sync: workspace, parent page, the Crossly databases, last sync, rows per database, the last error.
   */
  async getIntegrationNotionRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationNotionResponse>> {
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
      path: `/v1/integrations/notion`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationNotionResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s Notion sync: workspace, parent page, the Crossly databases, last sync, rows per database, the last error.
   */
  async getIntegrationNotion(initOverrides?: RequestInit): Promise<IntegrationNotionResponse> {
    const response = await this.getIntegrationNotionRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store\'s QuickBooks Online connection: company, settings, last sync, failed and out-of-sync documents, the last error.
   */
  async getIntegrationQuickbookRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetIntegrationQuickbookResponse>> {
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
      path: `/v1/integrations/quickbooks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetIntegrationQuickbookResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s QuickBooks Online connection: company, settings, last sync, failed and out-of-sync documents, the last error.
   */
  async getIntegrationQuickbook(initOverrides?: RequestInit): Promise<GetIntegrationQuickbookResponse> {
    const response = await this.getIntegrationQuickbookRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store\'s Sentry integration: configured, install link, linked org and status.
   */
  async getIntegrationSentryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetIntegrationSentryResponse>> {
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
      path: `/v1/integrations/sentry`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetIntegrationSentryResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s Sentry integration: configured, install link, linked org and status.
   */
  async getIntegrationSentry(initOverrides?: RequestInit): Promise<GetIntegrationSentryResponse> {
    const response = await this.getIntegrationSentryRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store\'s Slack workspaces: channel, event toggles and status (never a token). `configured` is false when this deployment has no Slack app.
   */
  async getIntegrationSlackRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetIntegrationSlackResponse>> {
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
      path: `/v1/integrations/slack`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetIntegrationSlackResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s Slack workspaces: channel, event toggles and status (never a token). `configured` is false when this deployment has no Slack app.
   */
  async getIntegrationSlack(initOverrides?: RequestInit): Promise<GetIntegrationSlackResponse> {
    const response = await this.getIntegrationSlackRaw(initOverrides);
    return await response.value();
  }

  /**
   * Channels the Crossly bot can see in that workspace (public, and private ones it was invited to).
   */
  async getIntegrationSlackChannelRaw(requestParameters: GetIntegrationSlackChannelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetIntegrationSlackChannelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getIntegrationSlackChannel.');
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
      path: `/v1/integrations/slack/{id}/channels`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetIntegrationSlackChannelResponseFromJSON(jsonValue));
  }

  /**
   * Channels the Crossly bot can see in that workspace (public, and private ones it was invited to).
   */
  async getIntegrationSlackChannel(requestParameters: GetIntegrationSlackChannelRequest, initOverrides?: RequestInit): Promise<GetIntegrationSlackChannelResponse> {
    const response = await this.getIntegrationSlackChannelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Supabase sync status: the project, the crossly schema version, last sync, row counts per table, the last error.
   */
  async getIntegrationSupabaseRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetIntegrationSupabaseResponse>> {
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
      path: `/v1/integrations/supabase`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetIntegrationSupabaseResponseFromJSON(jsonValue));
  }

  /**
   * Supabase sync status: the project, the crossly schema version, last sync, row counts per table, the last error.
   */
  async getIntegrationSupabase(initOverrides?: RequestInit): Promise<GetIntegrationSupabaseResponse> {
    const response = await this.getIntegrationSupabaseRaw(initOverrides);
    return await response.value();
  }

  /**
   * Estimate a printed lookbook send: pieces × the seller\'s own per-piece price, per format the account\'s provider prints.
   */
  async getPrintMailEstimateRaw(requestParameters: GetPrintMailEstimateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPrintMailEstimateResponse>> {
    if (requestParameters.lookbookId === null || requestParameters.lookbookId === undefined) {
      throw new runtime.RequiredError('lookbookId','Required parameter requestParameters.lookbookId was null or undefined when calling getPrintMailEstimate.');
    }

    if (requestParameters.count === null || requestParameters.count === undefined) {
      throw new runtime.RequiredError('count','Required parameter requestParameters.count was null or undefined when calling getPrintMailEstimate.');
    }

    const queryParameters: any = {};

    if (requestParameters.lookbookId !== undefined) {
      queryParameters['lookbookId'] = requestParameters.lookbookId;
    }

    if (requestParameters.count !== undefined) {
      queryParameters['count'] = requestParameters.count;
    }

    if (requestParameters.credentialId !== undefined) {
      queryParameters['credentialId'] = requestParameters.credentialId;
    }

    if (requestParameters.format !== undefined) {
      queryParameters['format'] = requestParameters.format;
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
      path: `/v1/print-mail/estimate`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPrintMailEstimateResponseFromJSON(jsonValue));
  }

  /**
   * Estimate a printed lookbook send: pieces × the seller\'s own per-piece price, per format the account\'s provider prints.
   */
  async getPrintMailEstimate(requestParameters: GetPrintMailEstimateRequest, initOverrides?: RequestInit): Promise<GetPrintMailEstimateResponse> {
    const response = await this.getPrintMailEstimateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A CRM connection\'s delivery log, newest first, paged; filter by status.
   */
  async listCrmIntegrationLogsRaw(requestParameters: ListCrmIntegrationLogsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCrmIntegrationLogsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listCrmIntegrationLogs.');
    }

    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.pageSize !== undefined) {
      queryParameters['pageSize'] = requestParameters.pageSize;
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
      path: `/v1/crm/integrations/{id}/logs`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCrmIntegrationLogsResponseFromJSON(jsonValue));
  }

  /**
   * A CRM connection\'s delivery log, newest first, paged; filter by status.
   */
  async listCrmIntegrationLogs(requestParameters: ListCrmIntegrationLogsRequest, initOverrides?: RequestInit): Promise<ListCrmIntegrationLogsResponse> {
    const response = await this.listCrmIntegrationLogsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store\'s CRM connections: provider, name, sync settings, health. Secrets are redacted.
   */
  async listCrmIntegrationsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCrmIntegrationsResponse>> {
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
      path: `/v1/crm/integrations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCrmIntegrationsResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s CRM connections: provider, name, sync settings, health. Secrets are redacted.
   */
  async listCrmIntegrations(initOverrides?: RequestInit): Promise<ListCrmIntegrationsResponse> {
    const response = await this.listCrmIntegrationsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Linear issues Crossly filed for the store (newest first): by store events and by hand. Filter by `recordType` + `recordId`, or `state`.
   */
  async listIntegrationLinearIssuesRaw(requestParameters: ListIntegrationLinearIssuesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationLinearIssuesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.recordType !== undefined) {
      queryParameters['recordType'] = requestParameters.recordType;
    }

    if (requestParameters.recordId !== undefined) {
      queryParameters['recordId'] = requestParameters.recordId;
    }

    if (requestParameters.state !== undefined) {
      queryParameters['state'] = requestParameters.state;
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
      path: `/v1/integrations/linear/issues`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationLinearIssuesResponseFromJSON(jsonValue));
  }

  /**
   * Linear issues Crossly filed for the store (newest first): by store events and by hand. Filter by `recordType` + `recordId`, or `state`.
   */
  async listIntegrationLinearIssues(requestParameters: ListIntegrationLinearIssuesRequest = {}, initOverrides?: RequestInit): Promise<ListIntegrationLinearIssuesResponse> {
    const response = await this.listIntegrationLinearIssuesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A Linear team\'s labels and the workspace\'s labels, for `labelIds`.
   */
  async listIntegrationLinearTeamLabelsRaw(requestParameters: ListIntegrationLinearTeamLabelsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationLinearTeamLabelsResponse>> {
    if (requestParameters.teamId === null || requestParameters.teamId === undefined) {
      throw new runtime.RequiredError('teamId','Required parameter requestParameters.teamId was null or undefined when calling listIntegrationLinearTeamLabels.');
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
      path: `/v1/integrations/linear/teams/{teamId}/labels`.replace(`{${"teamId"}}`, encodeURIComponent(String(requestParameters.teamId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationLinearTeamLabelsResponseFromJSON(jsonValue));
  }

  /**
   * A Linear team\'s labels and the workspace\'s labels, for `labelIds`.
   */
  async listIntegrationLinearTeamLabels(requestParameters: ListIntegrationLinearTeamLabelsRequest, initOverrides?: RequestInit): Promise<ListIntegrationLinearTeamLabelsResponse> {
    const response = await this.listIntegrationLinearTeamLabelsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A Linear team\'s projects, for `projectId`.
   */
  async listIntegrationLinearTeamProjectsRaw(requestParameters: ListIntegrationLinearTeamProjectsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationQuickbookTaxCodesResponse>> {
    if (requestParameters.teamId === null || requestParameters.teamId === undefined) {
      throw new runtime.RequiredError('teamId','Required parameter requestParameters.teamId was null or undefined when calling listIntegrationLinearTeamProjects.');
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
      path: `/v1/integrations/linear/teams/{teamId}/projects`.replace(`{${"teamId"}}`, encodeURIComponent(String(requestParameters.teamId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationQuickbookTaxCodesResponseFromJSON(jsonValue));
  }

  /**
   * A Linear team\'s projects, for `projectId`.
   */
  async listIntegrationLinearTeamProjects(requestParameters: ListIntegrationLinearTeamProjectsRequest, initOverrides?: RequestInit): Promise<ListIntegrationQuickbookTaxCodesResponse> {
    const response = await this.listIntegrationLinearTeamProjectsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Teams in the connected Linear workspace, for `teamId`.
   */
  async listIntegrationLinearTeamsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationLinearTeamsResponse>> {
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
      path: `/v1/integrations/linear/teams`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationLinearTeamsResponseFromJSON(jsonValue));
  }

  /**
   * Teams in the connected Linear workspace, for `teamId`.
   */
  async listIntegrationLinearTeams(initOverrides?: RequestInit): Promise<ListIntegrationLinearTeamsResponse> {
    const response = await this.listIntegrationLinearTeamsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Notion pages shared with Crossly (id, title, url, icon), to pick the one the databases go under.
   */
  async listIntegrationNotionPagesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationNotionPagesResponse>> {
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
      path: `/v1/integrations/notion/pages`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationNotionPagesResponseFromJSON(jsonValue));
  }

  /**
   * The Notion pages shared with Crossly (id, title, url, icon), to pick the one the databases go under.
   */
  async listIntegrationNotionPages(initOverrides?: RequestInit): Promise<ListIntegrationNotionPagesResponse> {
    const response = await this.listIntegrationNotionPagesRaw(initOverrides);
    return await response.value();
  }

  /**
   * The QuickBooks company\'s active accounts (id, name, type), for the account mapping.
   */
  async listIntegrationQuickbookAccountsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationQuickbookAccountsResponse>> {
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
      path: `/v1/integrations/quickbooks/accounts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationQuickbookAccountsResponseFromJSON(jsonValue));
  }

  /**
   * The QuickBooks company\'s active accounts (id, name, type), for the account mapping.
   */
  async listIntegrationQuickbookAccounts(initOverrides?: RequestInit): Promise<ListIntegrationQuickbookAccountsResponse> {
    const response = await this.listIntegrationQuickbookAccountsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Sync history: the QuickBooks documents Crossly posted or will post, newest first, with status and error. Page with `cursor`.
   */
  async listIntegrationQuickbookDocsRaw(requestParameters: ListIntegrationQuickbookDocsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationQuickbookDocsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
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
      path: `/v1/integrations/quickbooks/docs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationQuickbookDocsResponseFromJSON(jsonValue));
  }

  /**
   * Sync history: the QuickBooks documents Crossly posted or will post, newest first, with status and error. Page with `cursor`.
   */
  async listIntegrationQuickbookDocs(requestParameters: ListIntegrationQuickbookDocsRequest = {}, initOverrides?: RequestInit): Promise<ListIntegrationQuickbookDocsResponse> {
    const response = await this.listIntegrationQuickbookDocsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The QuickBooks company\'s tax codes (companies outside the US pick the exempt one every line carries).
   */
  async listIntegrationQuickbookTaxCodesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationQuickbookTaxCodesResponse>> {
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
      path: `/v1/integrations/quickbooks/tax-codes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationQuickbookTaxCodesResponseFromJSON(jsonValue));
  }

  /**
   * The QuickBooks company\'s tax codes (companies outside the US pick the exempt one every line carries).
   */
  async listIntegrationQuickbookTaxCodes(initOverrides?: RequestInit): Promise<ListIntegrationQuickbookTaxCodesResponse> {
    const response = await this.listIntegrationQuickbookTaxCodesRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Sentry Alert Action log: each alert event Crossly acted on and what it did.
   */
  async listIntegrationSentryActionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationSentryActionsResponse>> {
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
      path: `/v1/integrations/sentry/actions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationSentryActionsResponseFromJSON(jsonValue));
  }

  /**
   * The Sentry Alert Action log: each alert event Crossly acted on and what it did.
   */
  async listIntegrationSentryActions(initOverrides?: RequestInit): Promise<ListIntegrationSentryActionsResponse> {
    const response = await this.listIntegrationSentryActionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Sentry issues linked to the store\'s listings, orders and workflow runs.
   */
  async listIntegrationSentryLinksRaw(requestParameters: ListIntegrationSentryLinksRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationSentryLinksResponse>> {
    const queryParameters: any = {};

    if (requestParameters.recordType !== undefined) {
      queryParameters['recordType'] = requestParameters.recordType;
    }

    if (requestParameters.recordId !== undefined) {
      queryParameters['recordId'] = requestParameters.recordId;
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
      path: `/v1/integrations/sentry/links`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationSentryLinksResponseFromJSON(jsonValue));
  }

  /**
   * Sentry issues linked to the store\'s listings, orders and workflow runs.
   */
  async listIntegrationSentryLinks(requestParameters: ListIntegrationSentryLinksRequest = {}, initOverrides?: RequestInit): Promise<ListIntegrationSentryLinksResponse> {
    const response = await this.listIntegrationSentryLinksRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The connected Supabase account\'s projects (ref, name, region, status), to pick one.
   */
  async listIntegrationSupabaseProjectsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListIntegrationSupabaseProjectsResponse>> {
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
      path: `/v1/integrations/supabase/projects`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListIntegrationSupabaseProjectsResponseFromJSON(jsonValue));
  }

  /**
   * The connected Supabase account\'s projects (ref, name, region, status), to pick one.
   */
  async listIntegrationSupabaseProjects(initOverrides?: RequestInit): Promise<ListIntegrationSupabaseProjectsResponse> {
    const response = await this.listIntegrationSupabaseProjectsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Deprecated (one release; use GET /api/v1/webhooks): every webhook of the seller as an old-style notification destination (provider slack/discord/webhook, plus kind), and any destination not yet copied to webhooks.
   */
  async listNotificationIntegrationsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListNotificationIntegrationsResponse>> {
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
      path: `/v1/notification-integrations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListNotificationIntegrationsResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated (one release; use GET /api/v1/webhooks): every webhook of the seller as an old-style notification destination (provider slack/discord/webhook, plus kind), and any destination not yet copied to webhooks.
   */
  async listNotificationIntegrations(initOverrides?: RequestInit): Promise<ListNotificationIntegrationsResponse> {
    const response = await this.listNotificationIntegrationsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The store\'s Lob and PostGrid accounts: mode, key as last 4, return address, per-piece prices.
   */
  async listPrintMailCredentialsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPrintMailCredentialsResponse>> {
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
      path: `/v1/print-mail/credentials`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPrintMailCredentialsResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s Lob and PostGrid accounts: mode, key as last 4, return address, per-piece prices.
   */
  async listPrintMailCredentials(initOverrides?: RequestInit): Promise<ListPrintMailCredentialsResponse> {
    const response = await this.listPrintMailCredentialsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Rename, pause, re-key or change what a CRM receives (sources, opted-in only, field mapping). Blank secrets keep the stored ones.
   */
  async updateCrmIntegrationRaw(requestParameters: UpdateCrmIntegrationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCrmIntegrationResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateCrmIntegration.');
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
      path: `/v1/crm/integrations/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateCrmIntegrationRequestToJSON(requestParameters.updateCrmIntegrationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCrmIntegrationResponseFromJSON(jsonValue));
  }

  /**
   * Rename, pause, re-key or change what a CRM receives (sources, opted-in only, field mapping). Blank secrets keep the stored ones.
   */
  async updateCrmIntegration(requestParameters: UpdateCrmIntegrationOperationRequest, initOverrides?: RequestInit): Promise<CreateCrmIntegrationResponse> {
    const response = await this.updateCrmIntegrationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Connect Figma with a personal access token, or save your own Canva Connect app (client id + secret; finish the Canva sign-in in the dashboard).
   */
  async updateDesignToolRaw(requestParameters: UpdateDesignToolRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateDesignToolResponse>> {
    if (requestParameters.tool === null || requestParameters.tool === undefined) {
      throw new runtime.RequiredError('tool','Required parameter requestParameters.tool was null or undefined when calling updateDesignTool.');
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
      path: `/v1/design-tools/{tool}`.replace(`{${"tool"}}`, encodeURIComponent(String(requestParameters.tool))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: TokenObjectToJSON(requestParameters.tokenObject),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateDesignToolResponseFromJSON(jsonValue));
  }

  /**
   * Connect Figma with a personal access token, or save your own Canva Connect app (client id + secret; finish the Canva sign-in in the dashboard).
   */
  async updateDesignTool(requestParameters: UpdateDesignToolRequest, initOverrides?: RequestInit): Promise<UpdateDesignToolResponse> {
    const response = await this.updateDesignToolRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Which alerts reach you in Discord, and instant or one daily summary at an hour of your timezone.
   */
  async updateDiscordAlertRaw(requestParameters: UpdateDiscordAlertOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateDiscordAlertResponse>> {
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
      path: `/v1/discord/alerts`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateDiscordAlertRequestToJSON(requestParameters.updateDiscordAlertRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateDiscordAlertResponseFromJSON(jsonValue));
  }

  /**
   * Which alerts reach you in Discord, and instant or one daily summary at an hour of your timezone.
   */
  async updateDiscordAlert(requestParameters: UpdateDiscordAlertOperationRequest = {}, initOverrides?: RequestInit): Promise<UpdateDiscordAlertResponse> {
    const response = await this.updateDiscordAlertRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit an email sender: label, from address, reply-to, default, settings. Blank secrets keep the stored ones.
   */
  async updateEmailProviderRaw(requestParameters: UpdateEmailProviderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateEmailProviderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateEmailProvider.');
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
      path: `/v1/email-providers/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateEmailProviderRequestToJSON(requestParameters.updateEmailProviderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateEmailProviderResponseFromJSON(jsonValue));
  }

  /**
   * Edit an email sender: label, from address, reply-to, default, settings. Blank secrets keep the stored ones.
   */
  async updateEmailProvider(requestParameters: UpdateEmailProviderOperationRequest, initOverrides?: RequestInit): Promise<UpdateEmailProviderResponse> {
    const response = await this.updateEmailProviderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the team issues are filed in (`teamId`, null stops automatic issues), the project and labels, and which store events file an issue (`events`).
   */
  async updateIntegrationLinearRaw(requestParameters: UpdateIntegrationLinearOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateIntegrationLinearResponse>> {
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
      path: `/v1/integrations/linear`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateIntegrationLinearRequestToJSON(requestParameters.updateIntegrationLinearRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateIntegrationLinearResponseFromJSON(jsonValue));
  }

  /**
   * Set the team issues are filed in (`teamId`, null stops automatic issues), the project and labels, and which store events file an issue (`events`).
   */
  async updateIntegrationLinear(requestParameters: UpdateIntegrationLinearOperationRequest = {}, initOverrides?: RequestInit): Promise<UpdateIntegrationLinearResponse> {
    const response = await this.updateIntegrationLinearRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sync under this Notion page: makes the Crossly Sales and Inventory databases (and Listings, when on) there now and queues the first full sync.
   */
  async updateIntegrationNotionPageRaw(requestParameters: UpdateIntegrationNotionPageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationNotionResponse>> {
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
      path: `/v1/integrations/notion/page`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateIntegrationNotionPageRequestToJSON(requestParameters.updateIntegrationNotionPageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationNotionResponseFromJSON(jsonValue));
  }

  /**
   * Sync under this Notion page: makes the Crossly Sales and Inventory databases (and Listings, when on) there now and queues the first full sync.
   */
  async updateIntegrationNotionPage(requestParameters: UpdateIntegrationNotionPageOperationRequest = {}, initOverrides?: RequestInit): Promise<IntegrationNotionResponse> {
    const response = await this.updateIntegrationNotionPageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn the optional Crossly Listings database on or off.
   */
  async updateIntegrationNotionSettingRaw(requestParameters: UpdateIntegrationNotionSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<IntegrationNotionResponse>> {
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
      path: `/v1/integrations/notion/settings`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateIntegrationNotionSettingRequestToJSON(requestParameters.updateIntegrationNotionSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IntegrationNotionResponseFromJSON(jsonValue));
  }

  /**
   * Turn the optional Crossly Listings database on or off.
   */
  async updateIntegrationNotionSetting(requestParameters: UpdateIntegrationNotionSettingOperationRequest = {}, initOverrides?: RequestInit): Promise<IntegrationNotionResponse> {
    const response = await this.updateIntegrationNotionSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change the sync settings: summary or per-order mode, start date, time zone, clearing account mode, COGS posting, the account mapping (role → QuickBooks account id) and the tax code.
   */
  async updateIntegrationQuickbookSettingRaw(requestParameters: UpdateIntegrationQuickbookSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetIntegrationQuickbookResponse>> {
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
      path: `/v1/integrations/quickbooks/settings`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateIntegrationQuickbookSettingRequestToJSON(requestParameters.updateIntegrationQuickbookSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetIntegrationQuickbookResponseFromJSON(jsonValue));
  }

  /**
   * Change the sync settings: summary or per-order mode, start date, time zone, clearing account mode, COGS posting, the account mapping (role → QuickBooks account id) and the tax code.
   */
  async updateIntegrationQuickbookSetting(requestParameters: UpdateIntegrationQuickbookSettingOperationRequest = {}, initOverrides?: RequestInit): Promise<GetIntegrationQuickbookResponse> {
    const response = await this.updateIntegrationQuickbookSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the channel Crossly posts to (`channelId`, null to stop) and which events it posts (`notify`).
   */
  async updateIntegrationSlackRaw(requestParameters: UpdateIntegrationSlackOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateIntegrationSlackResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateIntegrationSlack.');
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
      path: `/v1/integrations/slack/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateIntegrationSlackRequestToJSON(requestParameters.updateIntegrationSlackRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateIntegrationSlackResponseFromJSON(jsonValue));
  }

  /**
   * Set the channel Crossly posts to (`channelId`, null to stop) and which events it posts (`notify`).
   */
  async updateIntegrationSlack(requestParameters: UpdateIntegrationSlackOperationRequest, initOverrides?: RequestInit): Promise<UpdateIntegrationSlackResponse> {
    const response = await this.updateIntegrationSlackRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sync into this Supabase project: creates the crossly schema there now and queues the first full sync.
   */
  async updateIntegrationSupabaseProjectRaw(requestParameters: UpdateIntegrationSupabaseProjectOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetIntegrationSupabaseResponse>> {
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
      path: `/v1/integrations/supabase/project`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateIntegrationSupabaseProjectRequestToJSON(requestParameters.updateIntegrationSupabaseProjectRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetIntegrationSupabaseResponseFromJSON(jsonValue));
  }

  /**
   * Sync into this Supabase project: creates the crossly schema there now and queues the first full sync.
   */
  async updateIntegrationSupabaseProject(requestParameters: UpdateIntegrationSupabaseProjectOperationRequest = {}, initOverrides?: RequestInit): Promise<GetIntegrationSupabaseResponse> {
    const response = await this.updateIntegrationSupabaseProjectRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated alias: edit a notification destination. Use PATCH /api/v1/webhooks/{id}.
   */
  async updateNotificationIntegrationRaw(requestParameters: UpdateNotificationIntegrationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateNotificationIntegration.');
    }

    if (requestParameters.updateNotificationIntegrationRequest === null || requestParameters.updateNotificationIntegrationRequest === undefined) {
      throw new runtime.RequiredError('updateNotificationIntegrationRequest','Required parameter requestParameters.updateNotificationIntegrationRequest was null or undefined when calling updateNotificationIntegration.');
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
      path: `/v1/notification-integrations/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateNotificationIntegrationRequestToJSON(requestParameters.updateNotificationIntegrationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated alias: edit a notification destination. Use PATCH /api/v1/webhooks/{id}.
   */
  async updateNotificationIntegration(requestParameters: UpdateNotificationIntegrationOperationRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.updateNotificationIntegrationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a print and mail account: label, return address, per-piece prices (cents per format).
   */
  async updatePrintMailCredentialRaw(requestParameters: UpdatePrintMailCredentialOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePrintMailCredentialResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updatePrintMailCredential.');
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
      path: `/v1/print-mail/credentials/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdatePrintMailCredentialRequestToJSON(requestParameters.updatePrintMailCredentialRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePrintMailCredentialResponseFromJSON(jsonValue));
  }

  /**
   * Change a print and mail account: label, return address, per-piece prices (cents per format).
   */
  async updatePrintMailCredential(requestParameters: UpdatePrintMailCredentialOperationRequest, initOverrides?: RequestInit): Promise<CreatePrintMailCredentialResponse> {
    const response = await this.updatePrintMailCredentialRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetPrintMailEstimateFormatEnum {
  Postcard4x6 = 'postcard_4x6',
  Postcard6x9 = 'postcard_6x9',
  Postcard6x11 = 'postcard_6x11',
  Booklet8x5 = 'booklet_8x5'
}
export enum ListCrmIntegrationLogsStatusEnum {
  Pending = 'pending',
  Sent = 'sent',
  Failed = 'failed',
  Retrying = 'retrying'
}
export enum ListIntegrationLinearIssuesRecordTypeEnum {
  Connection = 'connection',
  Listing = 'listing',
  Workflow = 'workflow',
  Order = 'order',
  InventoryItem = 'inventory_item'
}
export enum ListIntegrationLinearIssuesStateEnum {
  Open = 'open',
  Resolved = 'resolved'
}
export enum ListIntegrationQuickbookDocsStatusEnum {
  Pending = 'pending',
  Failed = 'failed',
  Posted = 'posted',
  DeletedInQbo = 'deleted_in_qbo'
}
export enum ListIntegrationSentryLinksRecordTypeEnum {
  Listing = 'listing',
  WorkflowRun = 'workflow_run',
  Order = 'order'
}
