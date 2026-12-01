import * as runtime from '../runtime.ts';
import {
  GetCatalogLookupResponse,
  GetCatalogLookupResponseFromJSON,
  GetCatalogLookupResponseToJSON,
} from '../models/index.ts';

export interface GetCatalogLookupRequest {
  namespace: GetCatalogLookupNamespaceEnum;
  value: string;
}

export class CatalogApi extends runtime.BaseAPI {

  /**
   * Identifier-first: a GTIN is validated against its GS1 check digit and every length is normalised to 14 digits before lookup, so a UPC-A and its EAN-13 twin resolve to the same product. There is no fuzzy fallback — an identifier we cannot validate returns nothing rather than a guess.
   * Live Crossly offers for a product identifier (barcode, style code, LEGO set…).
   */
  async getCatalogLookupRaw(requestParameters: GetCatalogLookupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCatalogLookupResponse>> {
    if (requestParameters.namespace === null || requestParameters.namespace === undefined) {
      throw new runtime.RequiredError('namespace','Required parameter requestParameters.namespace was null or undefined when calling getCatalogLookup.');
    }

    if (requestParameters.value === null || requestParameters.value === undefined) {
      throw new runtime.RequiredError('value','Required parameter requestParameters.value was null or undefined when calling getCatalogLookup.');
    }

    const queryParameters: any = {};

    if (requestParameters.namespace !== undefined) {
      queryParameters['namespace'] = requestParameters.namespace;
    }

    if (requestParameters.value !== undefined) {
      queryParameters['value'] = requestParameters.value;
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
      path: `/v1/catalog/lookup`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCatalogLookupResponseFromJSON(jsonValue));
  }

  /**
   * Identifier-first: a GTIN is validated against its GS1 check digit and every length is normalised to 14 digits before lookup, so a UPC-A and its EAN-13 twin resolve to the same product. There is no fuzzy fallback — an identifier we cannot validate returns nothing rather than a guess.
   * Live Crossly offers for a product identifier (barcode, style code, LEGO set…).
   */
  async getCatalogLookup(requestParameters: GetCatalogLookupRequest, initOverrides?: RequestInit): Promise<GetCatalogLookupResponse> {
    const response = await this.getCatalogLookupRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetCatalogLookupNamespaceEnum {
  Gtin = 'gtin',
  StyleCode = 'style_code',
  LegoSet = 'lego_set',
  Tcgplayer = 'tcgplayer',
  Discogs = 'discogs',
  Asin = 'asin'
}
