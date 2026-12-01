import * as runtime from '../runtime.ts';
import {
  GetChannelAccountDefaultResponse,
  GetChannelAccountDefaultResponseFromJSON,
  GetChannelAccountDefaultResponseToJSON,
  ListChannelAccountsItem,
  ListChannelAccountsItemFromJSON,
  ListChannelAccountsItemToJSON,
  ListChannelAccountsResponse,
  ListChannelAccountsResponseFromJSON,
  ListChannelAccountsResponseToJSON,
  UpdateChannelAccountDefaultRequest,
  UpdateChannelAccountDefaultRequestFromJSON,
  UpdateChannelAccountDefaultRequestToJSON,
  UpdateChannelInventoryRequest,
  UpdateChannelInventoryRequestFromJSON,
  UpdateChannelInventoryRequestToJSON,
} from '../models/index.ts';

export interface DeleteChannelAccountSettingRequest {
  accountId: string;
}

export interface DeleteChannelInventoryRequest {
  platform: string;
  slot: number;
}

export interface GetChannelAccountSettingRequest {
  accountId: string;
}

export interface GetChannelInventoryRequest {
  platform: string;
  slot: number;
}

export interface UpdateChannelAccountDefaultOperationRequest {
  updateChannelAccountDefaultRequest: UpdateChannelAccountDefaultRequest;
}

export interface UpdateChannelAccountSettingRequest {
  accountId: string;
  updateChannelInventoryRequest: UpdateChannelInventoryRequest;
}

export interface UpdateChannelInventoryOperationRequest {
  platform: string;
  slot: number;
  updateChannelInventoryRequest: UpdateChannelInventoryRequest;
}

export class ChannelInventoryApi extends runtime.BaseAPI {

