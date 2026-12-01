import * as runtime from '../runtime.ts';
import {
  GetCategoryByIdResponse,
  GetCategoryByIdResponseFromJSON,
  GetCategoryByIdResponseToJSON,
  GetTaxonomyCategoryAspectResponse,
  GetTaxonomyCategoryAspectResponseFromJSON,
  GetTaxonomyCategoryAspectResponseToJSON,
  GetTaxonomyCategoryChildrenResponse,
  GetTaxonomyCategoryChildrenResponseFromJSON,
  GetTaxonomyCategoryChildrenResponseToJSON,
  GetTaxonomyCategoryResponse,
  GetTaxonomyCategoryResponseFromJSON,
  GetTaxonomyCategoryResponseToJSON,
  GetTaxonomyRequiredFieldResponse,
  GetTaxonomyRequiredFieldResponseFromJSON,
  GetTaxonomyRequiredFieldResponseToJSON,
  ListCategoryAspectsResponse,
  ListCategoryAspectsResponseFromJSON,
  ListCategoryAspectsResponseToJSON,
  ListCategorySearchResponse,
  ListCategorySearchResponseFromJSON,
  ListCategorySearchResponseToJSON,
  ListTaxonomyEbayCharitiesResponse,
  ListTaxonomyEbayCharitiesResponseFromJSON,
  ListTaxonomyEbayCharitiesResponseToJSON,
  ListTaxonomySuggestResponse,
  ListTaxonomySuggestResponseFromJSON,
  ListTaxonomySuggestResponseToJSON,
} from '../models/index.ts';

export interface GetCategoryByIdRequest {
  id: string;
}

export interface GetTaxonomyCategoryRequest {
  platform: string;
  parent?: string;
}

export interface GetTaxonomyCategoryAspectRequest {
  platform: string;
  id: string;
}

export interface GetTaxonomyCategoryChildrenRequest {
  platform: string;
  id: string;
}

export interface GetTaxonomyRequiredFieldRequest {
  platform: string;
  categoryId?: string;
}

export interface ListCategoryAspectsRequest {
  id: string;
  valuesLimit?: number;
}

export interface ListCategorySearchRequest {
  q?: string;
  nodePath?: string;
  limit?: number;
}

export interface ListTaxonomyEbayCharitiesRequest {
  q?: string;
  limit?: number;
  marketplace?: ListTaxonomyEbayCharitiesMarketplaceEnum;
}

export interface ListTaxonomySuggestRequest {
  platform: string;
  q?: string;
}

export class TaxonomyApi extends runtime.BaseAPI {

