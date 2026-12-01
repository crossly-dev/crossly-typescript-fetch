import * as runtime from '../runtime.ts';
import {
  CreateDropResponse,
  CreateDropResponseFromJSON,
  CreateDropResponseToJSON,
  DeleteDropResponse,
  DeleteDropResponseFromJSON,
  DeleteDropResponseToJSON,
  GetDropResponse,
  GetDropResponseFromJSON,
  GetDropResponseToJSON,
  ListDropMineResponse,
  ListDropMineResponseFromJSON,
  ListDropMineResponseToJSON,
  ListStreetDropsResponse,
  ListStreetDropsResponseFromJSON,
  ListStreetDropsResponseToJSON,
} from '../models/index.ts';

export interface DeleteDropRequest {
  id: string;
}

export interface GetDropRequest {
  id: string;
}

export interface ListStreetDropsRequest {
  slug: string;
}

export interface UpdateDropRequest {
  id: string;
}

export class DropsApi extends runtime.BaseAPI {

  /**
   * Set up a drop: { title, listingIds (1-10 of your live Crossly listings), units (at most their stock), opensLineAt, releaseAt (ISO), eligibility: \"signed_in\" | \"verified\" }. The line opens at opensLineAt with a published seed commitment; the draw runs at releaseAt.
   */
  async createDropRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDropResponse>> {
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
      path: `/v1/drops`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDropResponseFromJSON(jsonValue));
  }

  /**
   * Set up a drop: { title, listingIds (1-10 of your live Crossly listings), units (at most their stock), opensLineAt, releaseAt (ISO), eligibility: \"signed_in\" | \"verified\" }. The line opens at opensLineAt with a published seed commitment; the draw runs at releaseAt.
   */
  async createDrop(initOverrides?: RequestInit): Promise<CreateDropResponse> {
    const response = await this.createDropRaw(initOverrides);
    return await response.value();
  }

  /**
   * Call a drop off before its line opens.
   */
  async deleteDropRaw(requestParameters: DeleteDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteDrop.');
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
      path: `/v1/drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteDropResponseFromJSON(jsonValue));
  }

  /**
   * Call a drop off before its line opens.
   */
  async deleteDrop(requestParameters: DeleteDropRequest, initOverrides?: RequestInit): Promise<DeleteDropResponse> {
    const response = await this.deleteDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A drop: its listings, units, times, eligibility, the sha256 seed commitment and the entry count. After release also the revealed seed, the sorted entry ids and the draw order (recompute it with drawWinners(seed, dropId, entryIds, units)).
   */
  async getDropRaw(requestParameters: GetDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getDrop.');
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
      path: `/v1/drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDropResponseFromJSON(jsonValue));
  }

  /**
   * A drop: its listings, units, times, eligibility, the sha256 seed commitment and the entry count. After release also the revealed seed, the sorted entry ids and the draw order (recompute it with drawWinners(seed, dropId, entryIds, units)).
   */
  async getDrop(requestParameters: GetDropRequest, initOverrides?: RequestInit): Promise<GetDropResponse> {
    const response = await this.getDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your drops, latest release first, with entries, winners, claims, the waitlist and expired holds.
   */
  async listDropMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDropMineResponse>> {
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
      path: `/v1/drops/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDropMineResponseFromJSON(jsonValue));
  }

  /**
   * Your drops, latest release first, with entries, winners, claims, the waitlist and expired holds.
   */
  async listDropMine(initOverrides?: RequestInit): Promise<ListDropMineResponse> {
    const response = await this.listDropMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Upcoming, open and just-released drops on a Crossly World street, one per shop, soonest first, with the plot (or live stall spot) each line forms at.
   */
  async listStreetDropsRaw(requestParameters: ListStreetDropsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStreetDropsResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listStreetDrops.');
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
      path: `/v1/streets/{slug}/drops`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStreetDropsResponseFromJSON(jsonValue));
  }

  /**
   * Upcoming, open and just-released drops on a Crossly World street, one per shop, soonest first, with the plot (or live stall spot) each line forms at.
   */
  async listStreetDrops(requestParameters: ListStreetDropsRequest, initOverrides?: RequestInit): Promise<ListStreetDropsResponse> {
    const response = await this.listStreetDropsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a drop before its line opens (any of the set-up fields).
   */
  async updateDropRaw(requestParameters: UpdateDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateDrop.');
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
      path: `/v1/drops/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDropResponseFromJSON(jsonValue));
  }

  /**
   * Change a drop before its line opens (any of the set-up fields).
   */
  async updateDrop(requestParameters: UpdateDropRequest, initOverrides?: RequestInit): Promise<CreateDropResponse> {
    const response = await this.updateDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
