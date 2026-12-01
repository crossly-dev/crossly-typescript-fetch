import * as runtime from '../runtime.ts';
import {
  GetBrandResponse,
  GetBrandResponseFromJSON,
  GetBrandResponseToJSON,
  GetCategoryResponse,
  GetCategoryResponseFromJSON,
  GetCategoryResponseToJSON,
  GetDepartmentResponse,
  GetDepartmentResponseFromJSON,
  GetDepartmentResponseToJSON,
  GetGenderResponse,
  GetGenderResponseFromJSON,
  GetGenderResponseToJSON,
  GetPatternResponse,
  GetPatternResponseFromJSON,
  GetPatternResponseToJSON,
  GetReferencePostalResponse,
  GetReferencePostalResponseFromJSON,
  GetReferencePostalResponseToJSON,
  GetSizeSystemResponse,
  GetSizeSystemResponseFromJSON,
  GetSizeSystemResponseToJSON,
  GetStyleResponse,
  GetStyleResponseFromJSON,
  GetStyleResponseToJSON,
  GetTypeResponse,
  GetTypeResponseFromJSON,
  GetTypeResponseToJSON,
  ListReferenceCountriesResponse,
  ListReferenceCountriesResponseFromJSON,
  ListReferenceCountriesResponseToJSON,
  ListReferenceMetrosResponse,
  ListReferenceMetrosResponseFromJSON,
  ListReferenceMetrosResponseToJSON,
} from '../models/index.ts';

export interface GetReferencePostalRequest {
  country: string;
  code: string;
}

export interface ListReferenceMetrosRequest {
  q: string;
  limit?: number;
}

export class ReferenceApi extends runtime.BaseAPI {

