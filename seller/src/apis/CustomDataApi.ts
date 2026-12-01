import * as runtime from '../runtime.ts';
import {
  CustomChannelResponse,
  CustomChannelResponseFromJSON,
  CustomChannelResponseToJSON,
  CustomFieldResponse,
  CustomFieldResponseFromJSON,
  CustomFieldResponseToJSON,
  DeleteCustomChannelResponse,
  DeleteCustomChannelResponseFromJSON,
  DeleteCustomChannelResponseToJSON,
  DeleteCustomFieldResponse,
  DeleteCustomFieldResponseFromJSON,
  DeleteCustomFieldResponseToJSON,
  GetListingCustomDataResponse,
  GetListingCustomDataResponseFromJSON,
  GetListingCustomDataResponseToJSON,
  ListCustomChannelsResponse,
  ListCustomChannelsResponseFromJSON,
  ListCustomChannelsResponseToJSON,
  ListCustomFieldsResponse,
  ListCustomFieldsResponseFromJSON,
  ListCustomFieldsResponseToJSON,
  UpdateListingCustomChannelResponse,
  UpdateListingCustomChannelResponseFromJSON,
  UpdateListingCustomChannelResponseToJSON,
} from '../models/index.ts';

export interface DeleteCustomChannelRequest {
  id: string;
}

export interface DeleteCustomFieldRequest {
  id: string;
}

export interface GetCustomChannelRequest {
  id: string;
}

export interface GetCustomFieldRequest {
  id: string;
}

export interface GetListingCustomDataRequest {
  id: string;
}

export interface UpdateCustomChannelRequest {
  id: string;
}

export interface UpdateCustomFieldRequest {
  id: string;
}

export interface UpdateListingCustomChannelRequest {
  id: string;
  channelId: string;
}

export interface UpdateListingCustomFieldRequest {
  id: string;
}

export class CustomDataApi extends runtime.BaseAPI {

