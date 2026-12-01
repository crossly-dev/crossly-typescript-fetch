import * as runtime from '../runtime.ts';
import {
  CreateMeTemplateApplyBulkRequest,
  CreateMeTemplateApplyBulkRequestFromJSON,
  CreateMeTemplateApplyBulkRequestToJSON,
  CreateMeTemplateApplyBulkResponse,
  CreateMeTemplateApplyBulkResponseFromJSON,
  CreateMeTemplateApplyBulkResponseToJSON,
  CreateMeTemplateImportResponse,
  CreateMeTemplateImportResponseFromJSON,
  CreateMeTemplateImportResponseToJSON,
  CreateMeTemplateRenderRequest,
  CreateMeTemplateRenderRequestFromJSON,
  CreateMeTemplateRenderRequestToJSON,
  CreateMeTemplateRenderResponse,
  CreateMeTemplateRenderResponseFromJSON,
  CreateMeTemplateRenderResponseToJSON,
  CreateMeTemplateRequest,
  CreateMeTemplateRequestFromJSON,
  CreateMeTemplateRequestToJSON,
  GetMeTemplateSuggestResponse,
  GetMeTemplateSuggestResponseFromJSON,
  GetMeTemplateSuggestResponseToJSON,
  GetPublicTemplateResponse,
  GetPublicTemplateResponseFromJSON,
  GetPublicTemplateResponseToJSON,
  ListMeTemplatesItem,
  ListMeTemplatesItemFromJSON,
  ListMeTemplatesItemToJSON,
  ListMeTemplatesResponse,
  ListMeTemplatesResponseFromJSON,
  ListMeTemplatesResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  SuccessResponse,
  SuccessResponseFromJSON,
  SuccessResponseToJSON,
  TokenObject,
  TokenObjectFromJSON,
  TokenObjectToJSON,
} from '../models/index.ts';

export interface CreateMeTemplateOperationRequest {
  createMeTemplateRequest: CreateMeTemplateRequest;
}

export interface CreateMeTemplateApplyBulkOperationRequest {
  id: string;
  createMeTemplateApplyBulkRequest?: CreateMeTemplateApplyBulkRequest;
}

export interface CreateMeTemplateRenderOperationRequest {
  id: string;
  createMeTemplateRenderRequest?: CreateMeTemplateRenderRequest;
}

export interface CreateMeTemplateShareRequest {
  id: string;
}

export interface DeleteMeTemplateRequest {
  id: string;
}

export interface DeleteMeTemplateShareRequest {
  id: string;
}

export interface GetMeTemplateRequest {
  id: string;
}

export interface GetPublicTemplateRequest {
  token: string;
}

export interface ListMeTemplatesRequest {
  scope?: ListMeTemplatesScopeEnum;
  category?: string;
}

export interface UpdateMeTemplateRequest {
  id: string;
  createMeTemplateRequest: CreateMeTemplateRequest;
}

export class TemplatesApi extends runtime.BaseAPI {

