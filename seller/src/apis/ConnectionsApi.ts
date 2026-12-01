import * as runtime from '../runtime.ts';
import {
  DeleteDeviceResponse,
  DeleteDeviceResponseFromJSON,
  DeleteDeviceResponseToJSON,
  GetConnectionHealthResponse,
  GetConnectionHealthResponseFromJSON,
  GetConnectionHealthResponseToJSON,
  GetDeviceOverviewResponse,
  GetDeviceOverviewResponseFromJSON,
  GetDeviceOverviewResponseToJSON,
  GetDeviceSettingResponse,
  GetDeviceSettingResponseFromJSON,
  GetDeviceSettingResponseToJSON,
  ListDeviceActivityResponse,
  ListDeviceActivityResponseFromJSON,
  ListDeviceActivityResponseToJSON,
  ListDevicesResponse,
  ListDevicesResponseFromJSON,
  ListDevicesResponseToJSON,
  UpdateDeviceRequest,
  UpdateDeviceRequestFromJSON,
  UpdateDeviceRequestToJSON,
  UpdateDeviceResponse,
  UpdateDeviceResponseFromJSON,
  UpdateDeviceResponseToJSON,
  UpdateDeviceSettingRequest,
  UpdateDeviceSettingRequestFromJSON,
  UpdateDeviceSettingRequestToJSON,
  UpdateDeviceSettingResponse,
  UpdateDeviceSettingResponseFromJSON,
  UpdateDeviceSettingResponseToJSON,
} from '../models/index.ts';

export interface DeleteDeviceRequest {
  id: string;
}

export interface GetConnectionHealthRequest {
  includeUnconnected?: boolean;
}

export interface GetDeviceSettingRequest {
  id: string;
}

export interface ListDeviceActivityRequest {
  id: string;
  kind?: ListDeviceActivityKindEnum;
  limit?: number;
}

export interface UpdateDeviceOperationRequest {
  id: string;
  updateDeviceRequest: UpdateDeviceRequest;
}

export interface UpdateDeviceSettingOperationRequest {
  id: string;
  updateDeviceSettingRequest: UpdateDeviceSettingRequest;
}

export class ConnectionsApi extends runtime.BaseAPI {

