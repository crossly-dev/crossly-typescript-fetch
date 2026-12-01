import * as runtime from '../runtime.ts';
import {
  ListScanCapturesResponse,
  ListScanCapturesResponseFromJSON,
  ListScanCapturesResponseToJSON,
  ListScanModelsResponse,
  ListScanModelsResponseFromJSON,
  ListScanModelsResponseToJSON,
} from '../models/index.ts';

export interface ListScanCapturesRequest {
  status?: string;
  limit?: number;
}

export interface ListScanModelsRequest {
  variantIds?: string;
  inventoryItemIds?: string;
}

export class ScanApi extends runtime.BaseAPI {

  /**
   * One row per scan, newest first. `status` is capturing | uploaded | processing | ready | failed | rejected; `rejectReason` says why in the same words the seller was shown. A capture that reports `ready` with no mesh is normal — most items are textured onto a known shape rather than having geometry generated, which is cheaper and looks the same. When an item that WOULD have been generated was not, `generationSkipped` says why: out of monthly allowance, too few distinct angles, or you had already had a model built from this object.
   * Your capture sessions and what they produced.
   */
  async listScanCapturesRaw(requestParameters: ListScanCapturesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListScanCapturesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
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
      path: `/v1/scan/captures`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListScanCapturesResponseFromJSON(jsonValue));
  }

  /**
   * One row per scan, newest first. `status` is capturing | uploaded | processing | ready | failed | rejected; `rejectReason` says why in the same words the seller was shown. A capture that reports `ready` with no mesh is normal — most items are textured onto a known shape rather than having geometry generated, which is cheaper and looks the same. When an item that WOULD have been generated was not, `generationSkipped` says why: out of monthly allowance, too few distinct angles, or you had already had a model built from this object.
   * Your capture sessions and what they produced.
   */
  async listScanCaptures(requestParameters: ListScanCapturesRequest = {}, initOverrides?: RequestInit): Promise<ListScanCapturesResponse> {
    const response = await this.listScanCapturesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ask by CATALOGUE variant (`variantIds`) or by your own inventory rows (`inventoryItemIds`), comma separated, up to 200 of each. At least one is required. Returns only the ones that have a model. The two are different KINDS of answer. A catalogue model belongs to the product and is shared: a hit means your listing gets it with nothing to capture, because somebody else already paid to generate it. An inventory model belongs to one of your rows, because an object with no catalogue identity — a lamp, a one-off — is not a product anyone else can claim. `longestEdgeMm` is present only when a capture MEASURED the item against something of known size; null means the mesh has correct proportions and no real-world scale.
   * Which items already have a 3D model.
   */
  async listScanModelsRaw(requestParameters: ListScanModelsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListScanModelsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.variantIds !== undefined) {
      queryParameters['variantIds'] = requestParameters.variantIds;
    }

    if (requestParameters.inventoryItemIds !== undefined) {
      queryParameters['inventoryItemIds'] = requestParameters.inventoryItemIds;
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
      path: `/v1/scan/models`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListScanModelsResponseFromJSON(jsonValue));
  }

  /**
   * Ask by CATALOGUE variant (`variantIds`) or by your own inventory rows (`inventoryItemIds`), comma separated, up to 200 of each. At least one is required. Returns only the ones that have a model. The two are different KINDS of answer. A catalogue model belongs to the product and is shared: a hit means your listing gets it with nothing to capture, because somebody else already paid to generate it. An inventory model belongs to one of your rows, because an object with no catalogue identity — a lamp, a one-off — is not a product anyone else can claim. `longestEdgeMm` is present only when a capture MEASURED the item against something of known size; null means the mesh has correct proportions and no real-world scale.
   * Which items already have a 3D model.
   */
  async listScanModels(requestParameters: ListScanModelsRequest = {}, initOverrides?: RequestInit): Promise<ListScanModelsResponse> {
    const response = await this.listScanModelsRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
