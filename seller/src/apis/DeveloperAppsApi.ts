import * as runtime from '../runtime.ts';
import {
  CreateDeveloperAppClientVersionResponse,
  CreateDeveloperAppClientVersionResponseFromJSON,
  CreateDeveloperAppClientVersionResponseToJSON,
  CreateDeveloperAppConformanceRunAbortResponse,
  CreateDeveloperAppConformanceRunAbortResponseFromJSON,
  CreateDeveloperAppConformanceRunAbortResponseToJSON,
  CreateDeveloperAppRequest,
  CreateDeveloperAppRequestFromJSON,
  CreateDeveloperAppRequestToJSON,
  CreateDeveloperAppResponse,
  CreateDeveloperAppResponseFromJSON,
  CreateDeveloperAppResponseToJSON,
  DeveloperAppCertificationResponse,
  DeveloperAppCertificationResponseFromJSON,
  DeveloperAppCertificationResponseToJSON,
  DeveloperAppVerificationResponse,
  DeveloperAppVerificationResponseFromJSON,
  DeveloperAppVerificationResponseToJSON,
  GetDeveloperAppCertificationResponse,
  GetDeveloperAppCertificationResponseFromJSON,
  GetDeveloperAppCertificationResponseToJSON,
  GetDeveloperAppClientVersionResponse,
  GetDeveloperAppClientVersionResponseFromJSON,
  GetDeveloperAppClientVersionResponseToJSON,
  GetDeveloperAppConformanceRunResponse,
  GetDeveloperAppConformanceRunResponseFromJSON,
  GetDeveloperAppConformanceRunResponseToJSON,
  GetDeveloperAppHealthResponse,
  GetDeveloperAppHealthResponseFromJSON,
  GetDeveloperAppHealthResponseToJSON,
  GetDeveloperAppProfileResponse,
  GetDeveloperAppProfileResponseFromJSON,
  GetDeveloperAppProfileResponseToJSON,
  GetDeveloperAppResponse,
  GetDeveloperAppResponseFromJSON,
  GetDeveloperAppResponseToJSON,
  GetDeveloperAppReviewResponse,
  GetDeveloperAppReviewResponseFromJSON,
  GetDeveloperAppReviewResponseToJSON,
  GetDeveloperAppVerificationResponse,
  GetDeveloperAppVerificationResponseFromJSON,
  GetDeveloperAppVerificationResponseToJSON,
  ListDeveloperAppClientVersionsResponse,
  ListDeveloperAppClientVersionsResponseFromJSON,
  ListDeveloperAppClientVersionsResponseToJSON,
  ListDeveloperAppConformanceRunsResponse,
  ListDeveloperAppConformanceRunsResponseFromJSON,
  ListDeveloperAppConformanceRunsResponseToJSON,
  ListDeveloperAppsResponse,
  ListDeveloperAppsResponseFromJSON,
  ListDeveloperAppsResponseToJSON,
  UpdateDeveloperAppListingRequest,
  UpdateDeveloperAppListingRequestFromJSON,
  UpdateDeveloperAppListingRequestToJSON,
  UpdateDeveloperAppListingResponse,
  UpdateDeveloperAppListingResponseFromJSON,
  UpdateDeveloperAppListingResponseToJSON,
  UpdateDeveloperAppProfileResponse,
  UpdateDeveloperAppProfileResponseFromJSON,
  UpdateDeveloperAppProfileResponseToJSON,
  UpdateDeveloperAppRequest,
  UpdateDeveloperAppRequestFromJSON,
  UpdateDeveloperAppRequestToJSON,
  UpdateDeveloperAppResponse,
  UpdateDeveloperAppResponseFromJSON,
  UpdateDeveloperAppResponseToJSON,
  UpdateDeveloperAppStoreRequest,
  UpdateDeveloperAppStoreRequestFromJSON,
  UpdateDeveloperAppStoreRequestToJSON,
  UpdateDeveloperAppStoreResponse,
  UpdateDeveloperAppStoreResponseFromJSON,
  UpdateDeveloperAppStoreResponseToJSON,
} from '../models/index.ts';