  /**
   * Unpair a machine. Its access ends at once and any waiting print job is cancelled.
   */
  async deleteDeviceRaw(requestParameters: DeleteDeviceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteDeviceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteDevice.');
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
      path: `/v1/devices/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteDeviceResponseFromJSON(jsonValue));
  }

  /**
   * Unpair a machine. Its access ends at once and any waiting print job is cancelled.
   */
  async deleteDevice(requestParameters: DeleteDeviceRequest, initOverrides?: RequestInit): Promise<DeleteDeviceResponse> {
    const response = await this.deleteDeviceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One entry per ACCOUNT, not per platform — a healthy slot 1 must not speak for a dead slot 2. States that were never measured are reported as \"unknown\" rather than as failures.
   * Health of each connected marketplace account, with a plain-English diagnosis.
   */
  async getConnectionHealthRaw(requestParameters: GetConnectionHealthRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetConnectionHealthResponse>> {
    const queryParameters: any = {};

    if (requestParameters.includeUnconnected !== undefined) {
      queryParameters['includeUnconnected'] = requestParameters.includeUnconnected;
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
      path: `/v1/connection-health`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetConnectionHealthResponseFromJSON(jsonValue));
  }

  /**
   * One entry per ACCOUNT, not per platform — a healthy slot 1 must not speak for a dead slot 2. States that were never measured are reported as \"unknown\" rather than as failures.
   * Health of each connected marketplace account, with a plain-English diagnosis.
   */
  async getConnectionHealth(requestParameters: GetConnectionHealthRequest = {}, initOverrides?: RequestInit): Promise<GetConnectionHealthResponse> {
    const response = await this.getConnectionHealthRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * extension: the newest release, whether a browser is talking to Crossly now, each browser profile with its last heartbeat and build, and the cookie accounts the extension keeps signed in. desktop: the paired computers. phones: the seller-app sign-ins (null when they could not be read) and the phones with alerts on. print: the paired computers that can print.
   * Everything Crossly runs on: the browser extension, paired computers, the seller app and print agents.
   */
  async getDeviceOverviewRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeviceOverviewResponse>> {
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
      path: `/v1/devices/overview`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeviceOverviewResponseFromJSON(jsonValue));
  }

  /**
   * extension: the newest release, whether a browser is talking to Crossly now, each browser profile with its last heartbeat and build, and the cookie accounts the extension keeps signed in. desktop: the paired computers. phones: the seller-app sign-ins (null when they could not be read) and the phones with alerts on. print: the paired computers that can print.
   * Everything Crossly runs on: the browser extension, paired computers, the seller app and print agents.
   */
  async getDeviceOverview(initOverrides?: RequestInit): Promise<GetDeviceOverviewResponse> {
    const response = await this.getDeviceOverviewRaw(initOverrides);
    return await response.value();
  }

  /**
   * Also returns what each control may choose from: the connected accounts the computer can keep signed in, its printers, the label sizes it can print, and Crossly’s defaults. A null setting follows the default.
   * A paired computer\'s own controls: keep-warm accounts, backups, printing defaults.
   */
  async getDeviceSettingRaw(requestParameters: GetDeviceSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeviceSettingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getDeviceSetting.');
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
      path: `/v1/devices/{id}/settings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeviceSettingResponseFromJSON(jsonValue));
  }

  /**
   * Also returns what each control may choose from: the connected accounts the computer can keep signed in, its printers, the label sizes it can print, and Crossly’s defaults. A null setting follows the default.
   * A paired computer\'s own controls: keep-warm accounts, backups, printing defaults.
   */
  async getDeviceSetting(requestParameters: GetDeviceSettingRequest, initOverrides?: RequestInit): Promise<GetDeviceSettingResponse> {
    const response = await this.getDeviceSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What a paired computer did: keep-warm visits, backups and print jobs, newest first.
   */
  async listDeviceActivityRaw(requestParameters: ListDeviceActivityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDeviceActivityResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listDeviceActivity.');
    }

    const queryParameters: any = {};

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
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
      path: `/v1/devices/{id}/activity`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDeviceActivityResponseFromJSON(jsonValue));
  }

  /**
   * What a paired computer did: keep-warm visits, backups and print jobs, newest first.
   */
  async listDeviceActivity(requestParameters: ListDeviceActivityRequest, initOverrides?: RequestInit): Promise<ListDeviceActivityResponse> {
    const response = await this.listDeviceActivityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Capabilities are what the machine DECLARED it can do at pairing — print, scan_watch, browser, cookie_jar, proxy_bind, scale. A machine only declares \"scale\" when one actually answered, never on the assumption that one might.
   * Machines paired to this account, and what each can do.
   */
  async listDevicesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDevicesResponse>> {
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
      path: `/v1/devices`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDevicesResponseFromJSON(jsonValue));
  }

  /**
   * Capabilities are what the machine DECLARED it can do at pairing — print, scan_watch, browser, cookie_jar, proxy_bind, scale. A machine only declares \"scale\" when one actually answered, never on the assumption that one might.
   * Machines paired to this account, and what each can do.
   */
  async listDevices(initOverrides?: RequestInit): Promise<ListDevicesResponse> {
    const response = await this.listDevicesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Rename a paired machine.
   */
  async updateDeviceRaw(requestParameters: UpdateDeviceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateDeviceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateDevice.');
    }

    if (requestParameters.updateDeviceRequest === null || requestParameters.updateDeviceRequest === undefined) {
      throw new runtime.RequiredError('updateDeviceRequest','Required parameter requestParameters.updateDeviceRequest was null or undefined when calling updateDevice.');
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
      path: `/v1/devices/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateDeviceRequestToJSON(requestParameters.updateDeviceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateDeviceResponseFromJSON(jsonValue));
  }

  /**
   * Rename a paired machine.
   */
  async updateDevice(requestParameters: UpdateDeviceOperationRequest, initOverrides?: RequestInit): Promise<UpdateDeviceResponse> {
    const response = await this.updateDeviceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * keepWarmAccountIds: null = every eligible connected account, [] = none. The computer picks the change up on its next policy refresh (within the hour); print defaults apply to the next job queued.
   * Change a paired computer\'s controls. Any subset; null resets a field to Crossly\'s default.
   */
  async updateDeviceSettingRaw(requestParameters: UpdateDeviceSettingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateDeviceSettingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateDeviceSetting.');
    }

    if (requestParameters.updateDeviceSettingRequest === null || requestParameters.updateDeviceSettingRequest === undefined) {
      throw new runtime.RequiredError('updateDeviceSettingRequest','Required parameter requestParameters.updateDeviceSettingRequest was null or undefined when calling updateDeviceSetting.');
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
      path: `/v1/devices/{id}/settings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateDeviceSettingRequestToJSON(requestParameters.updateDeviceSettingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateDeviceSettingResponseFromJSON(jsonValue));
  }

  /**
   * keepWarmAccountIds: null = every eligible connected account, [] = none. The computer picks the change up on its next policy refresh (within the hour); print defaults apply to the next job queued.
   * Change a paired computer\'s controls. Any subset; null resets a field to Crossly\'s default.
   */
  async updateDeviceSetting(requestParameters: UpdateDeviceSettingOperationRequest, initOverrides?: RequestInit): Promise<UpdateDeviceSettingResponse> {
    const response = await this.updateDeviceSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListDeviceActivityKindEnum {
  KeepWarm = 'keep_warm',
  Backup = 'backup',
  Print = 'print'
}