  /**
   * Create a template.
   */
  async createMeTemplateRaw(requestParameters: CreateMeTemplateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMeTemplatesItem>> {
    if (requestParameters.createMeTemplateRequest === null || requestParameters.createMeTemplateRequest === undefined) {
      throw new runtime.RequiredError('createMeTemplateRequest','Required parameter requestParameters.createMeTemplateRequest was null or undefined when calling createMeTemplate.');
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
      path: `/v1/me/templates`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMeTemplateRequestToJSON(requestParameters.createMeTemplateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMeTemplatesItemFromJSON(jsonValue));
  }

  /**
   * Create a template.
   */
  async createMeTemplate(requestParameters: CreateMeTemplateOperationRequest, initOverrides?: RequestInit): Promise<ListMeTemplatesItem> {
    const response = await this.createMeTemplateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Writes the template into each listing in `ids` (up to 500, the caller\'s own). `mode` fill_empty (the default) fills only the fields a listing has no value for; overwrite replaces every field the template fills. Title and description render against each listing ({brand}, {size}, …) and are pushed to the marketplaces the listing is live on through a bulk job (`bulkJobId`); the other fields land on the listing and go out with its next publish or sync. Returns { matched, updated, unchanged, bulkJobId }.
   * Apply a template to many listings.
   */
  async createMeTemplateApplyBulkRaw(requestParameters: CreateMeTemplateApplyBulkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMeTemplateApplyBulkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createMeTemplateApplyBulk.');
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
      path: `/v1/me/templates/{id}/apply-bulk`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMeTemplateApplyBulkRequestToJSON(requestParameters.createMeTemplateApplyBulkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMeTemplateApplyBulkResponseFromJSON(jsonValue));
  }

  /**
   * Writes the template into each listing in `ids` (up to 500, the caller\'s own). `mode` fill_empty (the default) fills only the fields a listing has no value for; overwrite replaces every field the template fills. Title and description render against each listing ({brand}, {size}, …) and are pushed to the marketplaces the listing is live on through a bulk job (`bulkJobId`); the other fields land on the listing and go out with its next publish or sync. Returns { matched, updated, unchanged, bulkJobId }.
   * Apply a template to many listings.
   */
  async createMeTemplateApplyBulk(requestParameters: CreateMeTemplateApplyBulkOperationRequest, initOverrides?: RequestInit): Promise<CreateMeTemplateApplyBulkResponse> {
    const response = await this.createMeTemplateApplyBulkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Accepts one template object or an array of them. Entries that fail validation are SKIPPED rather than failing the batch — an import is usually someone else\'s export, and rejecting fifty good templates over one bad row helps nobody. The response reports how many landed, so a short count is visible rather than silent.
   * Bulk-create templates from an exported payload.
   */
  async createMeTemplateImportRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMeTemplateImportResponse>> {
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
      path: `/v1/me/templates/import`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMeTemplateImportResponseFromJSON(jsonValue));
  }

  /**
   * Accepts one template object or an array of them. Entries that fail validation are SKIPPED rather than failing the batch — an import is usually someone else\'s export, and rejecting fifty good templates over one bad row helps nobody. The response reports how many landed, so a short count is visible rather than silent.
   * Bulk-create templates from an exported payload.
   */
  async createMeTemplateImport(initOverrides?: RequestInit): Promise<CreateMeTemplateImportResponse> {
    const response = await this.createMeTemplateImportRaw(initOverrides);
    return await response.value();
  }

  /**
   * Render a template\'s title + description against a context.
   */
  async createMeTemplateRenderRaw(requestParameters: CreateMeTemplateRenderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMeTemplateRenderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createMeTemplateRender.');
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
      path: `/v1/me/templates/{id}/render`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMeTemplateRenderRequestToJSON(requestParameters.createMeTemplateRenderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMeTemplateRenderResponseFromJSON(jsonValue));
  }

  /**
   * Render a template\'s title + description against a context.
   */
  async createMeTemplateRender(requestParameters: CreateMeTemplateRenderOperationRequest, initOverrides?: RequestInit): Promise<CreateMeTemplateRenderResponse> {
    const response = await this.createMeTemplateRenderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mint or return an existing share token for a template.
   */
  async createMeTemplateShareRaw(requestParameters: CreateMeTemplateShareRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TokenObject>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createMeTemplateShare.');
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
      path: `/v1/me/templates/{id}/share`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TokenObjectFromJSON(jsonValue));
  }

  /**
   * Mint or return an existing share token for a template.
   */
  async createMeTemplateShare(requestParameters: CreateMeTemplateShareRequest, initOverrides?: RequestInit): Promise<TokenObject> {
    const response = await this.createMeTemplateShareRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a template.
   */
  async deleteMeTemplateRaw(requestParameters: DeleteMeTemplateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteMeTemplate.');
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
      path: `/v1/me/templates/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a template.
   */
  async deleteMeTemplate(requestParameters: DeleteMeTemplateRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteMeTemplateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Clears the share token, so the public link stops resolving. The template itself is untouched. Sharing again mints a NEW token — the old link is dead for good, which is the point of revoking.
   * Revoke a template share link.
   */
  async deleteMeTemplateShareRaw(requestParameters: DeleteMeTemplateShareRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SuccessResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteMeTemplateShare.');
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
      path: `/v1/me/templates/{id}/share`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SuccessResponseFromJSON(jsonValue));
  }

  /**
   * Clears the share token, so the public link stops resolving. The template itself is untouched. Sharing again mints a NEW token — the old link is dead for good, which is the point of revoking.
   * Revoke a template share link.
   */
  async deleteMeTemplateShare(requestParameters: DeleteMeTemplateShareRequest, initOverrides?: RequestInit): Promise<SuccessResponse> {
    const response = await this.deleteMeTemplateShareRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Fetch one template in full.
   */
  async getMeTemplateRaw(requestParameters: GetMeTemplateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMeTemplatesItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getMeTemplate.');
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
      path: `/v1/me/templates/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMeTemplatesItemFromJSON(jsonValue));
  }

  /**
   * Fetch one template in full.
   */
  async getMeTemplate(requestParameters: GetMeTemplateRequest, initOverrides?: RequestInit): Promise<ListMeTemplatesItem> {
    const response = await this.getMeTemplateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns { template: null } rather than 404 when the seller has no default for that category — \"no default\" is a normal answer, not an error, and callers hydrate a form from it.
   * The seller\'s default template for a category (no category: the default for all new listings).
   */
  async getMeTemplateSuggestRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMeTemplateSuggestResponse>> {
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
      path: `/v1/me/templates/suggest`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMeTemplateSuggestResponseFromJSON(jsonValue));
  }

  /**
   * Returns { template: null } rather than 404 when the seller has no default for that category — \"no default\" is a normal answer, not an error, and callers hydrate a form from it.
   * The seller\'s default template for a category (no category: the default for all new listings).
   */
  async getMeTemplateSuggest(initOverrides?: RequestInit): Promise<GetMeTemplateSuggestResponse> {
    const response = await this.getMeTemplateSuggestRaw(initOverrides);
    return await response.value();
  }

  /**
   * A shared template by its share token (public, no auth).
   */
  async getPublicTemplateRaw(requestParameters: GetPublicTemplateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPublicTemplateResponse>> {
    if (requestParameters.token === null || requestParameters.token === undefined) {
      throw new runtime.RequiredError('token','Required parameter requestParameters.token was null or undefined when calling getPublicTemplate.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    const response = await this.request({
      path: `/v1/public/templates/{token}`.replace(`{${"token"}}`, encodeURIComponent(String(requestParameters.token))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPublicTemplateResponseFromJSON(jsonValue));
  }

  /**
   * A shared template by its share token (public, no auth).
   */
  async getPublicTemplate(requestParameters: GetPublicTemplateRequest, initOverrides?: RequestInit): Promise<GetPublicTemplateResponse> {
    const response = await this.getPublicTemplateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the seller\'s templates.
   */
  async listMeTemplatesRaw(requestParameters: ListMeTemplatesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMeTemplatesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.scope !== undefined) {
      queryParameters['scope'] = requestParameters.scope;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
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
      path: `/v1/me/templates`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMeTemplatesResponseFromJSON(jsonValue));
  }

  /**
   * List the seller\'s templates.
   */
  async listMeTemplates(requestParameters: ListMeTemplatesRequest = {}, initOverrides?: RequestInit): Promise<ListMeTemplatesResponse> {
    const response = await this.listMeTemplatesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Patch a template.
   */
  async updateMeTemplateRaw(requestParameters: UpdateMeTemplateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMeTemplatesItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateMeTemplate.');
    }

    if (requestParameters.createMeTemplateRequest === null || requestParameters.createMeTemplateRequest === undefined) {
      throw new runtime.RequiredError('createMeTemplateRequest','Required parameter requestParameters.createMeTemplateRequest was null or undefined when calling updateMeTemplate.');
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
      path: `/v1/me/templates/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMeTemplateRequestToJSON(requestParameters.createMeTemplateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMeTemplatesItemFromJSON(jsonValue));
  }

  /**
   * Patch a template.
   */
  async updateMeTemplate(requestParameters: UpdateMeTemplateRequest, initOverrides?: RequestInit): Promise<ListMeTemplatesItem> {
    const response = await this.updateMeTemplateRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListMeTemplatesScopeEnum {
  Description = 'description',
  Listing = 'listing'
}