export interface CreateDeveloperAppOperationRequest {
  createDeveloperAppRequest: CreateDeveloperAppRequest;
}

export interface CreateDeveloperAppCertificationSubmitRequest {
  appId: string;
}

export interface CreateDeveloperAppCertificationWithdrawRequest {
  appId: string;
}

export interface CreateDeveloperAppClientVersionRequest {
  appId: string;
}

export interface CreateDeveloperAppClientVersionRunRequest {
  appId: string;
  versionId: string;
}

export interface CreateDeveloperAppConformanceRunRequest {
  appId: string;
}

export interface CreateDeveloperAppConformanceRunAbortRequest {
  appId: string;
  runId: string;
}

export interface CreateDeveloperAppVerificationCheckDomainRequest {
  appId: string;
}

export interface CreateDeveloperAppVerificationSubmitRequest {
  appId: string;
}

export interface CreateDeveloperAppVerificationWithdrawRequest {
  appId: string;
}

export interface GetDeveloperAppRequest {
  appId: string;
}

export interface GetDeveloperAppCertificationRequest {
  appId: string;
}

export interface GetDeveloperAppClientVersionRequest {
  appId: string;
  versionId: string;
}

export interface GetDeveloperAppConformanceRunRequest {
  appId: string;
  runId: string;
}

export interface GetDeveloperAppHealthRequest {
  appId: string;
}

export interface GetDeveloperAppProfileRequest {
  appId: string;
}

export interface GetDeveloperAppReviewRequest {
  appId: string;
}

export interface GetDeveloperAppVerificationRequest {
  appId: string;
}

export interface ListDeveloperAppClientVersionsRequest {
  appId: string;
}

export interface ListDeveloperAppConformanceRunsRequest {
  appId: string;
}

export interface ListDeveloperAppsRequest {
  storefrontId?: string;
  q?: string;
  status?: ListDeveloperAppsStatusEnum;
  page?: number;
  pageSize?: number;
}

export interface UpdateDeveloperAppOperationRequest {
  appId: string;
  updateDeveloperAppRequest: UpdateDeveloperAppRequest;
}

export interface UpdateDeveloperAppCertificationRequest {
  appId: string;
}

export interface UpdateDeveloperAppListingOperationRequest {
  appId: string;
  updateDeveloperAppListingRequest?: UpdateDeveloperAppListingRequest;
}

export interface UpdateDeveloperAppProfileRequest {
  appId: string;
}

export interface UpdateDeveloperAppStoreOperationRequest {
  appId: string;
  updateDeveloperAppStoreRequest: UpdateDeveloperAppStoreRequest;
}

export interface UpdateDeveloperAppVerificationRequest {
  appId: string;
}

export class DeveloperAppsApi extends runtime.BaseAPI {