  /**
   * Reset a platform account\'s settings in the store to the defaults (no cap, no buffer, sync on, end on sell-out, republish automatically).
   */
  async deleteChannelAccountSettingRaw(requestParameters: DeleteChannelAccountSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListChannelAccountsItem>> {
    if (requestParameters.accountId === null || requestParameters.accountId === undefined) {
      throw new runtime.RequiredError('accountId','Required parameter requestParameters.accountId was null or undefined when calling deleteChannelAccountSetting.');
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
      path: `/v1/channel-accounts/{accountId}/settings`.replace(`{${"accountId"}}`, encodeURIComponent(String(requestParameters.accountId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListChannelAccountsItemFromJSON(jsonValue));
  }

  /**
   * Reset a platform account\'s settings in the store to the defaults (no cap, no buffer, sync on, end on sell-out, republish automatically).
   */
  async deleteChannelAccountSetting(requestParameters: DeleteChannelAccountSettingRequest, initOverrides?: RequestInit): Promise<ListChannelAccountsItem> {
    const response = await this.deleteChannelAccountSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated alias of DELETE /api/v1/channel-accounts/:accountId/settings (removed next release).
   */
  async deleteChannelInventoryRaw(requestParameters: DeleteChannelInventoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListChannelAccountsItem>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling deleteChannelInventory.');
    }

    if (requestParameters.slot === null || requestParameters.slot === undefined) {
      throw new runtime.RequiredError('slot','Required parameter requestParameters.slot was null or undefined when calling deleteChannelInventory.');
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
      path: `/v1/channel-inventory/{platform}/{slot}`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"slot"}}`, encodeURIComponent(String(requestParameters.slot))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListChannelAccountsItemFromJSON(jsonValue));
  }

  /**
   * Deprecated alias of DELETE /api/v1/channel-accounts/:accountId/settings (removed next release).
   */
  async deleteChannelInventory(requestParameters: DeleteChannelInventoryRequest, initOverrides?: RequestInit): Promise<ListChannelAccountsItem> {
    const response = await this.deleteChannelInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get the store\'s channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.
   */
  async getChannelAccountDefaultRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetChannelAccountDefaultResponse>> {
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
      path: `/v1/channel-accounts/defaults`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetChannelAccountDefaultResponseFromJSON(jsonValue));
  }

  /**
   * Get the store\'s channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.
   */
  async getChannelAccountDefault(initOverrides?: RequestInit): Promise<GetChannelAccountDefaultResponse> {
    const response = await this.getChannelAccountDefaultRaw(initOverrides);
    return await response.value();
  }

  /**
   * Get one platform account\'s inventory and restock settings in the store.
   */
  async getChannelAccountSettingRaw(requestParameters: GetChannelAccountSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListChannelAccountsItem>> {
    if (requestParameters.accountId === null || requestParameters.accountId === undefined) {
      throw new runtime.RequiredError('accountId','Required parameter requestParameters.accountId was null or undefined when calling getChannelAccountSetting.');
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
      path: `/v1/channel-accounts/{accountId}/settings`.replace(`{${"accountId"}}`, encodeURIComponent(String(requestParameters.accountId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListChannelAccountsItemFromJSON(jsonValue));
  }

  /**
   * Get one platform account\'s inventory and restock settings in the store.
   */
  async getChannelAccountSetting(requestParameters: GetChannelAccountSettingRequest, initOverrides?: RequestInit): Promise<ListChannelAccountsItem> {
    const response = await this.getChannelAccountSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated alias of GET /api/v1/channel-accounts/:accountId/settings (removed next release).
   */
  async getChannelInventoryRaw(requestParameters: GetChannelInventoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListChannelAccountsItem>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getChannelInventory.');
    }

    if (requestParameters.slot === null || requestParameters.slot === undefined) {
      throw new runtime.RequiredError('slot','Required parameter requestParameters.slot was null or undefined when calling getChannelInventory.');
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
      path: `/v1/channel-inventory/{platform}/{slot}`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"slot"}}`, encodeURIComponent(String(requestParameters.slot))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListChannelAccountsItemFromJSON(jsonValue));
  }

  /**
   * Deprecated alias of GET /api/v1/channel-accounts/:accountId/settings (removed next release).
   */
  async getChannelInventory(requestParameters: GetChannelInventoryRequest, initOverrides?: RequestInit): Promise<ListChannelAccountsItem> {
    const response = await this.getChannelInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List every platform account of the store with its inventory and restock settings.
   */
  async listChannelAccountsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListChannelAccountsResponse>> {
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
      path: `/v1/channel-accounts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListChannelAccountsResponseFromJSON(jsonValue));
  }

  /**
   * List every platform account of the store with its inventory and restock settings.
   */
  async listChannelAccounts(initOverrides?: RequestInit): Promise<ListChannelAccountsResponse> {
    const response = await this.listChannelAccountsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Deprecated alias of GET /api/v1/channel-accounts (removed next release).
   */
  async listChannelInventoryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListChannelAccountsResponse>> {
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
      path: `/v1/channel-inventory`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListChannelAccountsResponseFromJSON(jsonValue));
  }

  /**
   * Deprecated alias of GET /api/v1/channel-accounts (removed next release).
   */
  async listChannelInventory(initOverrides?: RequestInit): Promise<ListChannelAccountsResponse> {
    const response = await this.listChannelInventoryRaw(initOverrides);
    return await response.value();
  }

  /**
   * Set the store\'s channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.
   */
  async updateChannelAccountDefaultRaw(requestParameters: UpdateChannelAccountDefaultOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetChannelAccountDefaultResponse>> {
    if (requestParameters.updateChannelAccountDefaultRequest === null || requestParameters.updateChannelAccountDefaultRequest === undefined) {
      throw new runtime.RequiredError('updateChannelAccountDefaultRequest','Required parameter requestParameters.updateChannelAccountDefaultRequest was null or undefined when calling updateChannelAccountDefault.');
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
      path: `/v1/channel-accounts/defaults`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateChannelAccountDefaultRequestToJSON(requestParameters.updateChannelAccountDefaultRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetChannelAccountDefaultResponseFromJSON(jsonValue));
  }

  /**
   * Set the store\'s channel defaults: stockPush (always | ask | never), what a manual stock edit does on every platform account without its own choice.
   */
  async updateChannelAccountDefault(requestParameters: UpdateChannelAccountDefaultOperationRequest, initOverrides?: RequestInit): Promise<GetChannelAccountDefaultResponse> {
    const response = await this.updateChannelAccountDefaultRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a platform account\'s quantity cap, buffer, sync toggle, out-of-stock action, exclusions, restock auto-republish and stockPush (always | ask | never; null = the store default) in the store (merge write).
   */
  async updateChannelAccountSettingRaw(requestParameters: UpdateChannelAccountSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListChannelAccountsItem>> {
    if (requestParameters.accountId === null || requestParameters.accountId === undefined) {
      throw new runtime.RequiredError('accountId','Required parameter requestParameters.accountId was null or undefined when calling updateChannelAccountSetting.');
    }

    if (requestParameters.updateChannelInventoryRequest === null || requestParameters.updateChannelInventoryRequest === undefined) {
      throw new runtime.RequiredError('updateChannelInventoryRequest','Required parameter requestParameters.updateChannelInventoryRequest was null or undefined when calling updateChannelAccountSetting.');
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
      path: `/v1/channel-accounts/{accountId}/settings`.replace(`{${"accountId"}}`, encodeURIComponent(String(requestParameters.accountId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateChannelInventoryRequestToJSON(requestParameters.updateChannelInventoryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListChannelAccountsItemFromJSON(jsonValue));
  }

  /**
   * Set a platform account\'s quantity cap, buffer, sync toggle, out-of-stock action, exclusions, restock auto-republish and stockPush (always | ask | never; null = the store default) in the store (merge write).
   */
  async updateChannelAccountSetting(requestParameters: UpdateChannelAccountSettingRequest, initOverrides?: RequestInit): Promise<ListChannelAccountsItem> {
    const response = await this.updateChannelAccountSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Deprecated alias of PUT /api/v1/channel-accounts/:accountId/settings (removed next release).
   */
  async updateChannelInventoryRaw(requestParameters: UpdateChannelInventoryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListChannelAccountsItem>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling updateChannelInventory.');
    }

    if (requestParameters.slot === null || requestParameters.slot === undefined) {
      throw new runtime.RequiredError('slot','Required parameter requestParameters.slot was null or undefined when calling updateChannelInventory.');
    }

    if (requestParameters.updateChannelInventoryRequest === null || requestParameters.updateChannelInventoryRequest === undefined) {
      throw new runtime.RequiredError('updateChannelInventoryRequest','Required parameter requestParameters.updateChannelInventoryRequest was null or undefined when calling updateChannelInventory.');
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
      path: `/v1/channel-inventory/{platform}/{slot}`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"slot"}}`, encodeURIComponent(String(requestParameters.slot))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateChannelInventoryRequestToJSON(requestParameters.updateChannelInventoryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListChannelAccountsItemFromJSON(jsonValue));
  }

  /**
   * Deprecated alias of PUT /api/v1/channel-accounts/:accountId/settings (removed next release).
   */
  async updateChannelInventory(requestParameters: UpdateChannelInventoryOperationRequest, initOverrides?: RequestInit): Promise<ListChannelAccountsItem> {
    const response = await this.updateChannelInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
