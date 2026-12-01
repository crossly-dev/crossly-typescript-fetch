import * as runtime from '../runtime.ts';
import {
  CreateToolboxAssetRequest,
  CreateToolboxAssetRequestFromJSON,
  CreateToolboxAssetRequestToJSON,
  CreateToolboxAssetUseRequest,
  CreateToolboxAssetUseRequestFromJSON,
  CreateToolboxAssetUseRequestToJSON,
  CreateToolboxAssetUseResponse,
  CreateToolboxAssetUseResponseFromJSON,
  CreateToolboxAssetUseResponseToJSON,
  CreateToolboxAssetVersionRequest,
  CreateToolboxAssetVersionRequestFromJSON,
  CreateToolboxAssetVersionRequestToJSON,
  CreateWorldMeReceiptRefundResponse,
  CreateWorldMeReceiptRefundResponseFromJSON,
  CreateWorldMeReceiptRefundResponseToJSON,
  DeleteSpatialSceneGrantResponse,
  DeleteSpatialSceneGrantResponseFromJSON,
  DeleteSpatialSceneGrantResponseToJSON,
  GetToolboxAssetRatingResponse,
  GetToolboxAssetRatingResponseFromJSON,
  GetToolboxAssetRatingResponseToJSON,
  GetToolboxAssetResponse,
  GetToolboxAssetResponseFromJSON,
  GetToolboxAssetResponseToJSON,
  GetToolboxPurchaseResponse,
  GetToolboxPurchaseResponseFromJSON,
  GetToolboxPurchaseResponseToJSON,
  ListToolboxAssetsResponse,
  ListToolboxAssetsResponseFromJSON,
  ListToolboxAssetsResponseToJSON,
  ListToolboxLibraryResponse,
  ListToolboxLibraryResponseFromJSON,
  ListToolboxLibraryResponseToJSON,
  ListToolboxMineResponse,
  ListToolboxMineResponseFromJSON,
  ListToolboxMineResponseToJSON,
  ListToolboxSalesResponse,
  ListToolboxSalesResponseFromJSON,
  ListToolboxSalesResponseToJSON,
  ReasonRequest2,
  ReasonRequest2FromJSON,
  ReasonRequest2ToJSON,
  ToolboxAssetResponse,
  ToolboxAssetResponseFromJSON,
  ToolboxAssetResponseToJSON,
  UpdateToolboxAssetRatingMineRequest,
  UpdateToolboxAssetRatingMineRequestFromJSON,
  UpdateToolboxAssetRatingMineRequestToJSON,
  UpdateToolboxAssetRatingMineResponse,
  UpdateToolboxAssetRatingMineResponseFromJSON,
  UpdateToolboxAssetRatingMineResponseToJSON,
  UpdateToolboxAssetRequest,
  UpdateToolboxAssetRequestFromJSON,
  UpdateToolboxAssetRequestToJSON,
} from '../models/index.ts';

export interface CreateToolboxAssetOperationRequest {
  createToolboxAssetRequest?: CreateToolboxAssetRequest;
}

export interface CreateToolboxAssetPurchaseRequest {
  assetId: string;
}

export interface CreateToolboxAssetRetireRequest {
  assetId: string;
}

export interface CreateToolboxAssetUseOperationRequest {
  assetId: string;
  createToolboxAssetUseRequest?: CreateToolboxAssetUseRequest;
}

export interface CreateToolboxAssetVersionOperationRequest {
  assetId: string;
  createToolboxAssetVersionRequest?: CreateToolboxAssetVersionRequest;
}

export interface CreateToolboxPurchaseRefundRequest {
  purchaseId: string;
  reasonRequest2?: ReasonRequest2;
}

export interface DeleteToolboxAssetRatingMineRequest {
  assetId: string;
}

export interface GetToolboxAssetRequest {
  assetId: string;
}

export interface GetToolboxAssetRatingRequest {
  assetId: string;
}

export interface GetToolboxPurchaseRequest {
  purchaseId: string;
}

