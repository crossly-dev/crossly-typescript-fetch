import * as runtime from '../runtime.ts';
import {
  GetNeighbourhoodResponse,
  GetNeighbourhoodResponseFromJSON,
  GetNeighbourhoodResponseToJSON,
  ListNeighbourhoodsResponse,
  ListNeighbourhoodsResponseFromJSON,
  ListNeighbourhoodsResponseToJSON,
} from '../models/index.ts';

export interface GetNeighbourhoodRequest {
  slug: GetNeighbourhoodSlugEnum;
}

export class NeighbourhoodsApi extends runtime.BaseAPI {

  /**
   * One neighbourhood street by slug.
   */
  async getNeighbourhoodRaw(requestParameters: GetNeighbourhoodRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetNeighbourhoodResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getNeighbourhood.');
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
      path: `/v1/neighbourhoods/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetNeighbourhoodResponseFromJSON(jsonValue));
  }

  /**
   * One neighbourhood street by slug.
   */
  async getNeighbourhood(requestParameters: GetNeighbourhoodRequest, initOverrides?: RequestInit): Promise<GetNeighbourhoodResponse> {
    const response = await this.getNeighbourhoodRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every neighbourhood street (Sneaker Row, Card District, Vintage Alley, Vinyl Lane): open or \"opening soon\" (6 shops + open stalls, or a live street event), shops, stalls today, the next street event and its /c/<slug> URL.
   */
  async listNeighbourhoodsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListNeighbourhoodsResponse>> {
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
      path: `/v1/neighbourhoods`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListNeighbourhoodsResponseFromJSON(jsonValue));
  }

  /**
   * Every neighbourhood street (Sneaker Row, Card District, Vintage Alley, Vinyl Lane): open or \"opening soon\" (6 shops + open stalls, or a live street event), shops, stalls today, the next street event and its /c/<slug> URL.
   */
  async listNeighbourhoods(initOverrides?: RequestInit): Promise<ListNeighbourhoodsResponse> {
    const response = await this.listNeighbourhoodsRaw(initOverrides);
    return await response.value();
  }

}

export enum GetNeighbourhoodSlugEnum {
  SneakerRow = 'sneaker-row',
  CardDistrict = 'card-district',
  VintageAlley = 'vintage-alley',
  VinylLane = 'vinyl-lane'
}
