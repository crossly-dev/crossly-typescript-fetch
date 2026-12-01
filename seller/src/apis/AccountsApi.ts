import * as runtime from '../runtime.ts';
import {
  CreateAccountRequest,
  CreateAccountRequestFromJSON,
  CreateAccountRequestToJSON,
  CreateAccountResponse,
  CreateAccountResponseFromJSON,
  CreateAccountResponseToJSON,
  CreateConnectionCardnexusApiKeyResponse,
  CreateConnectionCardnexusApiKeyResponseFromJSON,
  CreateConnectionCardnexusApiKeyResponseToJSON,
  CreateConnectionEmailCheckResponse,
  CreateConnectionEmailCheckResponseFromJSON,
  CreateConnectionEmailCheckResponseToJSON,
  CreateConnectionEmailImapRequest,
  CreateConnectionEmailImapRequestFromJSON,
  CreateConnectionEmailImapRequestToJSON,
  CreateConnectionEmailImapResponse,
  CreateConnectionEmailImapResponseFromJSON,
  CreateConnectionEmailImapResponseToJSON,
  CreateConnectionEmailImapTestRequest,
  CreateConnectionEmailImapTestRequestFromJSON,
  CreateConnectionEmailImapTestRequestToJSON,
  CreateConnectionEmailImapTestResponse,
  CreateConnectionEmailImapTestResponseFromJSON,
  CreateConnectionEmailImapTestResponseToJSON,
  CreateConnectionLightspeedXTokenRequest,
  CreateConnectionLightspeedXTokenRequestFromJSON,
  CreateConnectionLightspeedXTokenRequestToJSON,
  CreateConnectionLightspeedXTokenResponse,
  CreateConnectionLightspeedXTokenResponseFromJSON,
  CreateConnectionLightspeedXTokenResponseToJSON,
  CreateConnectionSettingActionResponse,
  CreateConnectionSettingActionResponseFromJSON,
  CreateConnectionSettingActionResponseToJSON,
  CreateConnectionStoreAttachRequest,
  CreateConnectionStoreAttachRequestFromJSON,
  CreateConnectionStoreAttachRequestToJSON,
  CreateConnectionStoreAttachResponse,
  CreateConnectionStoreAttachResponseFromJSON,
  CreateConnectionStoreAttachResponseToJSON,
  CreateConnectionStoreCopyRequest,
  CreateConnectionStoreCopyRequestFromJSON,
  CreateConnectionStoreCopyRequestToJSON,
  CreateConnectionStoreCopyResponse,
  CreateConnectionStoreCopyResponseFromJSON,
  CreateConnectionStoreCopyResponseToJSON,
  CreateConnectionStoreDetachResponse,
  CreateConnectionStoreDetachResponseFromJSON,
  CreateConnectionStoreDetachResponseToJSON,
  CreatePlatformAccountConnectRequest,
  CreatePlatformAccountConnectRequestFromJSON,
  CreatePlatformAccountConnectRequestToJSON,
  CreatePlatformAccountConnectResponse,
  CreatePlatformAccountConnectResponseFromJSON,
  CreatePlatformAccountConnectResponseToJSON,
  CreatePlatformAccountDisconnectResponse,
  CreatePlatformAccountDisconnectResponseFromJSON,
  CreatePlatformAccountDisconnectResponseToJSON,
  CreatePlatformAccountHistoryImportRequest,
  CreatePlatformAccountHistoryImportRequestFromJSON,
  CreatePlatformAccountHistoryImportRequestToJSON,
  CreatePlatformAccountHistoryImportResponse,
  CreatePlatformAccountHistoryImportResponseFromJSON,
  CreatePlatformAccountHistoryImportResponseToJSON,
  CreatePlatformAccountRefreshStatusResponse,
  CreatePlatformAccountRefreshStatusResponseFromJSON,
  CreatePlatformAccountRefreshStatusResponseToJSON,
  DeleteConnectionEmailResponse,
  DeleteConnectionEmailResponseFromJSON,
  DeleteConnectionEmailResponseToJSON,
  DeleteConnectionOwnAppResponse,
  DeleteConnectionOwnAppResponseFromJSON,
  DeleteConnectionOwnAppResponseToJSON,
  GetChannelAccountHistoryImportResponse,
  GetChannelAccountHistoryImportResponseFromJSON,
  GetChannelAccountHistoryImportResponseToJSON,
  GetConnectionEmailResponse,
  GetConnectionEmailResponseFromJSON,
  GetConnectionEmailResponseToJSON,
  GetConnectionExtensionOnlineResponse,
  GetConnectionExtensionOnlineResponseFromJSON,
  GetConnectionExtensionOnlineResponseToJSON,
  GetConnectionPolicyManagementOptionResponse,
  GetConnectionPolicyManagementOptionResponseFromJSON,
  GetConnectionPolicyManagementOptionResponseToJSON,
  GetConnectionSettingResponse,
  GetConnectionSettingResponseFromJSON,
  GetConnectionSettingResponseToJSON,
  GetConnectionStoreResponse,
  GetConnectionStoreResponseFromJSON,
  GetConnectionStoreResponseToJSON,
  GetOauthInitResponse,
  GetOauthInitResponseFromJSON,
  GetOauthInitResponseToJSON,
  GetPlatformLimitResponse,
  GetPlatformLimitResponseFromJSON,
  GetPlatformLimitResponseToJSON,
  ListAccountsResponse,
  ListAccountsResponseFromJSON,
  ListAccountsResponseToJSON,
  ListConnectionEmailEmailsResponse,
  ListConnectionEmailEmailsResponseFromJSON,
  ListConnectionEmailEmailsResponseToJSON,
  ListConnectionEmailResponse,
  ListConnectionEmailResponseFromJSON,
  ListConnectionEmailResponseToJSON,
  ListConnectionHealthResponse,
  ListConnectionHealthResponseFromJSON,
  ListConnectionHealthResponseToJSON,
  ListConnectionOwnAppsResponse,
  ListConnectionOwnAppsResponseFromJSON,
  ListConnectionOwnAppsResponseToJSON,
  ListConnectionPolicyManagementItem,
  ListConnectionPolicyManagementItemFromJSON,
  ListConnectionPolicyManagementItemToJSON,
  ListConnectionPolicyManagementResponse,
  ListConnectionPolicyManagementResponseFromJSON,
  ListConnectionPolicyManagementResponseToJSON,
  ListConnectionsResponse,
  ListConnectionsResponseFromJSON,
  ListConnectionsResponseToJSON,
  ListPlatformsResponse,
  ListPlatformsResponseFromJSON,
  ListPlatformsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  SuccessResponse,
  SuccessResponseFromJSON,
  SuccessResponseToJSON,
  UpdateChannelAccountHistoryImportRequest,
  UpdateChannelAccountHistoryImportRequestFromJSON,
  UpdateChannelAccountHistoryImportRequestToJSON,
  UpdateChannelAccountHistoryImportResponse,
  UpdateChannelAccountHistoryImportResponseFromJSON,
  UpdateChannelAccountHistoryImportResponseToJSON,
  UpdateConnectionEmailImapRequest,
  UpdateConnectionEmailImapRequestFromJSON,
  UpdateConnectionEmailImapRequestToJSON,
  UpdateConnectionEmailResponse,
  UpdateConnectionEmailResponseFromJSON,
  UpdateConnectionEmailResponseToJSON,
  UpdateConnectionOwnAppRequest,
  UpdateConnectionOwnAppRequestFromJSON,
  UpdateConnectionOwnAppRequestToJSON,
  UpdateConnectionOwnAppResponse,
  UpdateConnectionOwnAppResponseFromJSON,
  UpdateConnectionOwnAppResponseToJSON,
  UpdateConnectionPolicyManagementRequest,
  UpdateConnectionPolicyManagementRequestFromJSON,
  UpdateConnectionPolicyManagementRequestToJSON,
  UpdatePlatformPreferenceRequest,
  UpdatePlatformPreferenceRequestFromJSON,
  UpdatePlatformPreferenceRequestToJSON,
  UpdatePlatformPreferenceResponse,
  UpdatePlatformPreferenceResponseFromJSON,
  UpdatePlatformPreferenceResponseToJSON,
  UpdateWeb3MarketplaceKeyRequest,
  UpdateWeb3MarketplaceKeyRequestFromJSON,
  UpdateWeb3MarketplaceKeyRequestToJSON,
} from '../models/index.ts';