  /**
   * One canonical category and the category it maps to on each marketplace.
   */
  async getCategoryByIdRaw(requestParameters: GetCategoryByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCategoryByIdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCategoryById.');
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
      path: `/v1/categories/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCategoryByIdResponseFromJSON(jsonValue));
  }

  /**
   * One canonical category and the category it maps to on each marketplace.
   */
  async getCategoryById(requestParameters: GetCategoryByIdRequest, initOverrides?: RequestInit): Promise<GetCategoryByIdResponse> {
    const response = await this.getCategoryByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Categories for a platform. Default is top-level; pass `?parent=<categoryId>` to drill down one level (supported on cookie platforms whose recipe returns flat parent_id-linked rows).
   */
  async getTaxonomyCategoryRaw(requestParameters: GetTaxonomyCategoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTaxonomyCategoryResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getTaxonomyCategory.');
    }

    const queryParameters: any = {};

    if (requestParameters.parent !== undefined) {
      queryParameters['parent'] = requestParameters.parent;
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
      path: `/v1/taxonomy/{platform}/categories`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTaxonomyCategoryResponseFromJSON(jsonValue));
  }

  /**
   * Categories for a platform. Default is top-level; pass `?parent=<categoryId>` to drill down one level (supported on cookie platforms whose recipe returns flat parent_id-linked rows).
   */
  async getTaxonomyCategory(requestParameters: GetTaxonomyCategoryRequest, initOverrides?: RequestInit): Promise<GetTaxonomyCategoryResponse> {
    const response = await this.getTaxonomyCategoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Item-specific aspects (eBay) / properties (Etsy) / hard-coded enums (cookie platforms) for a category.
   */
  async getTaxonomyCategoryAspectRaw(requestParameters: GetTaxonomyCategoryAspectRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTaxonomyCategoryAspectResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getTaxonomyCategoryAspect.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTaxonomyCategoryAspect.');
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
      path: `/v1/taxonomy/{platform}/categories/{id}/aspects`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTaxonomyCategoryAspectResponseFromJSON(jsonValue));
  }

  /**
   * Item-specific aspects (eBay) / properties (Etsy) / hard-coded enums (cookie platforms) for a category.
   */
  async getTaxonomyCategoryAspect(requestParameters: GetTaxonomyCategoryAspectRequest, initOverrides?: RequestInit): Promise<GetTaxonomyCategoryAspectResponse> {
    const response = await this.getTaxonomyCategoryAspectRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Direct children of a category node.
   */
  async getTaxonomyCategoryChildrenRaw(requestParameters: GetTaxonomyCategoryChildrenRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTaxonomyCategoryChildrenResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getTaxonomyCategoryChildren.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTaxonomyCategoryChildren.');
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
      path: `/v1/taxonomy/{platform}/categories/{id}/children`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTaxonomyCategoryChildrenResponseFromJSON(jsonValue));
  }

  /**
   * Direct children of a category node.
   */
  async getTaxonomyCategoryChildren(requestParameters: GetTaxonomyCategoryChildrenRequest, initOverrides?: RequestInit): Promise<GetTaxonomyCategoryChildrenResponse> {
    const response = await this.getTaxonomyCategoryChildrenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Normalized field schema the seller needs to fill before crossposting to this platform. Combines master fields (title/description/price/condition) with platform-specific overrides.
   */
  async getTaxonomyRequiredFieldRaw(requestParameters: GetTaxonomyRequiredFieldRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTaxonomyRequiredFieldResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getTaxonomyRequiredField.');
    }

    const queryParameters: any = {};

    if (requestParameters.categoryId !== undefined) {
      queryParameters['categoryId'] = requestParameters.categoryId;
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
      path: `/v1/taxonomy/{platform}/required-fields`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTaxonomyRequiredFieldResponseFromJSON(jsonValue));
  }

  /**
   * Normalized field schema the seller needs to fill before crossposting to this platform. Combines master fields (title/description/price/condition) with platform-specific overrides.
   */
  async getTaxonomyRequiredField(requestParameters: GetTaxonomyRequiredFieldRequest, initOverrides?: RequestInit): Promise<GetTaxonomyRequiredFieldResponse> {
    const response = await this.getTaxonomyRequiredFieldRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Required-ness and cardinality come from the eBay category the concept maps to. `freeText` = any text is accepted; otherwise `values` are the known values (up to `valuesLimit`). `marketplaces` gives the attribute name each marketplace uses for the aspect. Send them as `itemSpecifics` on POST /v1/listings.
   * Item specifics for a canonical category: required/optional, known values, per-marketplace names.
   */
  async listCategoryAspectsRaw(requestParameters: ListCategoryAspectsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCategoryAspectsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listCategoryAspects.');
    }

    const queryParameters: any = {};

    if (requestParameters.valuesLimit !== undefined) {
      queryParameters['valuesLimit'] = requestParameters.valuesLimit;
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
      path: `/v1/categories/{id}/aspects`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCategoryAspectsResponseFromJSON(jsonValue));
  }

  /**
   * Required-ness and cardinality come from the eBay category the concept maps to. `freeText` = any text is accepted; otherwise `values` are the known values (up to `valuesLimit`). `marketplaces` gives the attribute name each marketplace uses for the aspect. Send them as `itemSpecifics` on POST /v1/listings.
   * Item specifics for a canonical category: required/optional, known values, per-marketplace names.
   */
  async listCategoryAspects(requestParameters: ListCategoryAspectsRequest, initOverrides?: RequestInit): Promise<ListCategoryAspectsResponse> {
    const response = await this.listCategoryAspectsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `q` matches the category name and path. `path` (e.g. \"Clothing & Shoes > Men\") limits to one branch. Without `q`, `meta.branches` lists the next level under `path` (the root when omitted) so a client can walk the tree down to a leaf.
   * Search or browse Crossly\'s canonical categories (the ids listings take as categoryId).
   */
  async listCategorySearchRaw(requestParameters: ListCategorySearchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCategorySearchResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.nodePath !== undefined) {
      queryParameters['nodePath'] = requestParameters.nodePath;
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
      path: `/v1/categories/search`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCategorySearchResponseFromJSON(jsonValue));
  }

  /**
   * `q` matches the category name and path. `path` (e.g. \"Clothing & Shoes > Men\") limits to one branch. Without `q`, `meta.branches` lists the next level under `path` (the root when omitted) so a client can walk the tree down to a leaf.
   * Search or browse Crossly\'s canonical categories (the ids listings take as categoryId).
   */
  async listCategorySearch(requestParameters: ListCategorySearchRequest = {}, initOverrides?: RequestInit): Promise<ListCategorySearchResponse> {
    const response = await this.listCategorySearchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send the chosen `charityOrgId` as `overrides.ebay.charityId` with `overrides.ebay.donationPercentage` (10-100 in steps of 5) on a listing to donate that share of the eBay sale. `q` needs at least 2 characters.
   * Search eBay for Charity organisations (the charityId an eBay listing donates to).
   */
  async listTaxonomyEbayCharitiesRaw(requestParameters: ListTaxonomyEbayCharitiesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTaxonomyEbayCharitiesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.marketplace !== undefined) {
      queryParameters['marketplace'] = requestParameters.marketplace;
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
      path: `/v1/taxonomy/ebay/charities`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTaxonomyEbayCharitiesResponseFromJSON(jsonValue));
  }

  /**
   * Send the chosen `charityOrgId` as `overrides.ebay.charityId` with `overrides.ebay.donationPercentage` (10-100 in steps of 5) on a listing to donate that share of the eBay sale. `q` needs at least 2 characters.
   * Search eBay for Charity organisations (the charityId an eBay listing donates to).
   */
  async listTaxonomyEbayCharities(requestParameters: ListTaxonomyEbayCharitiesRequest = {}, initOverrides?: RequestInit): Promise<ListTaxonomyEbayCharitiesResponse> {
    const response = await this.listTaxonomyEbayCharitiesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reverse lookup — suggest categories matching a search phrase: eBay live; Poshmark, Mercari, Depop, Grailed, Vinted, Whatnot, Vestiaire, OfferUp, Facebook and Curtsy over their harvested trees. Etsy answers an empty list (browse its tree instead).
   */
  async listTaxonomySuggestRaw(requestParameters: ListTaxonomySuggestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTaxonomySuggestResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling listTaxonomySuggest.');
    }

    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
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
      path: `/v1/taxonomy/{platform}/suggest`.replace(`{${"platform"}}`, encodeURIComponent(String(requestParameters.platform))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTaxonomySuggestResponseFromJSON(jsonValue));
  }

  /**
   * Reverse lookup — suggest categories matching a search phrase: eBay live; Poshmark, Mercari, Depop, Grailed, Vinted, Whatnot, Vestiaire, OfferUp, Facebook and Curtsy over their harvested trees. Etsy answers an empty list (browse its tree instead).
   */
  async listTaxonomySuggest(requestParameters: ListTaxonomySuggestRequest, initOverrides?: RequestInit): Promise<ListTaxonomySuggestResponse> {
    const response = await this.listTaxonomySuggestRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListTaxonomyEbayCharitiesMarketplaceEnum {
  Us = 'EBAY_US',
  Gb = 'EBAY_GB'
}