export interface ListToolboxAssetsRequest {
  q?: string;
  kind?: ListToolboxAssetsKindEnum;
  price?: ListToolboxAssetsPriceEnum;
  sort?: ListToolboxAssetsSortEnum;
  minRating?: number;
  cursor?: string;
  limit?: number;
}

export interface ListToolboxSalesRequest {
  cursor?: string;
  limit?: number;
}

export interface UpdateToolboxAssetOperationRequest {
  assetId: string;
  updateToolboxAssetRequest?: UpdateToolboxAssetRequest;
}

export interface UpdateToolboxAssetRatingMineOperationRequest {
  assetId: string;
  updateToolboxAssetRatingMineRequest?: UpdateToolboxAssetRatingMineRequest;
}

export class ToolboxApi extends runtime.BaseAPI {

  /**
   * Publish an asset (place nodes). Scanned (lint, text, credits, uploads) then reviewed. Free by default; paid needs Pro and a verified identity.
   */
  async createToolboxAssetRaw(requestParameters: CreateToolboxAssetOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ToolboxAssetResponse>> {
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
      path: `/v1/toolbox/assets`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateToolboxAssetRequestToJSON(requestParameters.createToolboxAssetRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ToolboxAssetResponseFromJSON(jsonValue));
  }

  /**
   * Publish an asset (place nodes). Scanned (lint, text, credits, uploads) then reviewed. Free by default; paid needs Pro and a verified identity.
   */
  async createToolboxAsset(requestParameters: CreateToolboxAssetOperationRequest = {}, initOverrides?: RequestInit): Promise<ToolboxAssetResponse> {
    const response = await this.createToolboxAssetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open a Crossly checkout for a paid asset. Nothing is charged here: a person pays at checkoutUrl. The author earns 80% of net; the licence is use in your own experiences.
   */
  async createToolboxAssetPurchaseRaw(requestParameters: CreateToolboxAssetPurchaseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetToolboxPurchaseResponse>> {
    if (requestParameters.assetId === null || requestParameters.assetId === undefined) {
      throw new runtime.RequiredError('assetId','Required parameter requestParameters.assetId was null or undefined when calling createToolboxAssetPurchase.');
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
      path: `/v1/toolbox/assets/{assetId}/purchase`.replace(`{${"assetId"}}`, encodeURIComponent(String(requestParameters.assetId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetToolboxPurchaseResponseFromJSON(jsonValue));
  }

  /**
   * Open a Crossly checkout for a paid asset. Nothing is charged here: a person pays at checkoutUrl. The author earns 80% of net; the licence is use in your own experiences.
   */
  async createToolboxAssetPurchase(requestParameters: CreateToolboxAssetPurchaseRequest, initOverrides?: RequestInit): Promise<GetToolboxPurchaseResponse> {
    const response = await this.createToolboxAssetPurchaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take an asset off the store for good. Licences already sold keep working.
   */
  async createToolboxAssetRetireRaw(requestParameters: CreateToolboxAssetRetireRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ToolboxAssetResponse>> {
    if (requestParameters.assetId === null || requestParameters.assetId === undefined) {
      throw new runtime.RequiredError('assetId','Required parameter requestParameters.assetId was null or undefined when calling createToolboxAssetRetire.');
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
      path: `/v1/toolbox/assets/{assetId}/retire`.replace(`{${"assetId"}}`, encodeURIComponent(String(requestParameters.assetId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ToolboxAssetResponseFromJSON(jsonValue));
  }

  /**
   * Take an asset off the store for good. Licences already sold keep working.
   */
  async createToolboxAssetRetire(requestParameters: CreateToolboxAssetRetireRequest, initOverrides?: RequestInit): Promise<ToolboxAssetResponse> {
    const response = await this.createToolboxAssetRetireRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Get the asset\'s nodes stamped with its id for a place you can edit; insert:true also inserts them into the place\'s live session. Paid assets need the experience owner\'s licence.
   */
  async createToolboxAssetUseRaw(requestParameters: CreateToolboxAssetUseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateToolboxAssetUseResponse>> {
    if (requestParameters.assetId === null || requestParameters.assetId === undefined) {
      throw new runtime.RequiredError('assetId','Required parameter requestParameters.assetId was null or undefined when calling createToolboxAssetUse.');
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
      path: `/v1/toolbox/assets/{assetId}/use`.replace(`{${"assetId"}}`, encodeURIComponent(String(requestParameters.assetId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateToolboxAssetUseRequestToJSON(requestParameters.createToolboxAssetUseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateToolboxAssetUseResponseFromJSON(jsonValue));
  }

  /**
   * Get the asset\'s nodes stamped with its id for a place you can edit; insert:true also inserts them into the place\'s live session. Paid assets need the experience owner\'s licence.
   */
  async createToolboxAssetUse(requestParameters: CreateToolboxAssetUseOperationRequest, initOverrides?: RequestInit): Promise<CreateToolboxAssetUseResponse> {
    const response = await this.createToolboxAssetUseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A new version (reviewed); the live one keeps serving until it is approved.
   */
  async createToolboxAssetVersionRaw(requestParameters: CreateToolboxAssetVersionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ToolboxAssetResponse>> {
    if (requestParameters.assetId === null || requestParameters.assetId === undefined) {
      throw new runtime.RequiredError('assetId','Required parameter requestParameters.assetId was null or undefined when calling createToolboxAssetVersion.');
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
      path: `/v1/toolbox/assets/{assetId}/versions`.replace(`{${"assetId"}}`, encodeURIComponent(String(requestParameters.assetId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateToolboxAssetVersionRequestToJSON(requestParameters.createToolboxAssetVersionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ToolboxAssetResponseFromJSON(jsonValue));
  }

  /**
   * A new version (reviewed); the live one keeps serving until it is approved.
   */
  async createToolboxAssetVersion(requestParameters: CreateToolboxAssetVersionOperationRequest, initOverrides?: RequestInit): Promise<ToolboxAssetResponse> {
    const response = await this.createToolboxAssetVersionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Refund a licence within 14 days while no published version of yours uses the asset. Ends the licence; the author\'s share is reversed.
   */
  async createToolboxPurchaseRefundRaw(requestParameters: CreateToolboxPurchaseRefundRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldMeReceiptRefundResponse>> {
    if (requestParameters.purchaseId === null || requestParameters.purchaseId === undefined) {
      throw new runtime.RequiredError('purchaseId','Required parameter requestParameters.purchaseId was null or undefined when calling createToolboxPurchaseRefund.');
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
      path: `/v1/toolbox/purchases/{purchaseId}/refund`.replace(`{${"purchaseId"}}`, encodeURIComponent(String(requestParameters.purchaseId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: ReasonRequest2ToJSON(requestParameters.reasonRequest2),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldMeReceiptRefundResponseFromJSON(jsonValue));
  }

  /**
   * Refund a licence within 14 days while no published version of yours uses the asset. Ends the licence; the author\'s share is reversed.
   */
  async createToolboxPurchaseRefund(requestParameters: CreateToolboxPurchaseRefundRequest, initOverrides?: RequestInit): Promise<CreateWorldMeReceiptRefundResponse> {
    const response = await this.createToolboxPurchaseRefundRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove your rating of an asset.
   */
  async deleteToolboxAssetRatingMineRaw(requestParameters: DeleteToolboxAssetRatingMineRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.assetId === null || requestParameters.assetId === undefined) {
      throw new runtime.RequiredError('assetId','Required parameter requestParameters.assetId was null or undefined when calling deleteToolboxAssetRatingMine.');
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
      path: `/v1/toolbox/assets/{assetId}/ratings/mine`.replace(`{${"assetId"}}`, encodeURIComponent(String(requestParameters.assetId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Remove your rating of an asset.
   */
  async deleteToolboxAssetRatingMine(requestParameters: DeleteToolboxAssetRatingMineRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteToolboxAssetRatingMineRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One asset: versions, credits (assets it includes), licence, contents, your purchase.
   */
  async getToolboxAssetRaw(requestParameters: GetToolboxAssetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetToolboxAssetResponse>> {
    if (requestParameters.assetId === null || requestParameters.assetId === undefined) {
      throw new runtime.RequiredError('assetId','Required parameter requestParameters.assetId was null or undefined when calling getToolboxAsset.');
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
      path: `/v1/toolbox/assets/{assetId}`.replace(`{${"assetId"}}`, encodeURIComponent(String(requestParameters.assetId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetToolboxAssetResponseFromJSON(jsonValue));
  }

  /**
   * One asset: versions, credits (assets it includes), licence, contents, your purchase.
   */
  async getToolboxAsset(requestParameters: GetToolboxAssetRequest, initOverrides?: RequestInit): Promise<GetToolboxAssetResponse> {
    const response = await this.getToolboxAssetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ratings of an asset: average stars, breakdown, recent reviews, yours, and whether you may rate it.
   */
  async getToolboxAssetRatingRaw(requestParameters: GetToolboxAssetRatingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetToolboxAssetRatingResponse>> {
    if (requestParameters.assetId === null || requestParameters.assetId === undefined) {
      throw new runtime.RequiredError('assetId','Required parameter requestParameters.assetId was null or undefined when calling getToolboxAssetRating.');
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
      path: `/v1/toolbox/assets/{assetId}/ratings`.replace(`{${"assetId"}}`, encodeURIComponent(String(requestParameters.assetId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetToolboxAssetRatingResponseFromJSON(jsonValue));
  }

  /**
   * Ratings of an asset: average stars, breakdown, recent reviews, yours, and whether you may rate it.
   */
  async getToolboxAssetRating(requestParameters: GetToolboxAssetRatingRequest, initOverrides?: RequestInit): Promise<GetToolboxAssetRatingResponse> {
    const response = await this.getToolboxAssetRatingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A purchase: status, price, tax, refundable until.
   */
  async getToolboxPurchaseRaw(requestParameters: GetToolboxPurchaseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetToolboxPurchaseResponse>> {
    if (requestParameters.purchaseId === null || requestParameters.purchaseId === undefined) {
      throw new runtime.RequiredError('purchaseId','Required parameter requestParameters.purchaseId was null or undefined when calling getToolboxPurchase.');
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
      path: `/v1/toolbox/purchases/{purchaseId}`.replace(`{${"purchaseId"}}`, encodeURIComponent(String(requestParameters.purchaseId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetToolboxPurchaseResponseFromJSON(jsonValue));
  }

  /**
   * A purchase: status, price, tax, refundable until.
   */
  async getToolboxPurchase(requestParameters: GetToolboxPurchaseRequest, initOverrides?: RequestInit): Promise<GetToolboxPurchaseResponse> {
    const response = await this.getToolboxPurchaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Search the Toolbox: models, scripts, sounds, images, packages. Free and paid; `owned` says whether you may insert it now.
   */
  async listToolboxAssetsRaw(requestParameters: ListToolboxAssetsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListToolboxAssetsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
    }

    if (requestParameters.price !== undefined) {
      queryParameters['price'] = requestParameters.price;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    if (requestParameters.minRating !== undefined) {
      queryParameters['minRating'] = requestParameters.minRating;
    }

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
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
      path: `/v1/toolbox/assets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListToolboxAssetsResponseFromJSON(jsonValue));
  }

  /**
   * Search the Toolbox: models, scripts, sounds, images, packages. Free and paid; `owned` says whether you may insert it now.
   */
  async listToolboxAssets(requestParameters: ListToolboxAssetsRequest = {}, initOverrides?: RequestInit): Promise<ListToolboxAssetsResponse> {
    const response = await this.listToolboxAssetsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Assets you may insert: licences you bought, your own, free ones you used.
   */
  async listToolboxLibraryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListToolboxLibraryResponse>> {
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
      path: `/v1/toolbox/library`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListToolboxLibraryResponseFromJSON(jsonValue));
  }

  /**
   * Assets you may insert: licences you bought, your own, free ones you used.
   */
  async listToolboxLibrary(initOverrides?: RequestInit): Promise<ListToolboxLibraryResponse> {
    const response = await this.listToolboxLibraryRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your published assets: review state, reviewer note, what each earned you.
   */
  async listToolboxMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListToolboxMineResponse>> {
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
      path: `/v1/toolbox/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListToolboxMineResponseFromJSON(jsonValue));
  }

  /**
   * Your published assets: review state, reviewer note, what each earned you.
   */
  async listToolboxMine(initOverrides?: RequestInit): Promise<ListToolboxMineResponse> {
    const response = await this.listToolboxMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your Toolbox sales: gross, net, your 80% share after refunds. Never who bought.
   */
  async listToolboxSalesRaw(requestParameters: ListToolboxSalesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListToolboxSalesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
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
      path: `/v1/toolbox/sales`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListToolboxSalesResponseFromJSON(jsonValue));
  }

  /**
   * Your Toolbox sales: gross, net, your 80% share after refunds. Never who bought.
   */
  async listToolboxSales(requestParameters: ListToolboxSalesRequest = {}, initOverrides?: RequestInit): Promise<ListToolboxSalesResponse> {
    const response = await this.listToolboxSalesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit name, description, tags, thumbnail or price.
   */
  async updateToolboxAssetRaw(requestParameters: UpdateToolboxAssetOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ToolboxAssetResponse>> {
    if (requestParameters.assetId === null || requestParameters.assetId === undefined) {
      throw new runtime.RequiredError('assetId','Required parameter requestParameters.assetId was null or undefined when calling updateToolboxAsset.');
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
      path: `/v1/toolbox/assets/{assetId}`.replace(`{${"assetId"}}`, encodeURIComponent(String(requestParameters.assetId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateToolboxAssetRequestToJSON(requestParameters.updateToolboxAssetRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ToolboxAssetResponseFromJSON(jsonValue));
  }

  /**
   * Edit name, description, tags, thumbnail or price.
   */
  async updateToolboxAsset(requestParameters: UpdateToolboxAssetOperationRequest, initOverrides?: RequestInit): Promise<ToolboxAssetResponse> {
    const response = await this.updateToolboxAssetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rate an asset you bought or installed: 1–5 stars and an optional review (1000 characters). Not your own.
   */
  async updateToolboxAssetRatingMineRaw(requestParameters: UpdateToolboxAssetRatingMineOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateToolboxAssetRatingMineResponse>> {
    if (requestParameters.assetId === null || requestParameters.assetId === undefined) {
      throw new runtime.RequiredError('assetId','Required parameter requestParameters.assetId was null or undefined when calling updateToolboxAssetRatingMine.');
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
      path: `/v1/toolbox/assets/{assetId}/ratings/mine`.replace(`{${"assetId"}}`, encodeURIComponent(String(requestParameters.assetId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateToolboxAssetRatingMineRequestToJSON(requestParameters.updateToolboxAssetRatingMineRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateToolboxAssetRatingMineResponseFromJSON(jsonValue));
  }

  /**
   * Rate an asset you bought or installed: 1–5 stars and an optional review (1000 characters). Not your own.
   */
  async updateToolboxAssetRatingMine(requestParameters: UpdateToolboxAssetRatingMineOperationRequest, initOverrides?: RequestInit): Promise<UpdateToolboxAssetRatingMineResponse> {
    const response = await this.updateToolboxAssetRatingMineRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListToolboxAssetsKindEnum {
  Package = 'package',
  Image = 'image',
  Model = 'model',
  Script = 'script',
  Sound = 'sound',
  Animation = 'animation',
  Plugin = 'plugin'
}
export enum ListToolboxAssetsPriceEnum {
  Free = 'free',
  All = 'all',
  Paid = 'paid'
}
export enum ListToolboxAssetsSortEnum {
  Price = 'price',
  New = 'new',
  TopRated = 'top_rated',
  Popular = 'popular'
}
