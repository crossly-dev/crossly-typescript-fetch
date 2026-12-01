import * as runtime from '../runtime.ts';
import {
  CreateCosmDesignerChainAutoUnlockRequest,
  CreateCosmDesignerChainAutoUnlockRequestFromJSON,
  CreateCosmDesignerChainAutoUnlockRequestToJSON,
  CreateCosmDesignerChainAutoUnlockResponse,
  CreateCosmDesignerChainAutoUnlockResponseFromJSON,
  CreateCosmDesignerChainAutoUnlockResponseToJSON,
  CreateCosmDesignerChainUnlockRequest,
  CreateCosmDesignerChainUnlockRequestFromJSON,
  CreateCosmDesignerChainUnlockRequestToJSON,
  CreateCosmDesignerChainUnlockResponse,
  CreateCosmDesignerChainUnlockResponseFromJSON,
  CreateCosmDesignerChainUnlockResponseToJSON,
  CreateCosmDesignerMaterialiseConfirmRequest,
  CreateCosmDesignerMaterialiseConfirmRequestFromJSON,
  CreateCosmDesignerMaterialiseConfirmRequestToJSON,
  CreateCosmDesignerMaterialiseConfirmResponse,
  CreateCosmDesignerMaterialiseConfirmResponseFromJSON,
  CreateCosmDesignerMaterialiseConfirmResponseToJSON,
  CreateCosmDesignerMaterialiseReleaseRequest,
  CreateCosmDesignerMaterialiseReleaseRequestFromJSON,
  CreateCosmDesignerMaterialiseReleaseRequestToJSON,
  CreateCosmDesignerMaterialiseRequest,
  CreateCosmDesignerMaterialiseRequestFromJSON,
  CreateCosmDesignerMaterialiseRequestToJSON,
  CreateCosmDesignerMaterialiseResponse,
  CreateCosmDesignerMaterialiseResponseFromJSON,
  CreateCosmDesignerMaterialiseResponseToJSON,
  CreateCosmDesignerSubmitForReviewResponse,
  CreateCosmDesignerSubmitForReviewResponseFromJSON,
  CreateCosmDesignerSubmitForReviewResponseToJSON,
  CreateCosmDesignerTermRequest,
  CreateCosmDesignerTermRequestFromJSON,
  CreateCosmDesignerTermRequestToJSON,
  CreateCosmDesignerTermResponse,
  CreateCosmDesignerTermResponseFromJSON,
  CreateCosmDesignerTermResponseToJSON,
  CreateWorldJobShiftReleaseResponse,
  CreateWorldJobShiftReleaseResponseFromJSON,
  CreateWorldJobShiftReleaseResponseToJSON,
  GetCosmDesignerCopyStateResponse,
  GetCosmDesignerCopyStateResponseFromJSON,
  GetCosmDesignerCopyStateResponseToJSON,
  GetCosmDesignerEarningResponse,
  GetCosmDesignerEarningResponseFromJSON,
  GetCosmDesignerEarningResponseToJSON,
  GetCosmDesignerTermResponse,
  GetCosmDesignerTermResponseFromJSON,
  GetCosmDesignerTermResponseToJSON,
  GetListingVariationGroupResponse,
  GetListingVariationGroupResponseFromJSON,
  GetListingVariationGroupResponseToJSON,
  GetMarketMetalSpotHistoryResponse,
  GetMarketMetalSpotHistoryResponseFromJSON,
  GetMarketMetalSpotHistoryResponseToJSON,
  GetMarketProductRelatedResponse,
  GetMarketProductRelatedResponseFromJSON,
  GetMarketProductRelatedResponseToJSON,
  GetMarketProductResponse,
  GetMarketProductResponseFromJSON,
  GetMarketProductResponseToJSON,
  GetMarketScrapQuoteResponse,
  GetMarketScrapQuoteResponseFromJSON,
  GetMarketScrapQuoteResponseToJSON,
  GetMarketVariantBookResponse,
  GetMarketVariantBookResponseFromJSON,
  GetMarketVariantBookResponseToJSON,
  GetVariationGroupPublishPlanResponse,
  GetVariationGroupPublishPlanResponseFromJSON,
  GetVariationGroupPublishPlanResponseToJSON,
  ListMarketBullionResponse,
  ListMarketBullionResponseFromJSON,
  ListMarketBullionResponseToJSON,
  ListMarketGradersResponse,
  ListMarketGradersResponseFromJSON,
  ListMarketGradersResponseToJSON,
  ListMarketMetalSpotResponse,
  ListMarketMetalSpotResponseFromJSON,
  ListMarketMetalSpotResponseToJSON,
  ListMarketProductsResponse,
  ListMarketProductsResponseFromJSON,
  ListMarketProductsResponseToJSON,
  ListMarketVariantTiersResponse,
  ListMarketVariantTiersResponseFromJSON,
  ListMarketVariantTiersResponseToJSON,
  ListVariationGroupsItem,
  ListVariationGroupsItemFromJSON,
  ListVariationGroupsItemToJSON,
  ListVariationGroupsResponse,
  ListVariationGroupsResponseFromJSON,
  ListVariationGroupsResponseToJSON,
} from '../models/index.ts';