  /**
   * Register an OAuth app for one of your stores (storefrontId; default: the store in X-Storefront-Id, else your default store). The store is paid what the app earns. clientSecret is returned ONCE.
   */
  async createDeveloperAppRaw(requestParameters: CreateDeveloperAppOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDeveloperAppResponse>> {
    if (requestParameters.createDeveloperAppRequest === null || requestParameters.createDeveloperAppRequest === undefined) {
      throw new runtime.RequiredError('createDeveloperAppRequest','Required parameter requestParameters.createDeveloperAppRequest was null or undefined when calling createDeveloperApp.');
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
      path: `/v1/developer/apps`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDeveloperAppRequestToJSON(requestParameters.createDeveloperAppRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDeveloperAppResponseFromJSON(jsonValue));
  }

  /**
   * Register an OAuth app for one of your stores (storefrontId; default: the store in X-Storefront-Id, else your default store). The store is paid what the app earns. clientSecret is returned ONCE.
   */
  async createDeveloperApp(requestParameters: CreateDeveloperAppOperationRequest, initOverrides?: RequestInit): Promise<CreateDeveloperAppResponse> {
    const response = await this.createDeveloperAppRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send the application to Crossly review. Needs a passing conformance run on this client version and report-menu evidence.
   */
  async createDeveloperAppCertificationSubmitRaw(requestParameters: CreateDeveloperAppCertificationSubmitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeveloperAppCertificationResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling createDeveloperAppCertificationSubmit.');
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
      path: `/v1/developer/apps/{appId}/certification/submit`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeveloperAppCertificationResponseFromJSON(jsonValue));
  }

  /**
   * Send the application to Crossly review. Needs a passing conformance run on this client version and report-menu evidence.
   */
  async createDeveloperAppCertificationSubmit(requestParameters: CreateDeveloperAppCertificationSubmitRequest, initOverrides?: RequestInit): Promise<DeveloperAppCertificationResponse> {
    const response = await this.createDeveloperAppCertificationSubmitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take the application out of review to edit it.
   */
  async createDeveloperAppCertificationWithdrawRaw(requestParameters: CreateDeveloperAppCertificationWithdrawRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeveloperAppCertificationResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling createDeveloperAppCertificationWithdraw.');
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
      path: `/v1/developer/apps/{appId}/certification/withdraw`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeveloperAppCertificationResponseFromJSON(jsonValue));
  }

  /**
   * Take the application out of review to edit it.
   */
  async createDeveloperAppCertificationWithdraw(requestParameters: CreateDeveloperAppCertificationWithdrawRequest, initOverrides?: RequestInit): Promise<DeveloperAppCertificationResponse> {
    const response = await this.createDeveloperAppCertificationWithdrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Register a new release of your certified client and start its conformance run. A pass on the same major version carries the certification automatically; a new major version goes to Crossly review; a failure keeps your previous certified version.
   */
  async createDeveloperAppClientVersionRaw(requestParameters: CreateDeveloperAppClientVersionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDeveloperAppClientVersionResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling createDeveloperAppClientVersion.');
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
      path: `/v1/developer/apps/{appId}/client-versions`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDeveloperAppClientVersionResponseFromJSON(jsonValue));
  }

  /**
   * Register a new release of your certified client and start its conformance run. A pass on the same major version carries the certification automatically; a new major version goes to Crossly review; a failure keeps your previous certified version.
   */
  async createDeveloperAppClientVersion(requestParameters: CreateDeveloperAppClientVersionRequest, initOverrides?: RequestInit): Promise<CreateDeveloperAppClientVersionResponse> {
    const response = await this.createDeveloperAppClientVersionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a new conformance run for a release whose run failed, expired or was aborted.
   */
  async createDeveloperAppClientVersionRunRaw(requestParameters: CreateDeveloperAppClientVersionRunRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDeveloperAppClientVersionResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling createDeveloperAppClientVersionRun.');
    }

    if (requestParameters.versionId === null || requestParameters.versionId === undefined) {
      throw new runtime.RequiredError('versionId','Required parameter requestParameters.versionId was null or undefined when calling createDeveloperAppClientVersionRun.');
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
      path: `/v1/developer/apps/{appId}/client-versions/{versionId}/run`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))).replace(`{${"versionId"}}`, encodeURIComponent(String(requestParameters.versionId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDeveloperAppClientVersionResponseFromJSON(jsonValue));
  }

  /**
   * Start a new conformance run for a release whose run failed, expired or was aborted.
   */
  async createDeveloperAppClientVersionRun(requestParameters: CreateDeveloperAppClientVersionRunRequest, initOverrides?: RequestInit): Promise<CreateDeveloperAppClientVersionResponse> {
    const response = await this.createDeveloperAppClientVersionRunRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a conformance run: a test experience only your app, signed in as you, can join. Join it with POST /v1/worlds/experiences/{experienceId}/join and follow the instruction.
   */
  async createDeveloperAppConformanceRunRaw(requestParameters: CreateDeveloperAppConformanceRunRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeveloperAppConformanceRunResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling createDeveloperAppConformanceRun.');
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
      path: `/v1/developer/apps/{appId}/conformance-runs`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeveloperAppConformanceRunResponseFromJSON(jsonValue));
  }

  /**
   * Start a conformance run: a test experience only your app, signed in as you, can join. Join it with POST /v1/worlds/experiences/{experienceId}/join and follow the instruction.
   */
  async createDeveloperAppConformanceRun(requestParameters: CreateDeveloperAppConformanceRunRequest, initOverrides?: RequestInit): Promise<GetDeveloperAppConformanceRunResponse> {
    const response = await this.createDeveloperAppConformanceRunRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Abort an open run.
   */
  async createDeveloperAppConformanceRunAbortRaw(requestParameters: CreateDeveloperAppConformanceRunAbortRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDeveloperAppConformanceRunAbortResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling createDeveloperAppConformanceRunAbort.');
    }

    if (requestParameters.runId === null || requestParameters.runId === undefined) {
      throw new runtime.RequiredError('runId','Required parameter requestParameters.runId was null or undefined when calling createDeveloperAppConformanceRunAbort.');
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
      path: `/v1/developer/apps/{appId}/conformance-runs/{runId}/abort`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))).replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters.runId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDeveloperAppConformanceRunAbortResponseFromJSON(jsonValue));
  }

  /**
   * Abort an open run.
   */
  async createDeveloperAppConformanceRunAbort(requestParameters: CreateDeveloperAppConformanceRunAbortRequest, initOverrides?: RequestInit): Promise<CreateDeveloperAppConformanceRunAbortResponse> {
    const response = await this.createDeveloperAppConformanceRunAbortRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Look up the DNS TXT record crossly-app-verification=<token> on your domain (or _crossly.<domain>) now.
   */
  async createDeveloperAppVerificationCheckDomainRaw(requestParameters: CreateDeveloperAppVerificationCheckDomainRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeveloperAppVerificationResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling createDeveloperAppVerificationCheckDomain.');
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
      path: `/v1/developer/apps/{appId}/verification/check-domain`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeveloperAppVerificationResponseFromJSON(jsonValue));
  }

  /**
   * Look up the DNS TXT record crossly-app-verification=<token> on your domain (or _crossly.<domain>) now.
   */
  async createDeveloperAppVerificationCheckDomain(requestParameters: CreateDeveloperAppVerificationCheckDomainRequest, initOverrides?: RequestInit): Promise<DeveloperAppVerificationResponse> {
    const response = await this.createDeveloperAppVerificationCheckDomainRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send the verification to Crossly review (each scope is decided separately).
   */
  async createDeveloperAppVerificationSubmitRaw(requestParameters: CreateDeveloperAppVerificationSubmitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeveloperAppVerificationResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling createDeveloperAppVerificationSubmit.');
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
      path: `/v1/developer/apps/{appId}/verification/submit`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeveloperAppVerificationResponseFromJSON(jsonValue));
  }

  /**
   * Send the verification to Crossly review (each scope is decided separately).
   */
  async createDeveloperAppVerificationSubmit(requestParameters: CreateDeveloperAppVerificationSubmitRequest, initOverrides?: RequestInit): Promise<DeveloperAppVerificationResponse> {
    const response = await this.createDeveloperAppVerificationSubmitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take the verification out of review to edit it.
   */
  async createDeveloperAppVerificationWithdrawRaw(requestParameters: CreateDeveloperAppVerificationWithdrawRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeveloperAppVerificationResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling createDeveloperAppVerificationWithdraw.');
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
      path: `/v1/developer/apps/{appId}/verification/withdraw`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeveloperAppVerificationResponseFromJSON(jsonValue));
  }

  /**
   * Take the verification out of review to edit it.
   */
  async createDeveloperAppVerificationWithdraw(requestParameters: CreateDeveloperAppVerificationWithdrawRequest, initOverrides?: RequestInit): Promise<DeveloperAppVerificationResponse> {
    const response = await this.createDeveloperAppVerificationWithdrawRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One of your OAuth apps, with the store that owns it.
   */
  async getDeveloperAppRaw(requestParameters: GetDeveloperAppRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeveloperAppResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling getDeveloperApp.');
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
      path: `/v1/developer/apps/{appId}`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeveloperAppResponseFromJSON(jsonValue));
  }

  /**
   * One of your OAuth apps, with the store that owns it.
   */
  async getDeveloperApp(requestParameters: GetDeveloperAppRequest, initOverrides?: RequestInit): Promise<GetDeveloperAppResponse> {
    const response = await this.getDeveloperAppRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Crossly Carnival client certification application (null until you create it): status, client, evidence, the passing run and what still blocks submission.
   */
  async getDeveloperAppCertificationRaw(requestParameters: GetDeveloperAppCertificationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeveloperAppCertificationResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling getDeveloperAppCertification.');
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
      path: `/v1/developer/apps/{appId}/certification`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeveloperAppCertificationResponseFromJSON(jsonValue));
  }

  /**
   * The Crossly Carnival client certification application (null until you create it): status, client, evidence, the passing run and what still blocks submission.
   */
  async getDeveloperAppCertification(requestParameters: GetDeveloperAppCertificationRequest, initOverrides?: RequestInit): Promise<GetDeveloperAppCertificationResponse> {
    const response = await this.getDeveloperAppCertificationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One client release and its re-certification.
   */
  async getDeveloperAppClientVersionRaw(requestParameters: GetDeveloperAppClientVersionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeveloperAppClientVersionResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling getDeveloperAppClientVersion.');
    }

    if (requestParameters.versionId === null || requestParameters.versionId === undefined) {
      throw new runtime.RequiredError('versionId','Required parameter requestParameters.versionId was null or undefined when calling getDeveloperAppClientVersion.');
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
      path: `/v1/developer/apps/{appId}/client-versions/{versionId}`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))).replace(`{${"versionId"}}`, encodeURIComponent(String(requestParameters.versionId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeveloperAppClientVersionResponseFromJSON(jsonValue));
  }

  /**
   * One client release and its re-certification.
   */
  async getDeveloperAppClientVersion(requestParameters: GetDeveloperAppClientVersionRequest, initOverrides?: RequestInit): Promise<GetDeveloperAppClientVersionResponse> {
    const response = await this.getDeveloperAppClientVersionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A run\'s step, instruction and every check with its verdict.
   */
  async getDeveloperAppConformanceRunRaw(requestParameters: GetDeveloperAppConformanceRunRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeveloperAppConformanceRunResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling getDeveloperAppConformanceRun.');
    }

    if (requestParameters.runId === null || requestParameters.runId === undefined) {
      throw new runtime.RequiredError('runId','Required parameter requestParameters.runId was null or undefined when calling getDeveloperAppConformanceRun.');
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
      path: `/v1/developer/apps/{appId}/conformance-runs/{runId}`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))).replace(`{${"runId"}}`, encodeURIComponent(String(requestParameters.runId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeveloperAppConformanceRunResponseFromJSON(jsonValue));
  }

  /**
   * A run\'s step, instruction and every check with its verdict.
   */
  async getDeveloperAppConformanceRun(requestParameters: GetDeveloperAppConformanceRunRequest, initOverrides?: RequestInit): Promise<GetDeveloperAppConformanceRunResponse> {
    const response = await this.getDeveloperAppConformanceRunRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your app\'s API health: write-request counts by status class (24 h, 7 d) across every seller using it, top error codes with advice, a retry-storm flag, the last 50 failed requests (message and correlation id only on requests made with your own account), and from Atlas: how many people authorized the app and with which scopes (counts, never who) and the token endpoint\'s OAuth errors by code (e.g. invalid_grant) with the latest one.
   */
  async getDeveloperAppHealthRaw(requestParameters: GetDeveloperAppHealthRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeveloperAppHealthResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling getDeveloperAppHealth.');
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
      path: `/v1/developer/apps/{appId}/health`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeveloperAppHealthResponseFromJSON(jsonValue));
  }

  /**
   * Your app\'s API health: write-request counts by status class (24 h, 7 d) across every seller using it, top error codes with advice, a retry-storm flag, the last 50 failed requests (message and correlation id only on requests made with your own account), and from Atlas: how many people authorized the app and with which scopes (counts, never who) and the token endpoint\'s OAuth errors by code (e.g. invalid_grant) with the latest one.
   */
  async getDeveloperAppHealth(requestParameters: GetDeveloperAppHealthRequest, initOverrides?: RequestInit): Promise<GetDeveloperAppHealthResponse> {
    const response = await this.getDeveloperAppHealthRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your app\'s public directory profile: every editable field, the listing status, what still needs review, and `preview` — the profile exactly as /seller-apps or /buyer-apps will show it.
   */
  async getDeveloperAppProfileRaw(requestParameters: GetDeveloperAppProfileRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeveloperAppProfileResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling getDeveloperAppProfile.');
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
      path: `/v1/developer/apps/{appId}/profile`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeveloperAppProfileResponseFromJSON(jsonValue));
  }

  /**
   * Your app\'s public directory profile: every editable field, the listing status, what still needs review, and `preview` — the profile exactly as /seller-apps or /buyer-apps will show it.
   */
  async getDeveloperAppProfile(requestParameters: GetDeveloperAppProfileRequest, initOverrides?: RequestInit): Promise<GetDeveloperAppProfileResponse> {
    const response = await this.getDeveloperAppProfileRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your app\'s Crossly Carnival client certification, verification and review history in one read.
   */
  async getDeveloperAppReviewRaw(requestParameters: GetDeveloperAppReviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeveloperAppReviewResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling getDeveloperAppReview.');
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
      path: `/v1/developer/apps/{appId}/review`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeveloperAppReviewResponseFromJSON(jsonValue));
  }

  /**
   * Your app\'s Crossly Carnival client certification, verification and review history in one read.
   */
  async getDeveloperAppReview(requestParameters: GetDeveloperAppReviewRequest, initOverrides?: RequestInit): Promise<GetDeveloperAppReviewResponse> {
    const response = await this.getDeveloperAppReviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The app verification for worlds:publish / worlds:monetize (null until created): domain proof, policies, justifications and per-scope decisions.
   */
  async getDeveloperAppVerificationRaw(requestParameters: GetDeveloperAppVerificationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDeveloperAppVerificationResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling getDeveloperAppVerification.');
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
      path: `/v1/developer/apps/{appId}/verification`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDeveloperAppVerificationResponseFromJSON(jsonValue));
  }

  /**
   * The app verification for worlds:publish / worlds:monetize (null until created): domain proof, policies, justifications and per-scope decisions.
   */
  async getDeveloperAppVerification(requestParameters: GetDeveloperAppVerificationRequest, initOverrides?: RequestInit): Promise<GetDeveloperAppVerificationResponse> {
    const response = await this.getDeveloperAppVerificationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Releases of your certified client, newest first: the re-certification status (awaiting_run, running, carried, ops_review, approved, rejected, failed, superseded), the rule that decided it and its checks.
   */
  async listDeveloperAppClientVersionsRaw(requestParameters: ListDeveloperAppClientVersionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDeveloperAppClientVersionsResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling listDeveloperAppClientVersions.');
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
      path: `/v1/developer/apps/{appId}/client-versions`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDeveloperAppClientVersionsResponseFromJSON(jsonValue));
  }

  /**
   * Releases of your certified client, newest first: the re-certification status (awaiting_run, running, carried, ops_review, approved, rejected, failed, superseded), the rule that decided it and its checks.
   */
  async listDeveloperAppClientVersions(requestParameters: ListDeveloperAppClientVersionsRequest, initOverrides?: RequestInit): Promise<ListDeveloperAppClientVersionsResponse> {
    const response = await this.listDeveloperAppClientVersionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your app\'s conformance runs, newest first.
   */
  async listDeveloperAppConformanceRunsRaw(requestParameters: ListDeveloperAppConformanceRunsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDeveloperAppConformanceRunsResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling listDeveloperAppConformanceRuns.');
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
      path: `/v1/developer/apps/{appId}/conformance-runs`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDeveloperAppConformanceRunsResponseFromJSON(jsonValue));
  }

  /**
   * Your app\'s conformance runs, newest first.
   */
  async listDeveloperAppConformanceRuns(requestParameters: ListDeveloperAppConformanceRunsRequest, initOverrides?: RequestInit): Promise<ListDeveloperAppConformanceRunsResponse> {
    const response = await this.listDeveloperAppConformanceRunsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your stores\' OAuth apps (and any of yours still waiting for a store): filter by storefrontId, status or q; page with page + pageSize. meta.stores lists the stores you may register apps for.
   */
  async listDeveloperAppsRaw(requestParameters: ListDeveloperAppsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDeveloperAppsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.storefrontId !== undefined) {
      queryParameters['storefrontId'] = requestParameters.storefrontId;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.pageSize !== undefined) {
      queryParameters['pageSize'] = requestParameters.pageSize;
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
      path: `/v1/developer/apps`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDeveloperAppsResponseFromJSON(jsonValue));
  }

  /**
   * Your stores\' OAuth apps (and any of yours still waiting for a store): filter by storefrontId, status or q; page with page + pageSize. meta.stores lists the stores you may register apps for.
   */
  async listDeveloperApps(requestParameters: ListDeveloperAppsRequest = {}, initOverrides?: RequestInit): Promise<ListDeveloperAppsResponse> {
    const response = await this.listDeveloperAppsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit an app\'s name, redirect URIs, scopes and revenue share. Existing installs keep the terms they agreed to.
   */
  async updateDeveloperAppRaw(requestParameters: UpdateDeveloperAppOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateDeveloperAppResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling updateDeveloperApp.');
    }

    if (requestParameters.updateDeveloperAppRequest === null || requestParameters.updateDeveloperAppRequest === undefined) {
      throw new runtime.RequiredError('updateDeveloperAppRequest','Required parameter requestParameters.updateDeveloperAppRequest was null or undefined when calling updateDeveloperApp.');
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
      path: `/v1/developer/apps/{appId}`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateDeveloperAppRequestToJSON(requestParameters.updateDeveloperAppRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateDeveloperAppResponseFromJSON(jsonValue));
  }

  /**
   * Edit an app\'s name, redirect URIs, scopes and revenue share. Existing installs keep the terms they agreed to.
   */
  async updateDeveloperApp(requestParameters: UpdateDeveloperAppOperationRequest, initOverrides?: RequestInit): Promise<UpdateDeveloperAppResponse> {
    const response = await this.updateDeveloperAppRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create or edit the application: client name, platform, version, build and source URLs, description and evidence (report menu, chat, Policy UI). Changing the client clears the passing run.
   */
  async updateDeveloperAppCertificationRaw(requestParameters: UpdateDeveloperAppCertificationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeveloperAppCertificationResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling updateDeveloperAppCertification.');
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
      path: `/v1/developer/apps/{appId}/certification`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeveloperAppCertificationResponseFromJSON(jsonValue));
  }

  /**
   * Create or edit the application: client name, platform, version, build and source URLs, description and evidence (report menu, chat, Policy UI). Changing the client clears the passing run.
   */
  async updateDeveloperAppCertification(requestParameters: UpdateDeveloperAppCertificationRequest, initOverrides?: RequestInit): Promise<DeveloperAppCertificationResponse> {
    const response = await this.updateDeveloperAppCertificationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn \"Listed publicly\" on or off. On: an app Crossly approved whose name, scopes and audience are unchanged is listed at once; anything else goes to review (pending_review). Off: unlisted immediately.
   */
  async updateDeveloperAppListingRaw(requestParameters: UpdateDeveloperAppListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateDeveloperAppListingResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling updateDeveloperAppListing.');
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
      path: `/v1/developer/apps/{appId}/listing`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateDeveloperAppListingRequestToJSON(requestParameters.updateDeveloperAppListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateDeveloperAppListingResponseFromJSON(jsonValue));
  }

  /**
   * Turn \"Listed publicly\" on or off. On: an app Crossly approved whose name, scopes and audience are unchanged is listed at once; anything else goes to review (pending_review). Off: unlisted immediately.
   */
  async updateDeveloperAppListing(requestParameters: UpdateDeveloperAppListingOperationRequest, initOverrides?: RequestInit): Promise<UpdateDeveloperAppListingResponse> {
    const response = await this.updateDeveloperAppListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit your app\'s directory profile: name, slug, tagline, description, longDescription (markdown), category, audience (auto|seller|buyer|both), logoUrl, bannerUrl (4:1, 1600×400), screenshots (≤6), demoVideoUrl, homepageUrl, installUrl, support/privacy/terms links, docsLinks [{label,url}] and pricingNote. Absent keys are kept, null clears. Images not on Crossly\'s CDN are copied onto it. Renaming a listed app or changing its audience sends it back to review.
   */
  async updateDeveloperAppProfileRaw(requestParameters: UpdateDeveloperAppProfileRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateDeveloperAppProfileResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling updateDeveloperAppProfile.');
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
      path: `/v1/developer/apps/{appId}/profile`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateDeveloperAppProfileResponseFromJSON(jsonValue));
  }

  /**
   * Edit your app\'s directory profile: name, slug, tagline, description, longDescription (markdown), category, audience (auto|seller|buyer|both), logoUrl, bannerUrl (4:1, 1600×400), screenshots (≤6), demoVideoUrl, homepageUrl, installUrl, support/privacy/terms links, docsLinks [{label,url}] and pricingNote. Absent keys are kept, null clears. Images not on Crossly\'s CDN are copied onto it. Renaming a listed app or changing its audience sends it back to review.
   */
  async updateDeveloperAppProfile(requestParameters: UpdateDeveloperAppProfileRequest, initOverrides?: RequestInit): Promise<UpdateDeveloperAppProfileResponse> {
    const response = await this.updateDeveloperAppProfileRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Choose (or change) the store that owns an app: a store of the same business. Its unpaid earnings move with it; client id, secret, installs and webhooks don\'t change.
   */
  async updateDeveloperAppStoreRaw(requestParameters: UpdateDeveloperAppStoreOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateDeveloperAppStoreResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling updateDeveloperAppStore.');
    }

    if (requestParameters.updateDeveloperAppStoreRequest === null || requestParameters.updateDeveloperAppStoreRequest === undefined) {
      throw new runtime.RequiredError('updateDeveloperAppStoreRequest','Required parameter requestParameters.updateDeveloperAppStoreRequest was null or undefined when calling updateDeveloperAppStore.');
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
      path: `/v1/developer/apps/{appId}/store`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateDeveloperAppStoreRequestToJSON(requestParameters.updateDeveloperAppStoreRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateDeveloperAppStoreResponseFromJSON(jsonValue));
  }

  /**
   * Choose (or change) the store that owns an app: a store of the same business. Its unpaid earnings move with it; client id, secret, installs and webhooks don\'t change.
   */
  async updateDeveloperAppStore(requestParameters: UpdateDeveloperAppStoreOperationRequest, initOverrides?: RequestInit): Promise<UpdateDeveloperAppStoreResponse> {
    const response = await this.updateDeveloperAppStoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create or edit the verification: domain, requested scopes with a justification each, privacy policy, terms, support email, demo.
   */
  async updateDeveloperAppVerificationRaw(requestParameters: UpdateDeveloperAppVerificationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeveloperAppVerificationResponse>> {
    if (requestParameters.appId === null || requestParameters.appId === undefined) {
      throw new runtime.RequiredError('appId','Required parameter requestParameters.appId was null or undefined when calling updateDeveloperAppVerification.');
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
      path: `/v1/developer/apps/{appId}/verification`.replace(`{${"appId"}}`, encodeURIComponent(String(requestParameters.appId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeveloperAppVerificationResponseFromJSON(jsonValue));
  }

  /**
   * Create or edit the verification: domain, requested scopes with a justification each, privacy policy, terms, support email, demo.
   */
  async updateDeveloperAppVerification(requestParameters: UpdateDeveloperAppVerificationRequest, initOverrides?: RequestInit): Promise<DeveloperAppVerificationResponse> {
    const response = await this.updateDeveloperAppVerificationRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListDeveloperAppsStatusEnum {
  Live = 'live',
  InReview = 'in_review',
  Listed = 'listed',
  NeedsStore = 'needs_store',
  Revoked = 'revoked',
  All = 'all'
}
