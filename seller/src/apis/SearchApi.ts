import * as runtime from '../runtime.ts';
import {
  GetSearchResponse,
  GetSearchResponseFromJSON,
  GetSearchResponseToJSON,
} from '../models/index.ts';

export interface GetSearchRequest {
  q?: string;
  types?: string;
  limit?: number;
}

export class SearchApi extends runtime.BaseAPI {

  /**
   * Search everything in your business at once: inventory, listings, orders, sales, customers, conversations, offers, shipments and returns. Exact identifiers (SKU, barcode, order number, tracking number, buyer email, marketplace listing id or a pasted listing URL) rank first, then prefixes, then fuzzy title / brand / buyer matches. Operators: sku:, order:, buyer:, tracking:, in:<type>, status:, platform:. Groups your token has no read scope for are left out.
   */
  async getSearchRaw(requestParameters: GetSearchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSearchResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.types !== undefined) {
      queryParameters['types'] = requestParameters.types;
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
      path: `/v1/search`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSearchResponseFromJSON(jsonValue));
  }

  /**
   * Search everything in your business at once: inventory, listings, orders, sales, customers, conversations, offers, shipments and returns. Exact identifiers (SKU, barcode, order number, tracking number, buyer email, marketplace listing id or a pasted listing URL) rank first, then prefixes, then fuzzy title / brand / buyer matches. Operators: sku:, order:, buyer:, tracking:, in:<type>, status:, platform:. Groups your token has no read scope for are left out.
   */
  async getSearch(requestParameters: GetSearchRequest = {}, initOverrides?: RequestInit): Promise<GetSearchResponse> {
    const response = await this.getSearchRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