export interface CreateCosmDesignerChainAutoUnlockOperationRequest {
  createCosmDesignerChainAutoUnlockRequest: CreateCosmDesignerChainAutoUnlockRequest;
}

export interface CreateCosmDesignerChainUnlockOperationRequest {
  createCosmDesignerChainUnlockRequest: CreateCosmDesignerChainUnlockRequest;
}

export interface CreateCosmDesignerMaterialiseOperationRequest {
  createCosmDesignerMaterialiseRequest: CreateCosmDesignerMaterialiseRequest;
}

export interface CreateCosmDesignerMaterialiseConfirmOperationRequest {
  createCosmDesignerMaterialiseConfirmRequest: CreateCosmDesignerMaterialiseConfirmRequest;
}

export interface CreateCosmDesignerMaterialiseReleaseOperationRequest {
  createCosmDesignerMaterialiseReleaseRequest: CreateCosmDesignerMaterialiseReleaseRequest;
}

export interface CreateCosmDesignerSubmitForReviewRequest {
  createCosmDesignerChainUnlockRequest: CreateCosmDesignerChainUnlockRequest;
}

export interface CreateCosmDesignerTermOperationRequest {
  createCosmDesignerTermRequest: CreateCosmDesignerTermRequest;
}

export interface GetCosmDesignerCopyStateRequest {
  ownershipId: string;
}

export interface GetCosmDesignerEarningRequest {
  subjectId: string;
}

export interface GetCosmDesignerTermRequest {
  cosmeticId: string;
}

export interface GetListingVariationGroupRequest {
  id: string;
}

export interface GetMarketProductRequest {
  id: string;
}

export interface GetMarketProductRelatedRequest {
  id: string;
}

export interface GetMarketVariantBookRequest {
  id: string;
}

export interface GetVariationGroupRequest {
  id: string;
}

export interface GetVariationGroupPublishPlanRequest {
  id: string;
}

export interface ListMarketVariantTiersRequest {
  id: string;
}

export class DefaultApi extends runtime.BaseAPI {

