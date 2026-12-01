import * as runtime from '../runtime.ts';
import {
  CreateImportCompetitorRequest,
  CreateImportCompetitorRequestFromJSON,
  CreateImportCompetitorRequestToJSON,
  CreateImportCompetitorResponse,
  CreateImportCompetitorResponseFromJSON,
  CreateImportCompetitorResponseToJSON,
  CreateImportRequest,
  CreateImportRequestFromJSON,
  CreateImportRequestToJSON,
  CreateImportResponse,
  CreateImportResponseFromJSON,
  CreateImportResponseToJSON,
  GetImportSiteResponse,
  GetImportSiteResponseFromJSON,
  GetImportSiteResponseToJSON,
  ListImportsItem,
  ListImportsItemFromJSON,
  ListImportsItemToJSON,
  ListImportsResponse,
  ListImportsResponseFromJSON,
  ListImportsResponseToJSON,
} from '../models/index.ts';

export interface CreateImportOperationRequest {
  createImportRequest: CreateImportRequest;
}

export interface CreateImportCompetitorOperationRequest {
  createImportCompetitorRequest: CreateImportCompetitorRequest;
}

export interface GetImportRequest {
  id: string;
}

export interface GetImportSiteRequest {
  platform?: string;
}

export class ImportsApi extends runtime.BaseAPI {

  /**
   * Start a bulk-import job for an existing platform connection.
   */
  async createImportRaw(requestParameters: CreateImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateImportResponse>> {
    if (requestParameters.createImportRequest === null || requestParameters.createImportRequest === undefined) {
      throw new runtime.RequiredError('createImportRequest','Required parameter requestParameters.createImportRequest was null or undefined when calling createImport.');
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
      path: `/v1/imports`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateImportRequestToJSON(requestParameters.createImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateImportResponseFromJSON(jsonValue));
  }

  /**
   * Start a bulk-import job for an existing platform connection.
   */
  async createImport(requestParameters: CreateImportOperationRequest, initOverrides?: RequestInit): Promise<CreateImportResponse> {
    const response = await this.createImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Import a CSV exported from Vendoo, List Perfectly, Crosslist, Nifty or PrimeLister. Each row is will_create / will_merge (SKU on file) / already_in (its marketplace link is already one of your listings) / over_limit / problem; marketplace links become already-listed records, never relists. Pass dryRun to preview.
   */
  async createImportCompetitorRaw(requestParameters: CreateImportCompetitorOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateImportCompetitorResponse>> {
    if (requestParameters.createImportCompetitorRequest === null || requestParameters.createImportCompetitorRequest === undefined) {
      throw new runtime.RequiredError('createImportCompetitorRequest','Required parameter requestParameters.createImportCompetitorRequest was null or undefined when calling createImportCompetitor.');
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
      path: `/v1/imports/competitor`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateImportCompetitorRequestToJSON(requestParameters.createImportCompetitorRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateImportCompetitorResponseFromJSON(jsonValue));
  }

  /**
   * Import a CSV exported from Vendoo, List Perfectly, Crosslist, Nifty or PrimeLister. Each row is will_create / will_merge (SKU on file) / already_in (its marketplace link is already one of your listings) / over_limit / problem; marketplace links become already-listed records, never relists. Pass dryRun to preview.
   */
  async createImportCompetitor(requestParameters: CreateImportCompetitorOperationRequest, initOverrides?: RequestInit): Promise<CreateImportCompetitorResponse> {
    const response = await this.createImportCompetitorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one import job.
   */
  async getImportRaw(requestParameters: GetImportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListImportsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getImport.');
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
      path: `/v1/imports/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListImportsItemFromJSON(jsonValue));
  }

  /**
   * Get one import job.
   */
  async getImport(requestParameters: GetImportRequest, initOverrides?: RequestInit): Promise<ListImportsItem> {
    const response = await this.getImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Which sites (eBay marketplaces) an account\'s listings are on, with counts — to choose what an import brings in.
   */
  async getImportSiteRaw(requestParameters: GetImportSiteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetImportSiteResponse>> {
    const queryParameters: any = {};

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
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
      path: `/v1/imports/sites`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetImportSiteResponseFromJSON(jsonValue));
  }

  /**
   * Which sites (eBay marketplaces) an account\'s listings are on, with counts — to choose what an import brings in.
   */
  async getImportSite(requestParameters: GetImportSiteRequest = {}, initOverrides?: RequestInit): Promise<GetImportSiteResponse> {
    const response = await this.getImportSiteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List bulk-import jobs.
   */
  async listImportsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListImportsResponse>> {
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
      path: `/v1/imports`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListImportsResponseFromJSON(jsonValue));
  }

  /**
   * List bulk-import jobs.
   */
  async listImports(initOverrides?: RequestInit): Promise<ListImportsResponse> {
    const response = await this.listImportsRaw(initOverrides);
    return await response.value();
  }

}