export interface CreateAccountOperationRequest {
  createAccountRequest: CreateAccountRequest;
}

export interface CreateConnectionCardnexusApiKeyRequest {
  updateWeb3MarketplaceKeyRequest: UpdateWeb3MarketplaceKeyRequest;
}

export interface CreateConnectionEmailCheckRequest {
  id: string;
}

export interface CreateConnectionEmailImapOperationRequest {
  createConnectionEmailImapRequest: CreateConnectionEmailImapRequest;
}

export interface CreateConnectionEmailImapTestOperationRequest {
  createConnectionEmailImapTestRequest: CreateConnectionEmailImapTestRequest;
}

export interface CreateConnectionLightspeedXTokenOperationRequest {
  createConnectionLightspeedXTokenRequest: CreateConnectionLightspeedXTokenRequest;
}

export interface CreateConnectionSettingActionRequest {
  accountId: string;
  panelId: CreateConnectionSettingActionPanelIdEnum;
  actionId: CreateConnectionSettingActionActionIdEnum;
}

export interface CreateConnectionStoreAttachOperationRequest {
  createConnectionStoreAttachRequest?: CreateConnectionStoreAttachRequest;
}

export interface CreateConnectionStoreCopyOperationRequest {
  createConnectionStoreCopyRequest?: CreateConnectionStoreCopyRequest;
}

export interface CreateConnectionStoreDetachRequest {
  createConnectionStoreAttachRequest?: CreateConnectionStoreAttachRequest;
}

export interface CreatePlatformAccountConnectOperationRequest {
  platform: string;
  createPlatformAccountConnectRequest?: CreatePlatformAccountConnectRequest;
}

export interface CreatePlatformAccountDisconnectRequest {
  platform: string;
}

export interface CreatePlatformAccountHistoryImportOperationRequest {
  platform: string;
  createPlatformAccountHistoryImportRequest: CreatePlatformAccountHistoryImportRequest;
}

export interface DeleteAccountRequest {
  id: string;
}

export interface DeleteConnectionByIdRequest {
  id: string;
}

export interface DeleteConnectionEmailRequest {
  id: string;
}

export interface DeleteConnectionEmailImapRequest {
  id: string;
}

export interface DeleteConnectionOwnAppRequest {
  platform: string;
}

export interface GetChannelAccountHistoryImportRequest {
  accountId: string;
}

export interface GetConnectionEmailRequest {
  id: string;
}

export interface GetConnectionPolicyManagementOptionRequest {
  connectionId: string;
  source: string;
}

export interface GetConnectionSettingRequest {
  accountId: string;
  panelId: GetConnectionSettingPanelIdEnum;
}

export interface GetOauthInitRequest {
  platform: string;
  shop?: string;
  region?: string;
  siteUrl?: string;
}

export interface ListConnectionEmailEmailsRequest {
  id: string;
  q?: string;
  platform?: string;
  type?: ListConnectionEmailEmailsTypeEnum;
  match?: ListConnectionEmailEmailsMatchEnum;
  from?: Date;
  to?: Date;
  cursor?: string;
  limit?: number;
}

export interface UpdateChannelAccountHistoryImportOperationRequest {
  accountId: string;
  updateChannelAccountHistoryImportRequest: UpdateChannelAccountHistoryImportRequest;
}

export interface UpdateConnectionEmailRequest {
  id: string;
  updateConnectionEmailImapRequest: UpdateConnectionEmailImapRequest;
}

export interface UpdateConnectionEmailImapOperationRequest {
  id: string;
  updateConnectionEmailImapRequest: UpdateConnectionEmailImapRequest;
}

export interface UpdateConnectionOwnAppOperationRequest {
  platform: string;
  updateConnectionOwnAppRequest: UpdateConnectionOwnAppRequest;
}

export interface UpdateConnectionPolicyManagementOperationRequest {
  connectionId: string;
  updateConnectionPolicyManagementRequest: UpdateConnectionPolicyManagementRequest;
}

export interface UpdateConnectionSettingRequest {
  accountId: string;
  panelId: UpdateConnectionSettingPanelIdEnum;
  requestBody: { [key: string]: object; };
}

export interface UpdatePlatformPreferenceOperationRequest {
  platform: string;
  updatePlatformPreferenceRequest: UpdatePlatformPreferenceRequest;
  connectionId?: string;
}

export class AccountsApi extends runtime.BaseAPI {