  /**
   * Opt a design in or out of the free chain unlock a popular limited design earns (on by default). Designer-only. Answers the popularity of the design toward the bar.
   */
  async createCosmDesignerChainAutoUnlockRaw(requestParameters: CreateCosmDesignerChainAutoUnlockOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmDesignerChainAutoUnlockResponse>> {
    if (requestParameters.createCosmDesignerChainAutoUnlockRequest === null || requestParameters.createCosmDesignerChainAutoUnlockRequest === undefined) {
      throw new runtime.RequiredError('createCosmDesignerChainAutoUnlockRequest','Required parameter requestParameters.createCosmDesignerChainAutoUnlockRequest was null or undefined when calling createCosmDesignerChainAutoUnlock.');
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
      path: `/v1/cosm/designer/chain-auto-unlock`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmDesignerChainAutoUnlockRequestToJSON(requestParameters.createCosmDesignerChainAutoUnlockRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmDesignerChainAutoUnlockResponseFromJSON(jsonValue));
  }

  /**
   * Opt a design in or out of the free chain unlock a popular limited design earns (on by default). Designer-only. Answers the popularity of the design toward the bar.
   */
  async createCosmDesignerChainAutoUnlock(requestParameters: CreateCosmDesignerChainAutoUnlockOperationRequest, initOverrides?: RequestInit): Promise<CreateCosmDesignerChainAutoUnlockResponse> {
    const response = await this.createCosmDesignerChainAutoUnlockRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Burn COSM to make a design mintable on chain. Designer-only and idempotent: paying twice is impossible, and a second call returns the existing unlock without charging. The fee is DESTROYED rather than collected. Limited editions only. Once unlocked, any holder may take their own copy on chain.
   */
  async createCosmDesignerChainUnlockRaw(requestParameters: CreateCosmDesignerChainUnlockOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmDesignerChainUnlockResponse>> {
    if (requestParameters.createCosmDesignerChainUnlockRequest === null || requestParameters.createCosmDesignerChainUnlockRequest === undefined) {
      throw new runtime.RequiredError('createCosmDesignerChainUnlockRequest','Required parameter requestParameters.createCosmDesignerChainUnlockRequest was null or undefined when calling createCosmDesignerChainUnlock.');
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
      path: `/v1/cosm/designer/chain-unlock`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmDesignerChainUnlockRequestToJSON(requestParameters.createCosmDesignerChainUnlockRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmDesignerChainUnlockResponseFromJSON(jsonValue));
  }

  /**
   * Burn COSM to make a design mintable on chain. Designer-only and idempotent: paying twice is impossible, and a second call returns the existing unlock without charging. The fee is DESTROYED rather than collected. Limited editions only. Once unlocked, any holder may take their own copy on chain.
   */
  async createCosmDesignerChainUnlock(requestParameters: CreateCosmDesignerChainUnlockOperationRequest, initOverrides?: RequestInit): Promise<CreateCosmDesignerChainUnlockResponse> {
    const response = await this.createCosmDesignerChainUnlockRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Lock a copy and return an UNSIGNED Metaplex Core mint for the holder to sign. One call: it resolves the designer royalty, locks the copy, publishes immutable content-addressed metadata and builds the transaction — so a lock is never taken without a transaction to go with it, and a failure after the lock releases it. Does NOT void the copy; call confirm once the chain reaches FINALIZED commitment. Every royalty recipient needs a connected wallet first, and the designer must have unlocked the design.
   */
  async createCosmDesignerMaterialiseRaw(requestParameters: CreateCosmDesignerMaterialiseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmDesignerMaterialiseResponse>> {
    if (requestParameters.createCosmDesignerMaterialiseRequest === null || requestParameters.createCosmDesignerMaterialiseRequest === undefined) {
      throw new runtime.RequiredError('createCosmDesignerMaterialiseRequest','Required parameter requestParameters.createCosmDesignerMaterialiseRequest was null or undefined when calling createCosmDesignerMaterialise.');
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
      path: `/v1/cosm/designer/materialise`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmDesignerMaterialiseRequestToJSON(requestParameters.createCosmDesignerMaterialiseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmDesignerMaterialiseResponseFromJSON(jsonValue));
  }

  /**
   * Lock a copy and return an UNSIGNED Metaplex Core mint for the holder to sign. One call: it resolves the designer royalty, locks the copy, publishes immutable content-addressed metadata and builds the transaction — so a lock is never taken without a transaction to go with it, and a failure after the lock releases it. Does NOT void the copy; call confirm once the chain reaches FINALIZED commitment. Every royalty recipient needs a connected wallet first, and the designer must have unlocked the design.
   */
  async createCosmDesignerMaterialise(requestParameters: CreateCosmDesignerMaterialiseOperationRequest, initOverrides?: RequestInit): Promise<CreateCosmDesignerMaterialiseResponse> {
    const response = await this.createCosmDesignerMaterialiseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Record a confirmed mint and void the in-world copy, in one transaction. The caller MUST have verified the transaction at finalized commitment first — an NFT recorded against a transaction that never landed cannot be recalled, and the copy it voided is gone. Idempotent on an already-confirmed request.
   */
  async createCosmDesignerMaterialiseConfirmRaw(requestParameters: CreateCosmDesignerMaterialiseConfirmOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmDesignerMaterialiseConfirmResponse>> {
    if (requestParameters.createCosmDesignerMaterialiseConfirmRequest === null || requestParameters.createCosmDesignerMaterialiseConfirmRequest === undefined) {
      throw new runtime.RequiredError('createCosmDesignerMaterialiseConfirmRequest','Required parameter requestParameters.createCosmDesignerMaterialiseConfirmRequest was null or undefined when calling createCosmDesignerMaterialiseConfirm.');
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
      path: `/v1/cosm/designer/materialise/confirm`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmDesignerMaterialiseConfirmRequestToJSON(requestParameters.createCosmDesignerMaterialiseConfirmRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmDesignerMaterialiseConfirmResponseFromJSON(jsonValue));
  }

  /**
   * Record a confirmed mint and void the in-world copy, in one transaction. The caller MUST have verified the transaction at finalized commitment first — an NFT recorded against a transaction that never landed cannot be recalled, and the copy it voided is gone. Idempotent on an already-confirmed request.
   */
  async createCosmDesignerMaterialiseConfirm(requestParameters: CreateCosmDesignerMaterialiseConfirmOperationRequest, initOverrides?: RequestInit): Promise<CreateCosmDesignerMaterialiseConfirmResponse> {
    const response = await this.createCosmDesignerMaterialiseConfirmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Release a mint lock that was never signed. The ordinary outcome of somebody closing a wallet prompt, and it leaves the copy exactly as it was. Refuses a request that has already minted, because releasing one would unlock a copy that is on chain.
   */
  async createCosmDesignerMaterialiseReleaseRaw(requestParameters: CreateCosmDesignerMaterialiseReleaseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldJobShiftReleaseResponse>> {
    if (requestParameters.createCosmDesignerMaterialiseReleaseRequest === null || requestParameters.createCosmDesignerMaterialiseReleaseRequest === undefined) {
      throw new runtime.RequiredError('createCosmDesignerMaterialiseReleaseRequest','Required parameter requestParameters.createCosmDesignerMaterialiseReleaseRequest was null or undefined when calling createCosmDesignerMaterialiseRelease.');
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
      path: `/v1/cosm/designer/materialise/release`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmDesignerMaterialiseReleaseRequestToJSON(requestParameters.createCosmDesignerMaterialiseReleaseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldJobShiftReleaseResponseFromJSON(jsonValue));
  }

  /**
   * Release a mint lock that was never signed. The ordinary outcome of somebody closing a wallet prompt, and it leaves the copy exactly as it was. Refuses a request that has already minted, because releasing one would unlock a copy that is on chain.
   */
  async createCosmDesignerMaterialiseRelease(requestParameters: CreateCosmDesignerMaterialiseReleaseOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldJobShiftReleaseResponse> {
    const response = await this.createCosmDesignerMaterialiseReleaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Submit a user-authored design for moderation. Designer-only, and refuses a design with no preview image HERE rather than at approval so the designer learns what is missing while they can still fix it. Submitting twice returns the existing pending review instead of queueing a second one — a moderator facing two reviews of one piece does not know which they are deciding. A design already on sale is refused.
   */
  async createCosmDesignerSubmitForReviewRaw(requestParameters: CreateCosmDesignerSubmitForReviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmDesignerSubmitForReviewResponse>> {
    if (requestParameters.createCosmDesignerChainUnlockRequest === null || requestParameters.createCosmDesignerChainUnlockRequest === undefined) {
      throw new runtime.RequiredError('createCosmDesignerChainUnlockRequest','Required parameter requestParameters.createCosmDesignerChainUnlockRequest was null or undefined when calling createCosmDesignerSubmitForReview.');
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
      path: `/v1/cosm/designer/submit-for-review`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmDesignerChainUnlockRequestToJSON(requestParameters.createCosmDesignerChainUnlockRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmDesignerSubmitForReviewResponseFromJSON(jsonValue));
  }

  /**
   * Submit a user-authored design for moderation. Designer-only, and refuses a design with no preview image HERE rather than at approval so the designer learns what is missing while they can still fix it. Submitting twice returns the existing pending review instead of queueing a second one — a moderator facing two reviews of one piece does not know which they are deciding. A design already on sale is refused.
   */
  async createCosmDesignerSubmitForReview(requestParameters: CreateCosmDesignerSubmitForReviewRequest, initOverrides?: RequestInit): Promise<CreateCosmDesignerSubmitForReviewResponse> {
    const response = await this.createCosmDesignerSubmitForReviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish terms for a design. Never edits: every change is a new version, and a copy sold under an earlier one keeps those terms forever. Only the designer may call it. Collaborator shares are of the ROYALTY rather than the sale price and may total at most 100%, with the remainder staying with the designer; a total above 100% is refused rather than scaled down.
   */
  async createCosmDesignerTermRaw(requestParameters: CreateCosmDesignerTermOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmDesignerTermResponse>> {
    if (requestParameters.createCosmDesignerTermRequest === null || requestParameters.createCosmDesignerTermRequest === undefined) {
      throw new runtime.RequiredError('createCosmDesignerTermRequest','Required parameter requestParameters.createCosmDesignerTermRequest was null or undefined when calling createCosmDesignerTerm.');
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
      path: `/v1/cosm/designer/terms`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmDesignerTermRequestToJSON(requestParameters.createCosmDesignerTermRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmDesignerTermResponseFromJSON(jsonValue));
  }

  /**
   * Publish terms for a design. Never edits: every change is a new version, and a copy sold under an earlier one keeps those terms forever. Only the designer may call it. Collaborator shares are of the ROYALTY rather than the sale price and may total at most 100%, with the remainder staying with the designer; a total above 100% is refused rather than scaled down.
   */
  async createCosmDesignerTerm(requestParameters: CreateCosmDesignerTermOperationRequest, initOverrides?: RequestInit): Promise<CreateCosmDesignerTermResponse> {
    const response = await this.createCosmDesignerTermRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Where a copy currently is: held (in-world, wearable, listable for COSM), minting (locked while a mint is in flight) or materialised (an NFT in the holder wallet). A copy is in exactly one of these, never two.
   */
  async getCosmDesignerCopyStateRaw(requestParameters: GetCosmDesignerCopyStateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCosmDesignerCopyStateResponse>> {
    if (requestParameters.ownershipId === null || requestParameters.ownershipId === undefined) {
      throw new runtime.RequiredError('ownershipId','Required parameter requestParameters.ownershipId was null or undefined when calling getCosmDesignerCopyState.');
    }

    const queryParameters: any = {};

    if (requestParameters.ownershipId !== undefined) {
      queryParameters['ownershipId'] = requestParameters.ownershipId;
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
      path: `/v1/cosm/designer/copy-state`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCosmDesignerCopyStateResponseFromJSON(jsonValue));
  }

  /**
   * Where a copy currently is: held (in-world, wearable, listable for COSM), minting (locked while a mint is in flight) or materialised (an NFT in the holder wallet). A copy is in exactly one of these, never two.
   */
  async getCosmDesignerCopyState(requestParameters: GetCosmDesignerCopyStateRequest, initOverrides?: RequestInit): Promise<GetCosmDesignerCopyStateResponse> {
    const response = await this.getCosmDesignerCopyStateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What a designer has earned, in both denominations. COSM royalties come from COSM-priced sales; cash earnings come from cash-priced sales and are funded by the buyer payment itself. The two are never converted into one another, and COSM is never cashed out.
   */
  async getCosmDesignerEarningRaw(requestParameters: GetCosmDesignerEarningRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCosmDesignerEarningResponse>> {
    if (requestParameters.subjectId === null || requestParameters.subjectId === undefined) {
      throw new runtime.RequiredError('subjectId','Required parameter requestParameters.subjectId was null or undefined when calling getCosmDesignerEarning.');
    }

    const queryParameters: any = {};

    if (requestParameters.subjectId !== undefined) {
      queryParameters['subjectId'] = requestParameters.subjectId;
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
      path: `/v1/cosm/designer/earnings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCosmDesignerEarningResponseFromJSON(jsonValue));
  }

  /**
   * What a designer has earned, in both denominations. COSM royalties come from COSM-priced sales; cash earnings come from cash-priced sales and are funded by the buyer payment itself. The two are never converted into one another, and COSM is never cashed out.
   */
  async getCosmDesignerEarning(requestParameters: GetCosmDesignerEarningRequest, initOverrides?: RequestInit): Promise<GetCosmDesignerEarningResponse> {
    const response = await this.getCosmDesignerEarningRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The published terms for a design: resale, price window, secondary royalty and collaborator splits. Also reports the platform rates a designer does not control, and whether the terms are enforceable on chain — inside Crossly every rule is enforced, but a third-party marketplace honours a royalty voluntarily at best.
   */
  async getCosmDesignerTermRaw(requestParameters: GetCosmDesignerTermRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCosmDesignerTermResponse>> {
    if (requestParameters.cosmeticId === null || requestParameters.cosmeticId === undefined) {
      throw new runtime.RequiredError('cosmeticId','Required parameter requestParameters.cosmeticId was null or undefined when calling getCosmDesignerTerm.');
    }

    const queryParameters: any = {};

    if (requestParameters.cosmeticId !== undefined) {
      queryParameters['cosmeticId'] = requestParameters.cosmeticId;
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
      path: `/v1/cosm/designer/terms`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCosmDesignerTermResponseFromJSON(jsonValue));
  }

  /**
   * The published terms for a design: resale, price window, secondary royalty and collaborator splits. Also reports the platform rates a designer does not control, and whether the terms are enforceable on chain — inside Crossly every rule is enforced, but a third-party marketplace honours a royalty voluntarily at best.
   */
  async getCosmDesignerTerm(requestParameters: GetCosmDesignerTermRequest, initOverrides?: RequestInit): Promise<GetCosmDesignerTermResponse> {
    const response = await this.getCosmDesignerTermRaw(requestParameters, initOverrides);
    return await response.value();
  }

  async getListingVariationGroupRaw(requestParameters: GetListingVariationGroupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingVariationGroupResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getListingVariationGroup.');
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
      path: `/v1/listings/{id}/variation-group`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingVariationGroupResponseFromJSON(jsonValue));
  }

  async getListingVariationGroup(requestParameters: GetListingVariationGroupRequest, initOverrides?: RequestInit): Promise<GetListingVariationGroupResponse> {
    const response = await this.getListingVariationGroupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  async getMarketMetalSpotHistoryRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMarketMetalSpotHistoryResponse>> {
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
      path: `/v1/market/metals/spot/history`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMarketMetalSpotHistoryResponseFromJSON(jsonValue));
  }

  async getMarketMetalSpotHistory(initOverrides?: RequestInit): Promise<GetMarketMetalSpotHistoryResponse> {
    const response = await this.getMarketMetalSpotHistoryRaw(initOverrides);
    return await response.value();
  }

  async getMarketProductRaw(requestParameters: GetMarketProductRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMarketProductResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getMarketProduct.');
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
      path: `/v1/market/products/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMarketProductResponseFromJSON(jsonValue));
  }

  async getMarketProduct(requestParameters: GetMarketProductRequest, initOverrides?: RequestInit): Promise<GetMarketProductResponse> {
    const response = await this.getMarketProductRaw(requestParameters, initOverrides);
    return await response.value();
  }

  async getMarketProductRelatedRaw(requestParameters: GetMarketProductRelatedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMarketProductRelatedResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getMarketProductRelated.');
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
      path: `/v1/market/products/{id}/related`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMarketProductRelatedResponseFromJSON(jsonValue));
  }

  async getMarketProductRelated(requestParameters: GetMarketProductRelatedRequest, initOverrides?: RequestInit): Promise<GetMarketProductRelatedResponse> {
    const response = await this.getMarketProductRelatedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  async getMarketScrapQuoteRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMarketScrapQuoteResponse>> {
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
      path: `/v1/market/scrap/quote`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMarketScrapQuoteResponseFromJSON(jsonValue));
  }

  async getMarketScrapQuote(initOverrides?: RequestInit): Promise<GetMarketScrapQuoteResponse> {
    const response = await this.getMarketScrapQuoteRaw(initOverrides);
    return await response.value();
  }

  async getMarketVariantBookRaw(requestParameters: GetMarketVariantBookRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMarketVariantBookResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getMarketVariantBook.');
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
      path: `/v1/market/variants/{id}/book`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMarketVariantBookResponseFromJSON(jsonValue));
  }

  async getMarketVariantBook(requestParameters: GetMarketVariantBookRequest, initOverrides?: RequestInit): Promise<GetMarketVariantBookResponse> {
    const response = await this.getMarketVariantBookRaw(requestParameters, initOverrides);
    return await response.value();
  }

  async getVariationGroupRaw(requestParameters: GetVariationGroupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListVariationGroupsItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getVariationGroup.');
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
      path: `/v1/variation-groups/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListVariationGroupsItemFromJSON(jsonValue));
  }

  async getVariationGroup(requestParameters: GetVariationGroupRequest, initOverrides?: RequestInit): Promise<ListVariationGroupsItem> {
    const response = await this.getVariationGroupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  async getVariationGroupPublishPlanRaw(requestParameters: GetVariationGroupPublishPlanRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetVariationGroupPublishPlanResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getVariationGroupPublishPlan.');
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
      path: `/v1/variation-groups/{id}/publish-plan`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetVariationGroupPublishPlanResponseFromJSON(jsonValue));
  }

  async getVariationGroupPublishPlan(requestParameters: GetVariationGroupPublishPlanRequest, initOverrides?: RequestInit): Promise<GetVariationGroupPublishPlanResponse> {
    const response = await this.getVariationGroupPublishPlanRaw(requestParameters, initOverrides);
    return await response.value();
  }

  async listMarketBullionRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketBullionResponse>> {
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
      path: `/v1/market/bullion`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketBullionResponseFromJSON(jsonValue));
  }

  async listMarketBullion(initOverrides?: RequestInit): Promise<ListMarketBullionResponse> {
    const response = await this.listMarketBullionRaw(initOverrides);
    return await response.value();
  }

  async listMarketGradersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketGradersResponse>> {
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
      path: `/v1/market/graders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketGradersResponseFromJSON(jsonValue));
  }

  async listMarketGraders(initOverrides?: RequestInit): Promise<ListMarketGradersResponse> {
    const response = await this.listMarketGradersRaw(initOverrides);
    return await response.value();
  }

  async listMarketMetalSpotRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketMetalSpotResponse>> {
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
      path: `/v1/market/metals/spot`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketMetalSpotResponseFromJSON(jsonValue));
  }

  async listMarketMetalSpot(initOverrides?: RequestInit): Promise<ListMarketMetalSpotResponse> {
    const response = await this.listMarketMetalSpotRaw(initOverrides);
    return await response.value();
  }

  async listMarketProductsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketProductsResponse>> {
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
      path: `/v1/market/products`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketProductsResponseFromJSON(jsonValue));
  }

  async listMarketProducts(initOverrides?: RequestInit): Promise<ListMarketProductsResponse> {
    const response = await this.listMarketProductsRaw(initOverrides);
    return await response.value();
  }

  async listMarketVariantTiersRaw(requestParameters: ListMarketVariantTiersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMarketVariantTiersResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listMarketVariantTiers.');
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
      path: `/v1/market/variants/{id}/tiers`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMarketVariantTiersResponseFromJSON(jsonValue));
  }

  async listMarketVariantTiers(requestParameters: ListMarketVariantTiersRequest, initOverrides?: RequestInit): Promise<ListMarketVariantTiersResponse> {
    const response = await this.listMarketVariantTiersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  async listVariationGroupsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListVariationGroupsResponse>> {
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
      path: `/v1/variation-groups`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListVariationGroupsResponseFromJSON(jsonValue));
  }

  async listVariationGroups(initOverrides?: RequestInit): Promise<ListVariationGroupsResponse> {
    const response = await this.listVariationGroupsRaw(initOverrides);
    return await response.value();
  }

}