  /**
   * Search the Crossly brand index. Returns up to 50 matches.
   */
  async getBrandRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBrandResponse>> {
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
      path: `/v1/brands`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBrandResponseFromJSON(jsonValue));
  }

  /**
   * Search the Crossly brand index. Returns up to 50 matches.
   */
  async getBrand(initOverrides?: RequestInit): Promise<GetBrandResponse> {
    const response = await this.getBrandRaw(initOverrides);
    return await response.value();
  }

  /**
   * List Crossly\'s canonical category tree.
   */
  async getCategoryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCategoryResponse>> {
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
      path: `/v1/categories`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCategoryResponseFromJSON(jsonValue));
  }

  /**
   * List Crossly\'s canonical category tree.
   */
  async getCategory(initOverrides?: RequestInit): Promise<GetCategoryResponse> {
    const response = await this.getCategoryRaw(initOverrides);
    return await response.value();
  }

  /**
   * Search the eBay-sourced \"Department\" item-specific values.
   */
  async getDepartmentRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDepartmentResponse>> {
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
      path: `/v1/departments`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDepartmentResponseFromJSON(jsonValue));
  }

  /**
   * Search the eBay-sourced \"Department\" item-specific values.
   */
  async getDepartment(initOverrides?: RequestInit): Promise<GetDepartmentResponse> {
    const response = await this.getDepartmentRaw(initOverrides);
    return await response.value();
  }

  /**
   * Search the eBay-sourced \"Gender\" item-specific values.
   */
  async getGenderRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetGenderResponse>> {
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
      path: `/v1/genders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetGenderResponseFromJSON(jsonValue));
  }

  /**
   * Search the eBay-sourced \"Gender\" item-specific values.
   */
  async getGender(initOverrides?: RequestInit): Promise<GetGenderResponse> {
    const response = await this.getGenderRaw(initOverrides);
    return await response.value();
  }

  /**
   * Search the eBay-sourced \"Pattern\" item-specific values.
   */
  async getPatternRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPatternResponse>> {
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
      path: `/v1/patterns`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPatternResponseFromJSON(jsonValue));
  }

  /**
   * Search the eBay-sourced \"Pattern\" item-specific values.
   */
  async getPattern(initOverrides?: RequestInit): Promise<GetPatternResponse> {
    const response = await this.getPatternRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every country gets its canonical shape and `valid`. A US ZIP (territories normalize to country US with `territory`) also gets state, county FIPS and CBSA/CSA. `metroStatus` is known (the ZIP is mapped), unmapped (a ZIP with no metro mapping: it matches no metro rule) or no_zip.
   * Look up a postal code: canonical shape, state and US metro areas.
   */
  async getReferencePostalRaw(requestParameters: GetReferencePostalRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetReferencePostalResponse>> {
    if (requestParameters.country === null || requestParameters.country === undefined) {
      throw new runtime.RequiredError('country','Required parameter requestParameters.country was null or undefined when calling getReferencePostal.');
    }

    if (requestParameters.code === null || requestParameters.code === undefined) {
      throw new runtime.RequiredError('code','Required parameter requestParameters.code was null or undefined when calling getReferencePostal.');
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
      path: `/v1/reference/postal/{country}/{code}`.replace(`{${"country"}}`, encodeURIComponent(String(requestParameters.country))).replace(`{${"code"}}`, encodeURIComponent(String(requestParameters.code))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetReferencePostalResponseFromJSON(jsonValue));
  }

  /**
   * Every country gets its canonical shape and `valid`. A US ZIP (territories normalize to country US with `territory`) also gets state, county FIPS and CBSA/CSA. `metroStatus` is known (the ZIP is mapped), unmapped (a ZIP with no metro mapping: it matches no metro rule) or no_zip.
   * Look up a postal code: canonical shape, state and US metro areas.
   */
  async getReferencePostal(requestParameters: GetReferencePostalRequest, initOverrides?: RequestInit): Promise<GetReferencePostalResponse> {
    const response = await this.getReferencePostalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Search the Poshmark + Vestiaire size-system union (US/UK/EU/AU/FR/KR).
   */
  async getSizeSystemRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSizeSystemResponse>> {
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
      path: `/v1/size-systems`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSizeSystemResponseFromJSON(jsonValue));
  }

  /**
   * Search the Poshmark + Vestiaire size-system union (US/UK/EU/AU/FR/KR).
   */
  async getSizeSystem(initOverrides?: RequestInit): Promise<GetSizeSystemResponse> {
    const response = await this.getSizeSystemRaw(initOverrides);
    return await response.value();
  }

  /**
   * Search the eBay-sourced \"Style\" item-specific values.
   */
  async getStyleRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStyleResponse>> {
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
      path: `/v1/styles`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStyleResponseFromJSON(jsonValue));
  }

  /**
   * Search the eBay-sourced \"Style\" item-specific values.
   */
  async getStyle(initOverrides?: RequestInit): Promise<GetStyleResponse> {
    const response = await this.getStyleRaw(initOverrides);
    return await response.value();
  }

  /**
   * Search the eBay-sourced \"Type\" item-specific values.
   */
  async getTypeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTypeResponse>> {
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
      path: `/v1/types`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTypeResponseFromJSON(jsonValue));
  }

  /**
   * Search the eBay-sourced \"Type\" item-specific values.
   */
  async getType(initOverrides?: RequestInit): Promise<GetTypeResponse> {
    const response = await this.getTypeRaw(initOverrides);
    return await response.value();
  }

  /**
   * ISO 3166-1 alpha-2 code, name, main currency and region tags, plus what a delivery address there needs: whether a postal code / state is required, what they are called locally, and the fixed state list where carriers want one. `embargoed` marks destinations Crossly cannot deliver to.
   * Every country with its delivery-address rules.
   */
  async listReferenceCountriesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListReferenceCountriesResponse>> {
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
      path: `/v1/reference/countries`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListReferenceCountriesResponseFromJSON(jsonValue));
  }

  /**
   * ISO 3166-1 alpha-2 code, name, main currency and region tags, plus what a delivery address there needs: whether a postal code / state is required, what they are called locally, and the fixed state list where carriers want one. `embargoed` marks destinations Crossly cannot deliver to.
   * Every country with its delivery-address rules.
   */
  async listReferenceCountries(initOverrides?: RequestInit): Promise<ListReferenceCountriesResponse> {
    const response = await this.listReferenceCountriesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Combined Statistical Areas first, then Core-Based Statistical Areas, matched on title (or an exact code); at most 20. `q` needs 2+ characters. `meta.datasetAvailable` is false when the census dataset is not loaded, in which case no metro rule can match.
   * Search US metro areas (CSA / CBSA) for location rules.
   */
  async listReferenceMetrosRaw(requestParameters: ListReferenceMetrosRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListReferenceMetrosResponse>> {
    if (requestParameters.q === null || requestParameters.q === undefined) {
      throw new runtime.RequiredError('q','Required parameter requestParameters.q was null or undefined when calling listReferenceMetros.');
    }

    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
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
      path: `/v1/reference/metros`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListReferenceMetrosResponseFromJSON(jsonValue));
  }

  /**
   * Combined Statistical Areas first, then Core-Based Statistical Areas, matched on title (or an exact code); at most 20. `q` needs 2+ characters. `meta.datasetAvailable` is false when the census dataset is not loaded, in which case no metro rule can match.
   * Search US metro areas (CSA / CBSA) for location rules.
   */
  async listReferenceMetros(requestParameters: ListReferenceMetrosRequest, initOverrides?: RequestInit): Promise<ListReferenceMetrosResponse> {
    const response = await this.listReferenceMetrosRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