  /**
   * Add a custom channel to the store: name, an optional chip colour (#rrggbb) and an optional URL template with {sku} / {listing_id} that pre-fills each listing’s link there.
   */
  async createCustomChannelRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CustomChannelResponse>> {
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
      path: `/v1/custom-channels`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CustomChannelResponseFromJSON(jsonValue));
  }

  /**
   * Add a custom channel to the store: name, an optional chip colour (#rrggbb) and an optional URL template with {sku} / {listing_id} that pre-fills each listing’s link there.
   */
  async createCustomChannel(initOverrides?: RequestInit): Promise<CustomChannelResponse> {
    const response = await this.createCustomChannelRaw(initOverrides);
    return await response.value();
  }

  /**
   * Add a custom listing field to the store: key (lowercase, e.g. lot_number; fixed once made), label, type (text, number, select, date), the choices of a select, and whether the listings grid shows it.
   */
  async createCustomFieldRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CustomFieldResponse>> {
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
      path: `/v1/custom-fields`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CustomFieldResponseFromJSON(jsonValue));
  }

  /**
   * Add a custom listing field to the store: key (lowercase, e.g. lot_number; fixed once made), label, type (text, number, select, date), the choices of a select, and whether the listings grid shows it.
   */
  async createCustomField(initOverrides?: RequestInit): Promise<CustomFieldResponse> {
    const response = await this.createCustomFieldRaw(initOverrides);
    return await response.value();
  }

  /**
   * Remove a custom channel. Listings’ live and ended rows on it go; sold rows stay as sale history.
   */
  async deleteCustomChannelRaw(requestParameters: DeleteCustomChannelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteCustomChannelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteCustomChannel.');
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
      path: `/v1/custom-channels/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteCustomChannelResponseFromJSON(jsonValue));
  }

  /**
   * Remove a custom channel. Listings’ live and ended rows on it go; sold rows stay as sale history.
   */
  async deleteCustomChannel(requestParameters: DeleteCustomChannelRequest, initOverrides?: RequestInit): Promise<DeleteCustomChannelResponse> {
    const response = await this.deleteCustomChannelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a custom field and every listing’s value of it.
   */
  async deleteCustomFieldRaw(requestParameters: DeleteCustomFieldRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteCustomFieldResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteCustomField.');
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
      path: `/v1/custom-fields/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteCustomFieldResponseFromJSON(jsonValue));
  }

  /**
   * Remove a custom field and every listing’s value of it.
   */
  async deleteCustomField(requestParameters: DeleteCustomFieldRequest, initOverrides?: RequestInit): Promise<DeleteCustomFieldResponse> {
    const response = await this.deleteCustomFieldRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one custom channel of the store.
   */
  async getCustomChannelRaw(requestParameters: GetCustomChannelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CustomChannelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCustomChannel.');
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
      path: `/v1/custom-channels/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CustomChannelResponseFromJSON(jsonValue));
  }

  /**
   * Get one custom channel of the store.
   */
  async getCustomChannel(requestParameters: GetCustomChannelRequest, initOverrides?: RequestInit): Promise<CustomChannelResponse> {
    const response = await this.getCustomChannelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get one custom listing field of the store.
   */
  async getCustomFieldRaw(requestParameters: GetCustomFieldRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CustomFieldResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCustomField.');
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
      path: `/v1/custom-fields/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CustomFieldResponseFromJSON(jsonValue));
  }

  /**
   * Get one custom listing field of the store.
   */
  async getCustomField(requestParameters: GetCustomFieldRequest, initOverrides?: RequestInit): Promise<CustomFieldResponse> {
    const response = await this.getCustomFieldRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A listing\'s custom data: its status on each of its store\'s custom channels (null = not on it) and its custom field values by key.
   */
  async getListingCustomDataRaw(requestParameters: GetListingCustomDataRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingCustomDataResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getListingCustomData.');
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
      path: `/v1/listings/{id}/custom-data`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingCustomDataResponseFromJSON(jsonValue));
  }

  /**
   * A listing\'s custom data: its status on each of its store\'s custom channels (null = not on it) and its custom field values by key.
   */
  async getListingCustomData(requestParameters: GetListingCustomDataRequest, initOverrides?: RequestInit): Promise<GetListingCustomDataResponse> {
    const response = await this.getListingCustomDataRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List the store\'s custom channels: marketplaces Crossly has no integration for (Amazon, a consignment shop) whose listing status the seller sets by hand. Each carries its `custom:<id>` platform key.
   */
  async listCustomChannelsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCustomChannelsResponse>> {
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
      path: `/v1/custom-channels`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCustomChannelsResponseFromJSON(jsonValue));
  }

  /**
   * List the store\'s custom channels: marketplaces Crossly has no integration for (Amazon, a consignment shop) whose listing status the seller sets by hand. Each carries its `custom:<id>` platform key.
   */
  async listCustomChannels(initOverrides?: RequestInit): Promise<ListCustomChannelsResponse> {
    const response = await this.listCustomChannelsRaw(initOverrides);
    return await response.value();
  }

  /**
   * List the store\'s custom listing fields in form order: key (the `cf` filter and CSV column name), label, type (text, number, select, date), the choices of a select and whether the listings grid shows it.
   */
  async listCustomFieldsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCustomFieldsResponse>> {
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
      path: `/v1/custom-fields`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCustomFieldsResponseFromJSON(jsonValue));
  }

  /**
   * List the store\'s custom listing fields in form order: key (the `cf` filter and CSV column name), label, type (text, number, select, date), the choices of a select and whether the listings grid shows it.
   */
  async listCustomFields(initOverrides?: RequestInit): Promise<ListCustomFieldsResponse> {
    const response = await this.listCustomFieldsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Rename a custom channel or change its colour or URL template.
   */
  async updateCustomChannelRaw(requestParameters: UpdateCustomChannelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CustomChannelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateCustomChannel.');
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
      path: `/v1/custom-channels/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CustomChannelResponseFromJSON(jsonValue));
  }

  /**
   * Rename a custom channel or change its colour or URL template.
   */
  async updateCustomChannel(requestParameters: UpdateCustomChannelRequest, initOverrides?: RequestInit): Promise<CustomChannelResponse> {
    const response = await this.updateCustomChannelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a custom field’s label, choices (a removed choice is cleared from listings), grid column or order.
   */
  async updateCustomFieldRaw(requestParameters: UpdateCustomFieldRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CustomFieldResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateCustomField.');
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
      path: `/v1/custom-fields/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CustomFieldResponseFromJSON(jsonValue));
  }

  /**
   * Change a custom field’s label, choices (a removed choice is cleared from listings), grid column or order.
   */
  async updateCustomField(requestParameters: UpdateCustomFieldRequest, initOverrides?: RequestInit): Promise<CustomFieldResponse> {
    const response = await this.updateCustomFieldRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mark a listing listed, sold or ended on a custom channel, with its link and price there. The first sold records a manual sale of one unit, which ends the item on every other marketplace.
   */
  async updateListingCustomChannelRaw(requestParameters: UpdateListingCustomChannelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateListingCustomChannelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateListingCustomChannel.');
    }

    if (requestParameters.channelId === null || requestParameters.channelId === undefined) {
      throw new runtime.RequiredError('channelId','Required parameter requestParameters.channelId was null or undefined when calling updateListingCustomChannel.');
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
      path: `/v1/listings/{id}/custom-channels/{channelId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"channelId"}}`, encodeURIComponent(String(requestParameters.channelId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateListingCustomChannelResponseFromJSON(jsonValue));
  }

  /**
   * Mark a listing listed, sold or ended on a custom channel, with its link and price there. The first sold records a manual sale of one unit, which ends the item on every other marketplace.
   */
  async updateListingCustomChannel(requestParameters: UpdateListingCustomChannelRequest, initOverrides?: RequestInit): Promise<UpdateListingCustomChannelResponse> {
    const response = await this.updateListingCustomChannelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a listing\'s custom field values by key; null or an empty string clears one. Keys not sent are kept.
   */
  async updateListingCustomFieldRaw(requestParameters: UpdateListingCustomFieldRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingCustomDataResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateListingCustomField.');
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
      path: `/v1/listings/{id}/custom-fields`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingCustomDataResponseFromJSON(jsonValue));
  }

  /**
   * Set a listing\'s custom field values by key; null or an empty string clears one. Keys not sent are kept.
   */
  async updateListingCustomField(requestParameters: UpdateListingCustomFieldRequest, initOverrides?: RequestInit): Promise<GetListingCustomDataResponse> {
    const response = await this.updateListingCustomFieldRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