  /**
   * Connect a new platform account (kicks off OAuth or extension handshake).
   */
  async createAccountRaw(requestParameters: CreateAccountOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateAccountResponse>> {
    if (requestParameters.createAccountRequest === null || requestParameters.createAccountRequest === undefined) {
      throw new runtime.RequiredError('createAccountRequest','Required parameter requestParameters.createAccountRequest was null or undefined when calling createAccount.');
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
      path: `/v1/accounts`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateAccountRequestToJSON(requestParameters.createAccountRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateAccountResponseFromJSON(jsonValue));
  }

  /**
   * Connect a new platform account (kicks off OAuth or extension handshake).
   */
  async createAccount(requestParameters: CreateAccountOperationRequest, initOverrides?: RequestInit): Promise<CreateAccountResponse> {
    const response = await this.createAccountRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Connect CardNexus with a personal API key (validated live before it is stored).
   */
  async createConnectionCardnexusApiKeyRaw(requestParameters: CreateConnectionCardnexusApiKeyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateConnectionCardnexusApiKeyResponse>> {
    if (requestParameters.updateWeb3MarketplaceKeyRequest === null || requestParameters.updateWeb3MarketplaceKeyRequest === undefined) {
      throw new runtime.RequiredError('updateWeb3MarketplaceKeyRequest','Required parameter requestParameters.updateWeb3MarketplaceKeyRequest was null or undefined when calling createConnectionCardnexusApiKey.');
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
      path: `/v1/connections/cardnexus/api-key`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWeb3MarketplaceKeyRequestToJSON(requestParameters.updateWeb3MarketplaceKeyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateConnectionCardnexusApiKeyResponseFromJSON(jsonValue));
  }

  /**
   * Connect CardNexus with a personal API key (validated live before it is stored).
   */
  async createConnectionCardnexusApiKey(requestParameters: CreateConnectionCardnexusApiKeyRequest, initOverrides?: RequestInit): Promise<CreateConnectionCardnexusApiKeyResponse> {
    const response = await this.createConnectionCardnexusApiKeyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check an email connection now: sign in to it live (IMAP login, or a working Gmail / Outlook token) and, when that works and it is not paused, scan it straight away. data.ok false carries a plain reason.
   */
  async createConnectionEmailCheckRaw(requestParameters: CreateConnectionEmailCheckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateConnectionEmailCheckResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createConnectionEmailCheck.');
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
      path: `/v1/connections/email/{id}/check`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateConnectionEmailCheckResponseFromJSON(jsonValue));
  }

  /**
   * Check an email connection now: sign in to it live (IMAP login, or a working Gmail / Outlook token) and, when that works and it is not paused, scan it straight away. data.ok false carries a plain reason.
   */
  async createConnectionEmailCheck(requestParameters: CreateConnectionEmailCheckRequest, initOverrides?: RequestInit): Promise<CreateConnectionEmailCheckResponse> {
    const response = await this.createConnectionEmailCheckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add an IMAP mailbox. The sign-in is verified before it is saved; most providers need an app password. watchedPlatforms picks the marketplaces it is read for (null = all).
   */
  async createConnectionEmailImapRaw(requestParameters: CreateConnectionEmailImapOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateConnectionEmailImapResponse>> {
    if (requestParameters.createConnectionEmailImapRequest === null || requestParameters.createConnectionEmailImapRequest === undefined) {
      throw new runtime.RequiredError('createConnectionEmailImapRequest','Required parameter requestParameters.createConnectionEmailImapRequest was null or undefined when calling createConnectionEmailImap.');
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
      path: `/v1/connections/email/imap`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateConnectionEmailImapRequestToJSON(requestParameters.createConnectionEmailImapRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateConnectionEmailImapResponseFromJSON(jsonValue));
  }

  /**
   * Add an IMAP mailbox. The sign-in is verified before it is saved; most providers need an app password. watchedPlatforms picks the marketplaces it is read for (null = all).
   */
  async createConnectionEmailImap(requestParameters: CreateConnectionEmailImapOperationRequest, initOverrides?: RequestInit): Promise<CreateConnectionEmailImapResponse> {
    const response = await this.createConnectionEmailImapRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check IMAP credentials without saving them. A failure is a 400 with a plain reason.
   */
  async createConnectionEmailImapTestRaw(requestParameters: CreateConnectionEmailImapTestOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateConnectionEmailImapTestResponse>> {
    if (requestParameters.createConnectionEmailImapTestRequest === null || requestParameters.createConnectionEmailImapTestRequest === undefined) {
      throw new runtime.RequiredError('createConnectionEmailImapTestRequest','Required parameter requestParameters.createConnectionEmailImapTestRequest was null or undefined when calling createConnectionEmailImapTest.');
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
      path: `/v1/connections/email/imap/test`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateConnectionEmailImapTestRequestToJSON(requestParameters.createConnectionEmailImapTestRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateConnectionEmailImapTestResponseFromJSON(jsonValue));
  }

  /**
   * Check IMAP credentials without saving them. A failure is a 400 with a plain reason.
   */
  async createConnectionEmailImapTest(requestParameters: CreateConnectionEmailImapTestOperationRequest, initOverrides?: RequestInit): Promise<CreateConnectionEmailImapTestResponse> {
    const response = await this.createConnectionEmailImapTestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Connect Lightspeed X-Series with a personal token (Setup → Personal tokens, Plus plan) and the store prefix.
   */
  async createConnectionLightspeedXTokenRaw(requestParameters: CreateConnectionLightspeedXTokenOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateConnectionLightspeedXTokenResponse>> {
    if (requestParameters.createConnectionLightspeedXTokenRequest === null || requestParameters.createConnectionLightspeedXTokenRequest === undefined) {
      throw new runtime.RequiredError('createConnectionLightspeedXTokenRequest','Required parameter requestParameters.createConnectionLightspeedXTokenRequest was null or undefined when calling createConnectionLightspeedXToken.');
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
      path: `/v1/connections/lightspeed_x/token`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateConnectionLightspeedXTokenRequestToJSON(requestParameters.createConnectionLightspeedXTokenRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateConnectionLightspeedXTokenResponseFromJSON(jsonValue));
  }

  /**
   * Connect Lightspeed X-Series with a personal token (Setup → Personal tokens, Plus plan) and the store prefix.
   */
  async createConnectionLightspeedXToken(requestParameters: CreateConnectionLightspeedXTokenOperationRequest, initOverrides?: RequestInit): Promise<CreateConnectionLightspeedXTokenResponse> {
    const response = await this.createConnectionLightspeedXTokenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Run a settings panel\'s action (sync_business_policies: import the eBay account\'s business policies as Crossly policies).
   */
  async createConnectionSettingActionRaw(requestParameters: CreateConnectionSettingActionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateConnectionSettingActionResponse>> {
    if (requestParameters.accountId === null || requestParameters.accountId === undefined) {
      throw new runtime.RequiredError('accountId','Required parameter requestParameters.accountId was null or undefined when calling createConnectionSettingAction.');
    }

    if (requestParameters.panelId === null || requestParameters.panelId === undefined) {
      throw new runtime.RequiredError('panelId','Required parameter requestParameters.panelId was null or undefined when calling createConnectionSettingAction.');
    }

    if (requestParameters.actionId === null || requestParameters.actionId === undefined) {
      throw new runtime.RequiredError('actionId','Required parameter requestParameters.actionId was null or undefined when calling createConnectionSettingAction.');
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
      path: `/v1/connections/{accountId}/settings/{panelId}/actions/{actionId}`.replace(`{${"accountId"}}`, encodeURIComponent(String(requestParameters.accountId))).replace(`{${"panelId"}}`, encodeURIComponent(String(requestParameters.panelId))).replace(`{${"actionId"}}`, encodeURIComponent(String(requestParameters.actionId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateConnectionSettingActionResponseFromJSON(jsonValue));
  }

  /**
   * Run a settings panel\'s action (sync_business_policies: import the eBay account\'s business policies as Crossly policies).
   */
  async createConnectionSettingAction(requestParameters: CreateConnectionSettingActionRequest, initOverrides?: RequestInit): Promise<CreateConnectionSettingActionResponse> {
    const response = await this.createConnectionSettingActionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Let this store (X-Storefront-Id) use one of your marketplace accounts.
   */
  async createConnectionStoreAttachRaw(requestParameters: CreateConnectionStoreAttachOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateConnectionStoreAttachResponse>> {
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
      path: `/v1/connections/stores/attach`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateConnectionStoreAttachRequestToJSON(requestParameters.createConnectionStoreAttachRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateConnectionStoreAttachResponseFromJSON(jsonValue));
  }

  /**
   * Let this store (X-Storefront-Id) use one of your marketplace accounts.
   */
  async createConnectionStoreAttach(requestParameters: CreateConnectionStoreAttachOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateConnectionStoreAttachResponse> {
    const response = await this.createConnectionStoreAttachRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Let several of your stores use a marketplace account at once.
   */
  async createConnectionStoreCopyRaw(requestParameters: CreateConnectionStoreCopyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateConnectionStoreCopyResponse>> {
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
      path: `/v1/connections/stores/copy`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateConnectionStoreCopyRequestToJSON(requestParameters.createConnectionStoreCopyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateConnectionStoreCopyResponseFromJSON(jsonValue));
  }

  /**
   * Let several of your stores use a marketplace account at once.
   */
  async createConnectionStoreCopy(requestParameters: CreateConnectionStoreCopyOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateConnectionStoreCopyResponse> {
    const response = await this.createConnectionStoreCopyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop this store using a marketplace account. The account stays connected for your other stores.
   */
  async createConnectionStoreDetachRaw(requestParameters: CreateConnectionStoreDetachRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateConnectionStoreDetachResponse>> {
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
      path: `/v1/connections/stores/detach`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateConnectionStoreAttachRequestToJSON(requestParameters.createConnectionStoreAttachRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateConnectionStoreDetachResponseFromJSON(jsonValue));
  }

  /**
   * Stop this store using a marketplace account. The account stays connected for your other stores.
   */
  async createConnectionStoreDetach(requestParameters: CreateConnectionStoreDetachRequest = {}, initOverrides?: RequestInit): Promise<CreateConnectionStoreDetachResponse> {
    const response = await this.createConnectionStoreDetachRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revive or initiate connection for a cookie platform.
   */
  async createPlatformAccountConnectRaw(requestParameters: CreatePlatformAccountConnectOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePlatformAccountConnectResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createPlatformAccountConnect.');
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
      path: `/v1/platform-accounts/{platform}/connect`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePlatformAccountConnectRequestToJSON(requestParameters.createPlatformAccountConnectRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePlatformAccountConnectResponseFromJSON(jsonValue));
  }

  /**
   * Revive or initiate connection for a cookie platform.
   */
  async createPlatformAccountConnect(requestParameters: CreatePlatformAccountConnectOperationRequest, initOverrides?: RequestInit): Promise<CreatePlatformAccountConnectResponse> {
    const response = await this.createPlatformAccountConnectRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect every account of a platform (archives the rows and deletes their stored sessions).
   */
  async createPlatformAccountDisconnectRaw(requestParameters: CreatePlatformAccountDisconnectRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePlatformAccountDisconnectResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createPlatformAccountDisconnect.');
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
      path: `/v1/platform-accounts/{platform}/disconnect`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePlatformAccountDisconnectResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect every account of a platform (archives the rows and deletes their stored sessions).
   */
  async createPlatformAccountDisconnect(requestParameters: CreatePlatformAccountDisconnectRequest, initOverrides?: RequestInit): Promise<CreatePlatformAccountDisconnectResponse> {
    const response = await this.createPlatformAccountDisconnectRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set how far back to backfill order history + active listings for a platform account (or every pending account of the platform), and run it now.
   */
  async createPlatformAccountHistoryImportRaw(requestParameters: CreatePlatformAccountHistoryImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePlatformAccountHistoryImportResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling createPlatformAccountHistoryImport.');
    }

    if (requestParameters.createPlatformAccountHistoryImportRequest === null || requestParameters.createPlatformAccountHistoryImportRequest === undefined) {
      throw new runtime.RequiredError('createPlatformAccountHistoryImportRequest','Required parameter requestParameters.createPlatformAccountHistoryImportRequest was null or undefined when calling createPlatformAccountHistoryImport.');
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
      path: `/v1/platform-accounts/{platform}/history-import`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreatePlatformAccountHistoryImportRequestToJSON(requestParameters.createPlatformAccountHistoryImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePlatformAccountHistoryImportResponseFromJSON(jsonValue));
  }

  /**
   * Set how far back to backfill order history + active listings for a platform account (or every pending account of the platform), and run it now.
   */
  async createPlatformAccountHistoryImport(requestParameters: CreatePlatformAccountHistoryImportOperationRequest, initOverrides?: RequestInit): Promise<CreatePlatformAccountHistoryImportResponse> {
    const response = await this.createPlatformAccountHistoryImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Run on-demand healthchecks across cookie accounts.
   */
  async createPlatformAccountRefreshStatusRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatePlatformAccountRefreshStatusResponse>> {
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
      path: `/v1/platform-accounts/refresh-status`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatePlatformAccountRefreshStatusResponseFromJSON(jsonValue));
  }

  /**
   * Run on-demand healthchecks across cookie accounts.
   */
  async createPlatformAccountRefreshStatus(initOverrides?: RequestInit): Promise<CreatePlatformAccountRefreshStatusResponse> {
    const response = await this.createPlatformAccountRefreshStatusRaw(initOverrides);
    return await response.value();
  }

  /**
   * Disconnect a platform account.
   */
  async deleteAccountRaw(requestParameters: DeleteAccountRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteAccount.');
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
      path: `/v1/accounts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect a platform account.
   */
  async deleteAccount(requestParameters: DeleteAccountRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteAccountRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect a specific OAuth connection by id.
   */
  async deleteConnectionByIdRaw(requestParameters: DeleteConnectionByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SuccessResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteConnectionById.');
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
      path: `/v1/connections/by-id/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SuccessResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect a specific OAuth connection by id.
   */
  async deleteConnectionById(requestParameters: DeleteConnectionByIdRequest, initOverrides?: RequestInit): Promise<SuccessResponse> {
    const response = await this.deleteConnectionByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect an email connection.
   */
  async deleteConnectionEmailRaw(requestParameters: DeleteConnectionEmailRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteConnectionEmailResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteConnectionEmail.');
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
      path: `/v1/connections/email/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteConnectionEmailResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect an email connection.
   */
  async deleteConnectionEmail(requestParameters: DeleteConnectionEmailRequest, initOverrides?: RequestInit): Promise<DeleteConnectionEmailResponse> {
    const response = await this.deleteConnectionEmailRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disconnect an email connection.
   */
  async deleteConnectionEmailImapRaw(requestParameters: DeleteConnectionEmailImapRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteConnectionEmailResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteConnectionEmailImap.');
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
      path: `/v1/connections/email/imap/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteConnectionEmailResponseFromJSON(jsonValue));
  }

  /**
   * Disconnect an email connection.
   */
  async deleteConnectionEmailImap(requestParameters: DeleteConnectionEmailImapRequest, initOverrides?: RequestInit): Promise<DeleteConnectionEmailResponse> {
    const response = await this.deleteConnectionEmailImapRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove your own developer app for a marketplace; the connections it authorized are switched off.
   */
  async deleteConnectionOwnAppRaw(requestParameters: DeleteConnectionOwnAppRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteConnectionOwnAppResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling deleteConnectionOwnApp.');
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
      path: `/v1/connections/own-apps/{platform}`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteConnectionOwnAppResponseFromJSON(jsonValue));
  }

  /**
   * Remove your own developer app for a marketplace; the connections it authorized are switched off.
   */
  async deleteConnectionOwnApp(requestParameters: DeleteConnectionOwnAppRequest, initOverrides?: RequestInit): Promise<DeleteConnectionOwnAppResponse> {
    const response = await this.deleteConnectionOwnAppRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one platform account\'s order-history import window (how far back its past sales and active listings import): days null = All time, 0 = None, N = the last N days; chosen=false = never chosen.
   */
  async getChannelAccountHistoryImportRaw(requestParameters: GetChannelAccountHistoryImportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetChannelAccountHistoryImportResponse>> {
    if (requestParameters.accountId === null || requestParameters.accountId === undefined) {
      throw new runtime.RequiredError('accountId','Required parameter requestParameters.accountId was null or undefined when calling getChannelAccountHistoryImport.');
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
      path: `/v1/channel-accounts/{accountId}/history-import`.replace(`{${"accountId"}}`, encodeURIComponent(String(requestParameters.accountId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetChannelAccountHistoryImportResponseFromJSON(jsonValue));
  }

  /**
   * Get one platform account\'s order-history import window (how far back its past sales and active listings import): days null = All time, 0 = None, N = the last N days; chosen=false = never chosen.
   */
  async getChannelAccountHistoryImport(requestParameters: GetChannelAccountHistoryImportRequest, initOverrides?: RequestInit): Promise<GetChannelAccountHistoryImportResponse> {
    const response = await this.getChannelAccountHistoryImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One email connection: health, last scan, the marketplaces it watches and its 7-day counts.
   */
  async getConnectionEmailRaw(requestParameters: GetConnectionEmailRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetConnectionEmailResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getConnectionEmail.');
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
      path: `/v1/connections/email/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetConnectionEmailResponseFromJSON(jsonValue));
  }

  /**
   * One email connection: health, last scan, the marketplaces it watches and its 7-day counts.
   */
  async getConnectionEmail(requestParameters: GetConnectionEmailRequest, initOverrides?: RequestInit): Promise<GetConnectionEmailResponse> {
    const response = await this.getConnectionEmailRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check if the browser extension is online.
   */
  async getConnectionExtensionOnlineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetConnectionExtensionOnlineResponse>> {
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
      path: `/v1/connections/extension-online`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetConnectionExtensionOnlineResponseFromJSON(jsonValue));
  }

  /**
   * Check if the browser extension is online.
   */
  async getConnectionExtensionOnline(initOverrides?: RequestInit): Promise<GetConnectionExtensionOnlineResponse> {
    const response = await this.getConnectionExtensionOnlineRaw(initOverrides);
    return await response.value();
  }

  /**
   * For one of your managed connections, the choices a preset\'s `platformFields` picker offers, from the marketplace (`source` is the field\'s `optionsSource`, e.g. `delivery-methods`). An unknown connection or source is a 404.
   * List the live options a marketplace policy field offers (e.g. Allegro delivery methods).
   */
  async getConnectionPolicyManagementOptionRaw(requestParameters: GetConnectionPolicyManagementOptionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetConnectionPolicyManagementOptionResponse>> {
    if (requestParameters.connectionId === null || requestParameters.connectionId === undefined) {
      throw new runtime.RequiredError('connectionId','Required parameter requestParameters.connectionId was null or undefined when calling getConnectionPolicyManagementOption.');
    }

    if (requestParameters.source === null || requestParameters.source === undefined) {
      throw new runtime.RequiredError('source','Required parameter requestParameters.source was null or undefined when calling getConnectionPolicyManagementOption.');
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
      path: `/v1/connections/policy-management/{connectionId}/options/{source}`.replace(`{${"connectionId"}}`, encodeURIComponent(String(requestParameters.connectionId))).replace(`{${"source"}}`, encodeURIComponent(String(requestParameters.source))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetConnectionPolicyManagementOptionResponseFromJSON(jsonValue));
  }

  /**
   * For one of your managed connections, the choices a preset\'s `platformFields` picker offers, from the marketplace (`source` is the field\'s `optionsSource`, e.g. `delivery-methods`). An unknown connection or source is a 404.
   * List the live options a marketplace policy field offers (e.g. Allegro delivery methods).
   */
  async getConnectionPolicyManagementOption(requestParameters: GetConnectionPolicyManagementOptionRequest, initOverrides?: RequestInit): Promise<GetConnectionPolicyManagementOptionResponse> {
    const response = await this.getConnectionPolicyManagementOptionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One of a marketplace account\'s settings panels: every field\'s saved value, else its default.
   */
  async getConnectionSettingRaw(requestParameters: GetConnectionSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetConnectionSettingResponse>> {
    if (requestParameters.accountId === null || requestParameters.accountId === undefined) {
      throw new runtime.RequiredError('accountId','Required parameter requestParameters.accountId was null or undefined when calling getConnectionSetting.');
    }

    if (requestParameters.panelId === null || requestParameters.panelId === undefined) {
      throw new runtime.RequiredError('panelId','Required parameter requestParameters.panelId was null or undefined when calling getConnectionSetting.');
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
      path: `/v1/connections/{accountId}/settings/{panelId}`.replace(`{${"accountId"}}`, encodeURIComponent(String(requestParameters.accountId))).replace(`{${"panelId"}}`, encodeURIComponent(String(requestParameters.panelId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetConnectionSettingResponseFromJSON(jsonValue));
  }

  /**
   * One of a marketplace account\'s settings panels: every field\'s saved value, else its default.
   */
  async getConnectionSetting(requestParameters: GetConnectionSettingRequest, initOverrides?: RequestInit): Promise<GetConnectionSettingResponse> {
    const response = await this.getConnectionSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your stores and which marketplace accounts each may use (its default per platform, and the store each account was connected from).
   */
  async getConnectionStoreRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetConnectionStoreResponse>> {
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
      path: `/v1/connections/stores`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetConnectionStoreResponseFromJSON(jsonValue));
  }

  /**
   * Your stores and which marketplace accounts each may use (its default per platform, and the store each account was connected from).
   */
  async getConnectionStore(initOverrides?: RequestInit): Promise<GetConnectionStoreResponse> {
    const response = await this.getConnectionStoreRaw(initOverrides);
    return await response.value();
  }

  /**
   * Most platforms return `{ url }` (Shopify, Etsy, Amazon and the other marketplaces Atlas Connections connects: the URL Atlas returns for this seller). Bonanza adds `{ oneShot: true }`. WooCommerce requires `?siteUrl=...`. Walmart (and CardNexus before its approval link) returns `{ status: \"own_credentials\", connectWith, docsUrl, message }`: connect with your own keys. An own_app marketplace (GET /api/v1/platforms) needs your app saved first (PUT /api/v1/connections/own-apps/:platform), else 400 own_app_required.
   * Return the OAuth authorize URL for an API-track platform.
   */
  async getOauthInitRaw(requestParameters: GetOauthInitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOauthInitResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getOauthInit.');
    }

    const queryParameters: any = {};

    if (requestParameters.shop !== undefined) {
      queryParameters['shop'] = requestParameters.shop;
    }

    if (requestParameters.region !== undefined) {
      queryParameters['region'] = requestParameters.region;
    }

    if (requestParameters.siteUrl !== undefined) {
      queryParameters['siteUrl'] = requestParameters.siteUrl;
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
      path: `/v1/oauth/{platform}/init`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOauthInitResponseFromJSON(jsonValue));
  }

  /**
   * Most platforms return `{ url }` (Shopify, Etsy, Amazon and the other marketplaces Atlas Connections connects: the URL Atlas returns for this seller). Bonanza adds `{ oneShot: true }`. WooCommerce requires `?siteUrl=...`. Walmart (and CardNexus before its approval link) returns `{ status: \"own_credentials\", connectWith, docsUrl, message }`: connect with your own keys. An own_app marketplace (GET /api/v1/platforms) needs your app saved first (PUT /api/v1/connections/own-apps/:platform), else 400 own_app_required.
   * Return the OAuth authorize URL for an API-track platform.
   */
  async getOauthInit(requestParameters: GetOauthInitRequest, initOverrides?: RequestInit): Promise<GetOauthInitResponse> {
    const response = await this.getOauthInitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * eBay free-tier + Etsy fees aggregate.
   */
  async getPlatformLimitRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPlatformLimitResponse>> {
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
      path: `/v1/platforms/limits`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPlatformLimitResponseFromJSON(jsonValue));
  }

  /**
   * eBay free-tier + Etsy fees aggregate.
   */
  async getPlatformLimit(initOverrides?: RequestInit): Promise<GetPlatformLimitResponse> {
    const response = await this.getPlatformLimitRaw(initOverrides);
    return await response.value();
  }

  /**
   * List your connected platform accounts.
   */
  async listAccountsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListAccountsResponse>> {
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
      path: `/v1/accounts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListAccountsResponseFromJSON(jsonValue));
  }

  /**
   * List your connected platform accounts.
   */
  async listAccounts(initOverrides?: RequestInit): Promise<ListAccountsResponse> {
    const response = await this.listAccountsRaw(initOverrides);
    return await response.value();
  }

  /**
   * List email connections (mailboxes Crossly reads marketplace email from).
   */
  async listConnectionEmailRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListConnectionEmailResponse>> {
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
      path: `/v1/connections/email`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListConnectionEmailResponseFromJSON(jsonValue));
  }

  /**
   * List email connections (mailboxes Crossly reads marketplace email from).
   */
  async listConnectionEmail(initOverrides?: RequestInit): Promise<ListConnectionEmailResponse> {
    const response = await this.listConnectionEmailRaw(initOverrides);
    return await response.value();
  }

  /**
   * An email connection\'s inbox: the marketplace emails Crossly picked up from it and what it did with each, newest first. Filter by platform, type, matched/unmatched and date; page with next_cursor.
   */
  async listConnectionEmailEmailsRaw(requestParameters: ListConnectionEmailEmailsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListConnectionEmailEmailsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listConnectionEmailEmails.');
    }

    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.type !== undefined) {
      queryParameters['type'] = requestParameters.type;
    }

    if (requestParameters.match !== undefined) {
      queryParameters['match'] = requestParameters.match;
    }

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = (requestParameters.from as any).toISOString().substr(0,10);
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = (requestParameters.to as any).toISOString().substr(0,10);
    }

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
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
      path: `/v1/connections/email/{id}/emails`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListConnectionEmailEmailsResponseFromJSON(jsonValue));
  }

  /**
   * An email connection\'s inbox: the marketplace emails Crossly picked up from it and what it did with each, newest first. Filter by platform, type, matched/unmatched and date; page with next_cursor.
   */
  async listConnectionEmailEmails(requestParameters: ListConnectionEmailEmailsRequest, initOverrides?: RequestInit): Promise<ListConnectionEmailEmailsResponse> {
    const response = await this.listConnectionEmailEmailsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each marketplace account with its expiry forecast and what depends on it (automations, detection rules, listings at risk).
   */
  async listConnectionHealthRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListConnectionHealthResponse>> {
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
      path: `/v1/connections/health`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListConnectionHealthResponseFromJSON(jsonValue));
  }

  /**
   * Each marketplace account with its expiry forecast and what depends on it (automations, detection rules, listings at risk).
   */
  async listConnectionHealth(initOverrides?: RequestInit): Promise<ListConnectionHealthResponse> {
    const response = await this.listConnectionHealthRaw(initOverrides);
    return await response.value();
  }

  /**
   * List the marketplaces you can connect with your own developer app, and what you\'ve saved.
   */
  async listConnectionOwnAppsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListConnectionOwnAppsResponse>> {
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
      path: `/v1/connections/own-apps`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListConnectionOwnAppsResponseFromJSON(jsonValue));
  }

  /**
   * List the marketplaces you can connect with your own developer app, and what you\'ve saved.
   */
  async listConnectionOwnApps(initOverrides?: RequestInit): Promise<ListConnectionOwnAppsResponse> {
    const response = await this.listConnectionOwnAppsRaw(initOverrides);
    return await response.value();
  }

  /**
   * One row per connected eBay or Etsy account: `eligible` (eBay only on EBAY_US), `managed` (Crossly keeps its policies / shipping profiles in step with your default presets) and sync `notes`.
   * List eBay and Etsy accounts with whether Crossly manages their policies.
   */
  async listConnectionPolicyManagementRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListConnectionPolicyManagementResponse>> {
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
      path: `/v1/connections/policy-management`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListConnectionPolicyManagementResponseFromJSON(jsonValue));
  }

  /**
   * One row per connected eBay or Etsy account: `eligible` (eBay only on EBAY_US), `managed` (Crossly keeps its policies / shipping profiles in step with your default presets) and sync `notes`.
   * List eBay and Etsy accounts with whether Crossly manages their policies.
   */
  async listConnectionPolicyManagement(initOverrides?: RequestInit): Promise<ListConnectionPolicyManagementResponse> {
    const response = await this.listConnectionPolicyManagementRaw(initOverrides);
    return await response.value();
  }

  /**
   * List OAuth-connected API platforms, each flagged with whether this store (X-Storefront-Id) uses it.
   */
  async listConnectionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListConnectionsResponse>> {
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
      path: `/v1/connections`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListConnectionsResponseFromJSON(jsonValue));
  }

  /**
   * List OAuth-connected API platforms, each flagged with whether this store (X-Storefront-Id) uses it.
   */
  async listConnections(initOverrides?: RequestInit): Promise<ListConnectionsResponse> {
    const response = await this.listConnectionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * List marketplaces with their availability (connect, own_app, coming_soon) and capability chips.
   */
  async listPlatformsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListPlatformsResponse>> {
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
      path: `/v1/platforms`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListPlatformsResponseFromJSON(jsonValue));
  }

  /**
   * List marketplaces with their availability (connect, own_app, coming_soon) and capability chips.
   */
  async listPlatforms(initOverrides?: RequestInit): Promise<ListPlatformsResponse> {
    const response = await this.listPlatformsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Set one platform account\'s order-history import window (how far back its past sales and active listings import). Runs the one-time backfill now when the account has not had it yet.
   */
  async updateChannelAccountHistoryImportRaw(requestParameters: UpdateChannelAccountHistoryImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateChannelAccountHistoryImportResponse>> {
    if (requestParameters.accountId === null || requestParameters.accountId === undefined) {
      throw new runtime.RequiredError('accountId','Required parameter requestParameters.accountId was null or undefined when calling updateChannelAccountHistoryImport.');
    }

    if (requestParameters.updateChannelAccountHistoryImportRequest === null || requestParameters.updateChannelAccountHistoryImportRequest === undefined) {
      throw new runtime.RequiredError('updateChannelAccountHistoryImportRequest','Required parameter requestParameters.updateChannelAccountHistoryImportRequest was null or undefined when calling updateChannelAccountHistoryImport.');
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
      path: `/v1/channel-accounts/{accountId}/history-import`.replace(`{${"accountId"}}`, encodeURIComponent(String(requestParameters.accountId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateChannelAccountHistoryImportRequestToJSON(requestParameters.updateChannelAccountHistoryImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateChannelAccountHistoryImportResponseFromJSON(jsonValue));
  }

  /**
   * Set one platform account\'s order-history import window (how far back its past sales and active listings import). Runs the one-time backfill now when the account has not had it yet.
   */
  async updateChannelAccountHistoryImport(requestParameters: UpdateChannelAccountHistoryImportOperationRequest, initOverrides?: RequestInit): Promise<UpdateChannelAccountHistoryImportResponse> {
    const response = await this.updateChannelAccountHistoryImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).
   */
  async updateConnectionEmailRaw(requestParameters: UpdateConnectionEmailRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateConnectionEmailResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateConnectionEmail.');
    }

    if (requestParameters.updateConnectionEmailImapRequest === null || requestParameters.updateConnectionEmailImapRequest === undefined) {
      throw new runtime.RequiredError('updateConnectionEmailImapRequest','Required parameter requestParameters.updateConnectionEmailImapRequest was null or undefined when calling updateConnectionEmail.');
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
      path: `/v1/connections/email/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateConnectionEmailImapRequestToJSON(requestParameters.updateConnectionEmailImapRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateConnectionEmailResponseFromJSON(jsonValue));
  }

  /**
   * Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).
   */
  async updateConnectionEmail(requestParameters: UpdateConnectionEmailRequest, initOverrides?: RequestInit): Promise<UpdateConnectionEmailResponse> {
    const response = await this.updateConnectionEmailRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).
   */
  async updateConnectionEmailImapRaw(requestParameters: UpdateConnectionEmailImapOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateConnectionEmailResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateConnectionEmailImap.');
    }

    if (requestParameters.updateConnectionEmailImapRequest === null || requestParameters.updateConnectionEmailImapRequest === undefined) {
      throw new runtime.RequiredError('updateConnectionEmailImapRequest','Required parameter requestParameters.updateConnectionEmailImapRequest was null or undefined when calling updateConnectionEmailImap.');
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
      path: `/v1/connections/email/imap/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateConnectionEmailImapRequestToJSON(requestParameters.updateConnectionEmailImapRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateConnectionEmailResponseFromJSON(jsonValue));
  }

  /**
   * Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).
   */
  async updateConnectionEmailImap(requestParameters: UpdateConnectionEmailImapOperationRequest, initOverrides?: RequestInit): Promise<UpdateConnectionEmailResponse> {
    const response = await this.updateConnectionEmailImapRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save your own developer app for a marketplace (client id, secret and any required parameters).
   */
  async updateConnectionOwnAppRaw(requestParameters: UpdateConnectionOwnAppOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateConnectionOwnAppResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling updateConnectionOwnApp.');
    }

    if (requestParameters.updateConnectionOwnAppRequest === null || requestParameters.updateConnectionOwnAppRequest === undefined) {
      throw new runtime.RequiredError('updateConnectionOwnAppRequest','Required parameter requestParameters.updateConnectionOwnAppRequest was null or undefined when calling updateConnectionOwnApp.');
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
      path: `/v1/connections/own-apps/{platform}`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateConnectionOwnAppRequestToJSON(requestParameters.updateConnectionOwnAppRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateConnectionOwnAppResponseFromJSON(jsonValue));
  }

  /**
   * Save your own developer app for a marketplace (client id, secret and any required parameters).
   */
  async updateConnectionOwnApp(requestParameters: UpdateConnectionOwnAppOperationRequest, initOverrides?: RequestInit): Promise<UpdateConnectionOwnAppResponse> {
    const response = await this.updateConnectionOwnAppRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ managed: boolean }`. On: Crossly may overwrite that account\'s own policies with your default presets and queues a sync now (409 for an ineligible account, e.g. non-US eBay). Off: Crossly stops touching them. A connection that is not yours (or not eBay/Etsy) is a 404.
   * Turn Crossly policy management on or off for one eBay or Etsy account.
   */
  async updateConnectionPolicyManagementRaw(requestParameters: UpdateConnectionPolicyManagementOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListConnectionPolicyManagementItem>> {
    if (requestParameters.connectionId === null || requestParameters.connectionId === undefined) {
      throw new runtime.RequiredError('connectionId','Required parameter requestParameters.connectionId was null or undefined when calling updateConnectionPolicyManagement.');
    }

    if (requestParameters.updateConnectionPolicyManagementRequest === null || requestParameters.updateConnectionPolicyManagementRequest === undefined) {
      throw new runtime.RequiredError('updateConnectionPolicyManagementRequest','Required parameter requestParameters.updateConnectionPolicyManagementRequest was null or undefined when calling updateConnectionPolicyManagement.');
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
      path: `/v1/connections/policy-management/{connectionId}`.replace(`{${"connectionId"}}`, encodeURIComponent(String(requestParameters.connectionId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateConnectionPolicyManagementRequestToJSON(requestParameters.updateConnectionPolicyManagementRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListConnectionPolicyManagementItemFromJSON(jsonValue));
  }

  /**
   * Body `{ managed: boolean }`. On: Crossly may overwrite that account\'s own policies with your default presets and queues a sync now (409 for an ineligible account, e.g. non-US eBay). Off: Crossly stops touching them. A connection that is not yours (or not eBay/Etsy) is a 404.
   * Turn Crossly policy management on or off for one eBay or Etsy account.
   */
  async updateConnectionPolicyManagement(requestParameters: UpdateConnectionPolicyManagementOperationRequest, initOverrides?: RequestInit): Promise<ListConnectionPolicyManagementItem> {
    const response = await this.updateConnectionPolicyManagementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change some fields of a marketplace account\'s settings panel (null puts a field back to its default).
   */
  async updateConnectionSettingRaw(requestParameters: UpdateConnectionSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetConnectionSettingResponse>> {
    if (requestParameters.accountId === null || requestParameters.accountId === undefined) {
      throw new runtime.RequiredError('accountId','Required parameter requestParameters.accountId was null or undefined when calling updateConnectionSetting.');
    }

    if (requestParameters.panelId === null || requestParameters.panelId === undefined) {
      throw new runtime.RequiredError('panelId','Required parameter requestParameters.panelId was null or undefined when calling updateConnectionSetting.');
    }

    if (requestParameters.requestBody === null || requestParameters.requestBody === undefined) {
      throw new runtime.RequiredError('requestBody','Required parameter requestParameters.requestBody was null or undefined when calling updateConnectionSetting.');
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
      path: `/v1/connections/{accountId}/settings/{panelId}`.replace(`{${"accountId"}}`, encodeURIComponent(String(requestParameters.accountId))).replace(`{${"panelId"}}`, encodeURIComponent(String(requestParameters.panelId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: requestParameters.requestBody,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetConnectionSettingResponseFromJSON(jsonValue));
  }

  /**
   * Change some fields of a marketplace account\'s settings panel (null puts a field back to its default).
   */
  async updateConnectionSetting(requestParameters: UpdateConnectionSettingRequest, initOverrides?: RequestInit): Promise<GetConnectionSettingResponse> {
    const response = await this.updateConnectionSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update per-platform connection preferences.
   */
  async updatePlatformPreferenceRaw(requestParameters: UpdatePlatformPreferenceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdatePlatformPreferenceResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling updatePlatformPreference.');
    }

    if (requestParameters.updatePlatformPreferenceRequest === null || requestParameters.updatePlatformPreferenceRequest === undefined) {
      throw new runtime.RequiredError('updatePlatformPreferenceRequest','Required parameter requestParameters.updatePlatformPreferenceRequest was null or undefined when calling updatePlatformPreference.');
    }

    const queryParameters: any = {};

    if (requestParameters.connectionId !== undefined) {
      queryParameters['connection_id'] = requestParameters.connectionId;
    }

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
      path: `/v1/platforms/{platform}/preferences`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdatePlatformPreferenceRequestToJSON(requestParameters.updatePlatformPreferenceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdatePlatformPreferenceResponseFromJSON(jsonValue));
  }

  /**
   * Update per-platform connection preferences.
   */
  async updatePlatformPreference(requestParameters: UpdatePlatformPreferenceOperationRequest, initOverrides?: RequestInit): Promise<UpdatePlatformPreferenceResponse> {
    const response = await this.updatePlatformPreferenceRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum CreateConnectionSettingActionPanelIdEnum {
  OfferDefaults = 'offer_defaults',
  MercariSmartPricing = 'mercari_smart_pricing',
  EbayOffersAndPolicies = 'ebay_offers_and_policies',
  PoshmarkListingDefaults = 'poshmark_listing_defaults',
  BumpDefaults = 'bump_defaults',
  WhatnotDefaults = 'whatnot_defaults'
}
export enum CreateConnectionSettingActionActionIdEnum {
  SyncBusinessPolicies = 'sync_business_policies'
}
export enum GetConnectionSettingPanelIdEnum {
  OfferDefaults = 'offer_defaults',
  MercariSmartPricing = 'mercari_smart_pricing',
  EbayOffersAndPolicies = 'ebay_offers_and_policies',
  PoshmarkListingDefaults = 'poshmark_listing_defaults',
  BumpDefaults = 'bump_defaults',
  WhatnotDefaults = 'whatnot_defaults'
}
export enum ListConnectionEmailEmailsTypeEnum {
  Sale = 'sale',
  Offer = 'offer',
  Shipped = 'shipped',
  Delist = 'delist',
  Label = 'label',
  Message = 'message',
  Cancel = 'cancel',
  Payout = 'payout',
  Notice = 'notice'
}
export enum ListConnectionEmailEmailsMatchEnum {
  Matched = 'matched',
  Unmatched = 'unmatched'
}
export enum UpdateConnectionSettingPanelIdEnum {
  OfferDefaults = 'offer_defaults',
  MercariSmartPricing = 'mercari_smart_pricing',
  EbayOffersAndPolicies = 'ebay_offers_and_policies',
  PoshmarkListingDefaults = 'poshmark_listing_defaults',
  BumpDefaults = 'bump_defaults',
  WhatnotDefaults = 'whatnot_defaults'
}
