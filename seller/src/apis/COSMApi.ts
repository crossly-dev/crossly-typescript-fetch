import * as runtime from '../runtime.ts';
import {
  CreateCosmAttestationAnchorRequest,
  CreateCosmAttestationAnchorRequestFromJSON,
  CreateCosmAttestationAnchorRequestToJSON,
  CreateCosmAttestationAnchorResponse,
  CreateCosmAttestationAnchorResponseFromJSON,
  CreateCosmAttestationAnchorResponseToJSON,
  CreateCosmAuctionRequest,
  CreateCosmAuctionRequestFromJSON,
  CreateCosmAuctionRequestToJSON,
  CreateCosmAuctionResponse,
  CreateCosmAuctionResponseFromJSON,
  CreateCosmAuctionResponseToJSON,
  CreateCosmCosmeticBuyCbxRequest,
  CreateCosmCosmeticBuyCbxRequestFromJSON,
  CreateCosmCosmeticBuyCbxRequestToJSON,
  CreateCosmCosmeticBuyCbxResponse,
  CreateCosmCosmeticBuyCbxResponseFromJSON,
  CreateCosmCosmeticBuyCbxResponseToJSON,
  CreateCosmCosmeticBuyResponse,
  CreateCosmCosmeticBuyResponseFromJSON,
  CreateCosmCosmeticBuyResponseToJSON,
  CreateCosmCosmeticClaimResponse,
  CreateCosmCosmeticClaimResponseFromJSON,
  CreateCosmCosmeticClaimResponseToJSON,
  CreateCosmFusionResponse,
  CreateCosmFusionResponseFromJSON,
  CreateCosmFusionResponseToJSON,
  CreateCosmHandleRequest,
  CreateCosmHandleRequestFromJSON,
  CreateCosmHandleRequestToJSON,
  CreateCosmHandleResponse,
  CreateCosmHandleResponseFromJSON,
  CreateCosmHandleResponseToJSON,
  CreateCosmWithdrawalRequest,
  CreateCosmWithdrawalRequestFromJSON,
  CreateCosmWithdrawalRequestToJSON,
  CreateCosmWithdrawalResponse,
  CreateCosmWithdrawalResponseFromJSON,
  CreateCosmWithdrawalResponseToJSON,
  DeleteCosmHandleRequest,
  DeleteCosmHandleRequestFromJSON,
  DeleteCosmHandleRequestToJSON,
  DeleteCosmHandleResponse,
  DeleteCosmHandleResponseFromJSON,
  DeleteCosmHandleResponseToJSON,
  DeleteCosmPegRequest,
  DeleteCosmPegRequestFromJSON,
  DeleteCosmPegRequestToJSON,
  DeleteCosmPegResponse,
  DeleteCosmPegResponseFromJSON,
  DeleteCosmPegResponseToJSON,
  GetCosmAttestationProofResponse,
  GetCosmAttestationProofResponseFromJSON,
  GetCosmAttestationProofResponseToJSON,
  GetCosmAuctionQuoteResponse,
  GetCosmAuctionQuoteResponseFromJSON,
  GetCosmAuctionQuoteResponseToJSON,
  GetCosmBalanceResponse,
  GetCosmBalanceResponseFromJSON,
  GetCosmBalanceResponseToJSON,
  GetCosmEmployeeFeeQuoteResponse,
  GetCosmEmployeeFeeQuoteResponseFromJSON,
  GetCosmEmployeeFeeQuoteResponseToJSON,
  GetCosmHandleResponse,
  GetCosmHandleResponseFromJSON,
  GetCosmHandleResponseToJSON,
  GetCosmStakeTenureResponse,
  GetCosmStakeTenureResponseFromJSON,
  GetCosmStakeTenureResponseToJSON,
  GetCosmSupplyResponse,
  GetCosmSupplyResponseFromJSON,
  GetCosmSupplyResponseToJSON,
  ListCosmAttestationsResponse,
  ListCosmAttestationsResponseFromJSON,
  ListCosmAttestationsResponseToJSON,
  ListCosmAuctionResponse,
  ListCosmAuctionResponseFromJSON,
  ListCosmAuctionResponseToJSON,
  ListCosmCosmeticsResponse,
  ListCosmCosmeticsResponseFromJSON,
  ListCosmCosmeticsResponseToJSON,
  ListCosmGoalsResponse,
  ListCosmGoalsResponseFromJSON,
  ListCosmGoalsResponseToJSON,
  ListCosmInventoryResponse,
  ListCosmInventoryResponseFromJSON,
  ListCosmInventoryResponseToJSON,
  ListCosmPegsResponse,
  ListCosmPegsResponseFromJSON,
  ListCosmPegsResponseToJSON,
  ListCosmSupplyEpochsResponse,
  ListCosmSupplyEpochsResponseFromJSON,
  ListCosmSupplyEpochsResponseToJSON,
  ListCosmSupplyScheduleResponse,
  ListCosmSupplyScheduleResponseFromJSON,
  ListCosmSupplyScheduleResponseToJSON,
  ListCosmUnlocksResponse,
  ListCosmUnlocksResponseFromJSON,
  ListCosmUnlocksResponseToJSON,
  ListCosmWithdrawalsResponse,
  ListCosmWithdrawalsResponseFromJSON,
  ListCosmWithdrawalsResponseToJSON,
  SubjectIdRequest,
  SubjectIdRequestFromJSON,
  SubjectIdRequestToJSON,
  UpdateCosmCosmeticUnlockRequest,
  UpdateCosmCosmeticUnlockRequestFromJSON,
  UpdateCosmCosmeticUnlockRequestToJSON,
  UpdateCosmCosmeticUnlockResponse,
  UpdateCosmCosmeticUnlockResponseFromJSON,
  UpdateCosmCosmeticUnlockResponseToJSON,
  UpdateCosmPegRequest,
  UpdateCosmPegRequestFromJSON,
  UpdateCosmPegRequestToJSON,
  UpdateCosmPegResponse,
  UpdateCosmPegResponseFromJSON,
  UpdateCosmPegResponseToJSON,
} from '../models/index.ts';

export interface CreateCosmAttestationAnchorOperationRequest {
  id: string;
  createCosmAttestationAnchorRequest: CreateCosmAttestationAnchorRequest;
}

export interface CreateCosmAuctionOperationRequest {
  createCosmAuctionRequest: CreateCosmAuctionRequest;
}

export interface CreateCosmAuctionBuyRequest {
  id: string;
  subjectIdRequest: SubjectIdRequest;
}

export interface CreateCosmCosmeticBuyRequest {
  id: string;
  subjectIdRequest: SubjectIdRequest;
}

export interface CreateCosmCosmeticBuyCbxOperationRequest {
  id: string;
  createCosmCosmeticBuyCbxRequest: CreateCosmCosmeticBuyCbxRequest;
}

export interface CreateCosmCosmeticClaimRequest {
  id: string;
  subjectIdRequest: SubjectIdRequest;
}

export interface CreateCosmFusionRequest {
  recipeId: string;
  subjectIdRequest: SubjectIdRequest;
}

export interface CreateCosmHandleOperationRequest {
  createCosmHandleRequest: CreateCosmHandleRequest;
}

export interface CreateCosmWithdrawalOperationRequest {
  createCosmWithdrawalRequest: CreateCosmWithdrawalRequest;
}

export interface DeleteCosmHandleOperationRequest {
  deleteCosmHandleRequest?: DeleteCosmHandleRequest;
}

export interface DeleteCosmPegOperationRequest {
  listingId: string;
  deleteCosmPegRequest?: DeleteCosmPegRequest;
}

export interface GetCosmAttestationProofRequest {
  id: string;
  subjectId: string;
}

export interface GetCosmBalanceRequest {
  subjectId: string;
}

export interface GetCosmEmployeeFeeQuoteRequest {
  totalCents: number;
}

export interface GetCosmHandleRequest {
  handle: string;
}

export interface GetCosmStakeTenureRequest {
  subjectId: string;
}

export interface ListCosmAttestationsRequest {
  kind?: ListCosmAttestationsKindEnum;
  limit?: number;
}

export interface ListCosmAuctionRequest {
  cosmeticId?: string;
}

export interface ListCosmCosmeticsRequest {
  tier?: ListCosmCosmeticsTierEnum;
  slot?: string;
}

export interface ListCosmInventoryRequest {
  subjectId: string;
}

export interface ListCosmPegsRequest {
  sellerUserId: string;
}

export interface ListCosmUnlocksRequest {
  subjectId: string;
}

export interface ListCosmWithdrawalsRequest {
  subjectId: string;
}

export interface UpdateCosmCosmeticUnlockOperationRequest {
  id: string;
  updateCosmCosmeticUnlockRequest: UpdateCosmCosmeticUnlockRequest;
}

export interface UpdateCosmPegOperationRequest {
  updateCosmPegRequest: UpdateCosmPegRequest;
}

export class COSMApi extends runtime.BaseAPI {

  /**
   * An ops tool, not a trust boundary. Automated anchoring needs an RPC and a dedicated key; until those are wired, `attestationMemo()` emits exactly the bytes to publish, and this records the resulting signature so the verifiable story is available before the automation is. IT VERIFIES NOTHING beyond the signature’s shape — there is no RPC here to confirm the transaction exists or that its memo matches. A wrong signature recorded here produces a commitment that LOOKS anchored and is not, which is worse than unanchored. Refuses to overwrite an existing anchor.
   * Record a signature for a commitment anchored BY HAND.
   */
  async createCosmAttestationAnchorRaw(requestParameters: CreateCosmAttestationAnchorOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmAttestationAnchorResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCosmAttestationAnchor.');
    }

    if (requestParameters.createCosmAttestationAnchorRequest === null || requestParameters.createCosmAttestationAnchorRequest === undefined) {
      throw new runtime.RequiredError('createCosmAttestationAnchorRequest','Required parameter requestParameters.createCosmAttestationAnchorRequest was null or undefined when calling createCosmAttestationAnchor.');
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
      path: `/v1/cosm/attestations/{id}/anchor`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmAttestationAnchorRequestToJSON(requestParameters.createCosmAttestationAnchorRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmAttestationAnchorResponseFromJSON(jsonValue));
  }

  /**
   * An ops tool, not a trust boundary. Automated anchoring needs an RPC and a dedicated key; until those are wired, `attestationMemo()` emits exactly the bytes to publish, and this records the resulting signature so the verifiable story is available before the automation is. IT VERIFIES NOTHING beyond the signature’s shape — there is no RPC here to confirm the transaction exists or that its memo matches. A wrong signature recorded here produces a commitment that LOOKS anchored and is not, which is worse than unanchored. Refuses to overwrite an existing anchor.
   * Record a signature for a commitment anchored BY HAND.
   */
  async createCosmAttestationAnchor(requestParameters: CreateCosmAttestationAnchorOperationRequest, initOverrides?: RequestInit): Promise<CreateCosmAttestationAnchorResponse> {
    const response = await this.createCosmAttestationAnchorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Refuses a BOUND item with 403. The bound flag is CHECK-derived from how the item was acquired, so the refusal cannot be bypassed by writing a different flag. One open listing per item, enforced by a unique index — otherwise the same cosmetic could be listed twice and sold to two buyers. `askBaseUnits` is a STRING of base units and must exceed 1.
   * List an owned cosmetic for COSM.
   */
  async createCosmAuctionRaw(requestParameters: CreateCosmAuctionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmAuctionResponse>> {
    if (requestParameters.createCosmAuctionRequest === null || requestParameters.createCosmAuctionRequest === undefined) {
      throw new runtime.RequiredError('createCosmAuctionRequest','Required parameter requestParameters.createCosmAuctionRequest was null or undefined when calling createCosmAuction.');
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
      path: `/v1/cosm/auction`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmAuctionRequestToJSON(requestParameters.createCosmAuctionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmAuctionResponseFromJSON(jsonValue));
  }

  /**
   * Refuses a BOUND item with 403. The bound flag is CHECK-derived from how the item was acquired, so the refusal cannot be bypassed by writing a different flag. One open listing per item, enforced by a unique index — otherwise the same cosmetic could be listed twice and sold to two buyers. `askBaseUnits` is a STRING of base units and must exceed 1.
   * List an owned cosmetic for COSM.
   */
  async createCosmAuction(requestParameters: CreateCosmAuctionOperationRequest, initOverrides?: RequestInit): Promise<CreateCosmAuctionResponse> {
    const response = await this.createCosmAuctionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Three ledger rows: the buyer is debited the ask, the seller is credited it, and the fee burns against the seller. Net supply falls by exactly the fee. The listing is claimed out of `open` BEFORE any COSM moves, so the loser of a race is refused rather than debited. Buying your own listing is refused by a database CHECK: it would burn the fee for nothing and is the obvious way to fake a market price.
   * Buy an open listing.
   */
  async createCosmAuctionBuyRaw(requestParameters: CreateCosmAuctionBuyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmFusionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCosmAuctionBuy.');
    }

    if (requestParameters.subjectIdRequest === null || requestParameters.subjectIdRequest === undefined) {
      throw new runtime.RequiredError('subjectIdRequest','Required parameter requestParameters.subjectIdRequest was null or undefined when calling createCosmAuctionBuy.');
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
      path: `/v1/cosm/auction/{id}/buy`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: SubjectIdRequestToJSON(requestParameters.subjectIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmFusionResponseFromJSON(jsonValue));
  }

  /**
   * Three ledger rows: the buyer is debited the ask, the seller is credited it, and the fee burns against the seller. Net supply falls by exactly the fee. The listing is claimed out of `open` BEFORE any COSM moves, so the loser of a race is refused rather than debited. Buying your own listing is refused by a database CHECK: it would burn the fee for nothing and is the obvious way to fake a market price.
   * Buy an open listing.
   */
  async createCosmAuctionBuy(requestParameters: CreateCosmAuctionBuyRequest, initOverrides?: RequestInit): Promise<CreateCosmFusionResponse> {
    const response = await this.createCosmAuctionBuyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Not credited to a treasury. Keeping it would make cosmetics a round trip rather than a sink, and the epoch backstop is computed FROM the burn — recycling would quietly uncouple emission from consumption. Refuses a premium or stake-exclusive SKU: those are not sold for COSM. Also counts toward any open community burn goal.
   * Buy an earned-tier cosmetic. The COSM is DESTROYED.
   */
  async createCosmCosmeticBuyRaw(requestParameters: CreateCosmCosmeticBuyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmCosmeticBuyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCosmCosmeticBuy.');
    }

    if (requestParameters.subjectIdRequest === null || requestParameters.subjectIdRequest === undefined) {
      throw new runtime.RequiredError('subjectIdRequest','Required parameter requestParameters.subjectIdRequest was null or undefined when calling createCosmCosmeticBuy.');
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
      path: `/v1/cosm/cosmetics/{id}/buy`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: SubjectIdRequestToJSON(requestParameters.subjectIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmCosmeticBuyResponseFromJSON(jsonValue));
  }

  /**
   * Not credited to a treasury. Keeping it would make cosmetics a round trip rather than a sink, and the epoch backstop is computed FROM the burn — recycling would quietly uncouple emission from consumption. Refuses a premium or stake-exclusive SKU: those are not sold for COSM. Also counts toward any open community burn goal.
   * Buy an earned-tier cosmetic. The COSM is DESTROYED.
   */
  async createCosmCosmeticBuy(requestParameters: CreateCosmCosmeticBuyRequest, initOverrides?: RequestInit): Promise<CreateCosmCosmeticBuyResponse> {
    const response = await this.createCosmCosmeticBuyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The SKU\'s `priceCents` is paid from the subject\'s EARNED CBX at spot. `requestKey` (8-64 chars, one per purchase attempt) makes a retry the same purchase. If the grant fails after payment — sold out, already held — the CBX spend is reversed. Refuses an earned (COSM) or stake-exclusive SKU.
   * Buy a dollar-priced cosmetic, paying in CBX.
   */
  async createCosmCosmeticBuyCbxRaw(requestParameters: CreateCosmCosmeticBuyCbxOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmCosmeticBuyCbxResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCosmCosmeticBuyCbx.');
    }

    if (requestParameters.createCosmCosmeticBuyCbxRequest === null || requestParameters.createCosmCosmeticBuyCbxRequest === undefined) {
      throw new runtime.RequiredError('createCosmCosmeticBuyCbxRequest','Required parameter requestParameters.createCosmCosmeticBuyCbxRequest was null or undefined when calling createCosmCosmeticBuyCbx.');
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
      path: `/v1/cosm/cosmetics/{id}/buy-cbx`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmCosmeticBuyCbxRequestToJSON(requestParameters.createCosmCosmeticBuyCbxRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmCosmeticBuyCbxResponseFromJSON(jsonValue));
  }

  /**
   * The SKU\'s `priceCents` is paid from the subject\'s EARNED CBX at spot. `requestKey` (8-64 chars, one per purchase attempt) makes a retry the same purchase. If the grant fails after payment — sold out, already held — the CBX spend is reversed. Refuses an earned (COSM) or stake-exclusive SKU.
   * Buy a dollar-priced cosmetic, paying in CBX.
   */
  async createCosmCosmeticBuyCbx(requestParameters: CreateCosmCosmeticBuyCbxOperationRequest, initOverrides?: RequestInit): Promise<CreateCosmCosmeticBuyCbxResponse> {
    const response = await this.createCosmCosmeticBuyCbxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bound forever, and purchasable by nobody at any price in any currency. What people buy in cosmetics is STATUS, and anything purchasable is by definition available to anyone with money — an item money cannot buy is strictly rarer than an expensive one. Tenure is the LONGEST CONTINUOUS active stake, not time since first staking: somebody who staked, unstaked and staked again has not held continuously, and that is the whole claim the item makes. A cooling stake does not count, because the commitment is already being withdrawn. Returns `granted: false` with the tenure and the requirement when it is short — that is the normal answer, not an error. Idempotent: claiming twice while the first copy is held is a no-op.
   * Claim a stake-exclusive cosmetic once tenure qualifies.
   */
  async createCosmCosmeticClaimRaw(requestParameters: CreateCosmCosmeticClaimRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmCosmeticClaimResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCosmCosmeticClaim.');
    }

    if (requestParameters.subjectIdRequest === null || requestParameters.subjectIdRequest === undefined) {
      throw new runtime.RequiredError('subjectIdRequest','Required parameter requestParameters.subjectIdRequest was null or undefined when calling createCosmCosmeticClaim.');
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
      path: `/v1/cosm/cosmetics/{id}/claim`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: SubjectIdRequestToJSON(requestParameters.subjectIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmCosmeticClaimResponseFromJSON(jsonValue));
  }

  /**
   * Bound forever, and purchasable by nobody at any price in any currency. What people buy in cosmetics is STATUS, and anything purchasable is by definition available to anyone with money — an item money cannot buy is strictly rarer than an expensive one. Tenure is the LONGEST CONTINUOUS active stake, not time since first staking: somebody who staked, unstaked and staked again has not held continuously, and that is the whole claim the item makes. A cooling stake does not count, because the commitment is already being withdrawn. Returns `granted: false` with the tenure and the requirement when it is short — that is the normal answer, not an error. Idempotent: claiming twice while the first copy is held is a no-op.
   * Claim a stake-exclusive cosmetic once tenure qualifies.
   */
  async createCosmCosmeticClaim(requestParameters: CreateCosmCosmeticClaimRequest, initOverrides?: RequestInit): Promise<CreateCosmCosmeticClaimResponse> {
    const response = await this.createCosmCosmeticClaimRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The deepest sink available: it destroys on three axes at once — both input items AND the COSM cost — while producing something whose scarcity is real, because a recipe is the only route to it. Inputs must be owned, live, UNBOUND and flagged `fusable`. Stake-exclusive items can never be consumed: there is no way to reissue one without falsifying its scarcity, so the loss would be unrecoverable. An open listing on a consumed input is cancelled, since the owner has just chosen fusion over selling.
   * Fuse two cosmetics plus COSM into a rarer one.
   */
  async createCosmFusionRaw(requestParameters: CreateCosmFusionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmFusionResponse>> {
    if (requestParameters.recipeId === null || requestParameters.recipeId === undefined) {
      throw new runtime.RequiredError('recipeId','Required parameter requestParameters.recipeId was null or undefined when calling createCosmFusion.');
    }

    if (requestParameters.subjectIdRequest === null || requestParameters.subjectIdRequest === undefined) {
      throw new runtime.RequiredError('subjectIdRequest','Required parameter requestParameters.subjectIdRequest was null or undefined when calling createCosmFusion.');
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
      path: `/v1/cosm/fusion/{recipeId}`.replace(`{${"recipeId"}}`, encodeURIComponent(String(requestParameters.recipeId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: SubjectIdRequestToJSON(requestParameters.subjectIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmFusionResponseFromJSON(jsonValue));
  }

  /**
   * The deepest sink available: it destroys on three axes at once — both input items AND the COSM cost — while producing something whose scarcity is real, because a recipe is the only route to it. Inputs must be owned, live, UNBOUND and flagged `fusable`. Stake-exclusive items can never be consumed: there is no way to reissue one without falsifying its scarcity, so the loss would be unrecoverable. An open listing on a consumed input is cancelled, since the owner has just chosen fusion over selling.
   * Fuse two cosmetics plus COSM into a rarer one.
   */
  async createCosmFusion(requestParameters: CreateCosmFusionRequest, initOverrides?: RequestInit): Promise<CreateCosmFusionResponse> {
    const response = await this.createCosmFusionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One live handle per subject, enforced by a unique index. Collecting handles is a land grab that makes the good names unavailable, not a sink. A handle is released rather than deleted when given up, so the record of who held it survives — a handle that silently changed owner is the same impersonation problem from the other direction. There is no refund on release: the COSM was burned, and refunding would mean minting.
   * Claim a vanity handle, burning COSM.
   */
  async createCosmHandleRaw(requestParameters: CreateCosmHandleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmHandleResponse>> {
    if (requestParameters.createCosmHandleRequest === null || requestParameters.createCosmHandleRequest === undefined) {
      throw new runtime.RequiredError('createCosmHandleRequest','Required parameter requestParameters.createCosmHandleRequest was null or undefined when calling createCosmHandle.');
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
      path: `/v1/cosm/handles`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmHandleRequestToJSON(requestParameters.createCosmHandleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmHandleResponseFromJSON(jsonValue));
  }

  /**
   * One live handle per subject, enforced by a unique index. Collecting handles is a land grab that makes the good names unavailable, not a sink. A handle is released rather than deleted when given up, so the record of who held it survives — a handle that silently changed owner is the same impersonation problem from the other direction. There is no refund on release: the COSM was burned, and refunding would mean minting.
   * Claim a vanity handle, burning COSM.
   */
  async createCosmHandle(requestParameters: CreateCosmHandleOperationRequest, initOverrides?: RequestInit): Promise<CreateCosmHandleResponse> {
    const response = await this.createCosmHandleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns 409 with the outstanding preconditions until COSM is transferable. Built and switched off deliberately: a withdrawal rail written in a hurry the week it is cleared is the one that ships with mistakes. THE DESTINATION IS NOT A PARAMETER. It resolves to this subject’s own VERIFIED connected wallet, because a per-request destination is how a compromised session drains a balance to somebody else’s address. Idempotent on `externalId`. The debit lands before anything is minted, so a crash leaves a recoverable state rather than tokens in a wallet with no debit behind them.
   * Request a withdrawal to your own proven wallet. REFUSES today.
   */
  async createCosmWithdrawalRaw(requestParameters: CreateCosmWithdrawalOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCosmWithdrawalResponse>> {
    if (requestParameters.createCosmWithdrawalRequest === null || requestParameters.createCosmWithdrawalRequest === undefined) {
      throw new runtime.RequiredError('createCosmWithdrawalRequest','Required parameter requestParameters.createCosmWithdrawalRequest was null or undefined when calling createCosmWithdrawal.');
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
      path: `/v1/cosm/withdrawals`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCosmWithdrawalRequestToJSON(requestParameters.createCosmWithdrawalRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCosmWithdrawalResponseFromJSON(jsonValue));
  }

  /**
   * Returns 409 with the outstanding preconditions until COSM is transferable. Built and switched off deliberately: a withdrawal rail written in a hurry the week it is cleared is the one that ships with mistakes. THE DESTINATION IS NOT A PARAMETER. It resolves to this subject’s own VERIFIED connected wallet, because a per-request destination is how a compromised session drains a balance to somebody else’s address. Idempotent on `externalId`. The debit lands before anything is minted, so a crash leaves a recoverable state rather than tokens in a wallet with no debit behind them.
   * Request a withdrawal to your own proven wallet. REFUSES today.
   */
  async createCosmWithdrawal(requestParameters: CreateCosmWithdrawalOperationRequest, initOverrides?: RequestInit): Promise<CreateCosmWithdrawalResponse> {
    const response = await this.createCosmWithdrawalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The COSM paid for a handle was BURNED, so there is nothing to give back — refunding would mean minting, which no support flow should be able to do. Say that in the UI before calling this; a user who expects a refund will read silence as a bug. The handle returns to the pool and can be claimed by anyone, including somebody else, so releasing is not a way to park one. Returns `released: false` when the subject held none.
   * Release a handle. NOTHING IS REFUNDED.
   */
  async deleteCosmHandleRaw(requestParameters: DeleteCosmHandleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteCosmHandleResponse>> {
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
      path: `/v1/cosm/handles`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
      body: DeleteCosmHandleRequestToJSON(requestParameters.deleteCosmHandleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteCosmHandleResponseFromJSON(jsonValue));
  }

  /**
   * The COSM paid for a handle was BURNED, so there is nothing to give back — refunding would mean minting, which no support flow should be able to do. Say that in the UI before calling this; a user who expects a refund will read silence as a bug. The handle returns to the pool and can be claimed by anyone, including somebody else, so releasing is not a way to park one. Returns `released: false` when the subject held none.
   * Release a handle. NOTHING IS REFUNDED.
   */
  async deleteCosmHandle(requestParameters: DeleteCosmHandleOperationRequest = {}, initOverrides?: RequestInit): Promise<DeleteCosmHandleResponse> {
    const response = await this.deleteCosmHandleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Disabling means “stop moving it”, not “revert to something the buyer never saw”. The terms are kept, so re-enabling later does not mean re-entering them.
   * Stop repricing. The current ask stays where it is.
   */
  async deleteCosmPegRaw(requestParameters: DeleteCosmPegOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteCosmPegResponse>> {
    if (requestParameters.listingId === null || requestParameters.listingId === undefined) {
      throw new runtime.RequiredError('listingId','Required parameter requestParameters.listingId was null or undefined when calling deleteCosmPeg.');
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
      path: `/v1/cosm/pegs/{listingId}`.replace(`{${"listingId"}}`, encodeURIComponent(String(requestParameters.listingId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
      body: DeleteCosmPegRequestToJSON(requestParameters.deleteCosmPegRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteCosmPegResponseFromJSON(jsonValue));
  }

  /**
   * Disabling means “stop moving it”, not “revert to something the buyer never saw”. The terms are kept, so re-enabling later does not mean re-entering them.
   * Stop repricing. The current ask stays where it is.
   */
  async deleteCosmPeg(requestParameters: DeleteCosmPegOperationRequest, initOverrides?: RequestInit): Promise<DeleteCosmPegResponse> {
    const response = await this.deleteCosmPegRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns `canonicalLeaf`, a `proof` of sibling hashes, and the `root`. VERIFY IT YOURSELF rather than trusting `verified`: hash the leaf with a 0x00 prefix, then fold each proof step with a 0x01 prefix, ordering the two hashes lexicographically at each step, and compare to the root. That is sixteen lines in any language and needs nothing from us. The prefixes are not decoration — without them an internal node is indistinguishable from a leaf and membership of uncommitted data can be forged. Returns 409 if the underlying data no longer reproduces the published root. That is a disclosure event, not a retryable error: the published root stands and a proof against a rebuilt one would be worthless.
   * A Merkle inclusion proof for one subject, against a published root.
   */
  async getCosmAttestationProofRaw(requestParameters: GetCosmAttestationProofRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCosmAttestationProofResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCosmAttestationProof.');
    }

    if (requestParameters.subjectId === null || requestParameters.subjectId === undefined) {
      throw new runtime.RequiredError('subjectId','Required parameter requestParameters.subjectId was null or undefined when calling getCosmAttestationProof.');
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
      path: `/v1/cosm/attestations/{id}/proof`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCosmAttestationProofResponseFromJSON(jsonValue));
  }

  /**
   * Returns `canonicalLeaf`, a `proof` of sibling hashes, and the `root`. VERIFY IT YOURSELF rather than trusting `verified`: hash the leaf with a 0x00 prefix, then fold each proof step with a 0x01 prefix, ordering the two hashes lexicographically at each step, and compare to the root. That is sixteen lines in any language and needs nothing from us. The prefixes are not decoration — without them an internal node is indistinguishable from a leaf and membership of uncommitted data can be forged. Returns 409 if the underlying data no longer reproduces the published root. That is a disclosure event, not a retryable error: the published root stands and a proof against a rebuilt one would be worthless.
   * A Merkle inclusion proof for one subject, against a published root.
   */
  async getCosmAttestationProof(requestParameters: GetCosmAttestationProofRequest, initOverrides?: RequestInit): Promise<GetCosmAttestationProofResponse> {
    const response = await this.getCosmAttestationProofRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Quote before committing. The fee is 8% of the ask, rounded UP so a small listing can never pay nothing — a zero-fee listing would be a free transfer channel, which is the one thing the design forbids outright. The seller always nets something, and a database CHECK asserts the same bound.
   * What an auction listing would cost in fees.
   */
  async getCosmAuctionQuoteRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCosmAuctionQuoteResponse>> {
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
      path: `/v1/cosm/auction/quote`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCosmAuctionQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Quote before committing. The fee is 8% of the ask, rounded UP so a small listing can never pay nothing — a zero-fee listing would be a free transfer channel, which is the one thing the design forbids outright. The seller always nets something, and a database CHECK asserts the same bound.
   * What an auction listing would cost in fees.
   */
  async getCosmAuctionQuote(initOverrides?: RequestInit): Promise<GetCosmAuctionQuoteResponse> {
    const response = await this.getCosmAuctionQuoteRaw(initOverrides);
    return await response.value();
  }

  /**
   * Balances are STRINGS of base units, and COSM has six decimals — divide by 1e6 to display. They are strings because a JSON number loses precision past 2^53, which is only about nine billion COSM: it would work in testing and corrupt balances at scale. `taper` is the emission step currently in force, which depends on lifetime supply rather than on anything about this subject — two sellers earning the same week always see the same taper.
   * A subject\'s COSM balance and the earn rate in force.
   */
  async getCosmBalanceRaw(requestParameters: GetCosmBalanceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCosmBalanceResponse>> {
    if (requestParameters.subjectId === null || requestParameters.subjectId === undefined) {
      throw new runtime.RequiredError('subjectId','Required parameter requestParameters.subjectId was null or undefined when calling getCosmBalance.');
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
      path: `/v1/cosm/balance`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCosmBalanceResponseFromJSON(jsonValue));
  }

  /**
   * Balances are STRINGS of base units, and COSM has six decimals — divide by 1e6 to display. They are strings because a JSON number loses precision past 2^53, which is only about nine billion COSM: it would work in testing and corrupt balances at scale. `taper` is the emission step currently in force, which depends on lifetime supply rather than on anything about this subject — two sellers earning the same week always see the same taper.
   * A subject\'s COSM balance and the earn rate in force.
   */
  async getCosmBalance(requestParameters: GetCosmBalanceRequest, initOverrides?: RequestInit): Promise<GetCosmBalanceResponse> {
    const response = await this.getCosmBalanceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A quote, priced with the SAME functions the charge uses, so the figure shown is the figure taken. Half of the fee BURNS and half moves to the market pool as a tax; the two always sum to the total exactly, because the split is applied in cents and the remainder is handed to the pool rather than derived from the complementary basis points. A pure burn would make the employee a deflation lever and nothing else; a pure transfer would make it a tax with no sink. Reads nothing and charges nothing — safe to call on every keystroke.
   * What one shop-employee conversation will cost, in COSM.
   */
  async getCosmEmployeeFeeQuoteRaw(requestParameters: GetCosmEmployeeFeeQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCosmEmployeeFeeQuoteResponse>> {
    if (requestParameters.totalCents === null || requestParameters.totalCents === undefined) {
      throw new runtime.RequiredError('totalCents','Required parameter requestParameters.totalCents was null or undefined when calling getCosmEmployeeFeeQuote.');
    }

    const queryParameters: any = {};

    if (requestParameters.totalCents !== undefined) {
      queryParameters['totalCents'] = requestParameters.totalCents;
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
      path: `/v1/cosm/employee/fee-quote`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCosmEmployeeFeeQuoteResponseFromJSON(jsonValue));
  }

  /**
   * A quote, priced with the SAME functions the charge uses, so the figure shown is the figure taken. Half of the fee BURNS and half moves to the market pool as a tax; the two always sum to the total exactly, because the split is applied in cents and the remainder is handed to the pool rather than derived from the complementary basis points. A pure burn would make the employee a deflation lever and nothing else; a pure transfer would make it a tax with no sink. Reads nothing and charges nothing — safe to call on every keystroke.
   * What one shop-employee conversation will cost, in COSM.
   */
  async getCosmEmployeeFeeQuote(requestParameters: GetCosmEmployeeFeeQuoteRequest, initOverrides?: RequestInit): Promise<GetCosmEmployeeFeeQuoteResponse> {
    const response = await this.getCosmEmployeeFeeQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reasons for unavailability: `invalid_shape`, `reserved`, `taken`. Handles are lowercased and constrained to a narrow character class, because anything that can be made to LOOK like another handle is an impersonation vector rather than an expressive option. Priced by length: short names are scarcer. Uniqueness is platform-wide, not per merchant — it is a URL namespace.
   * Is this handle available, and what does it cost?
   */
  async getCosmHandleRaw(requestParameters: GetCosmHandleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCosmHandleResponse>> {
    if (requestParameters.handle === null || requestParameters.handle === undefined) {
      throw new runtime.RequiredError('handle','Required parameter requestParameters.handle was null or undefined when calling getCosmHandle.');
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
      path: `/v1/cosm/handles/{handle}`.replace(`{${"handle"}}`, encodeURIComponent(String(requestParameters.handle))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCosmHandleResponseFromJSON(jsonValue));
  }

  /**
   * Reasons for unavailability: `invalid_shape`, `reserved`, `taken`. Handles are lowercased and constrained to a narrow character class, because anything that can be made to LOOK like another handle is an impersonation vector rather than an expressive option. Priced by length: short names are scarcer. Uniqueness is platform-wide, not per merchant — it is a URL namespace.
   * Is this handle available, and what does it cost?
   */
  async getCosmHandle(requestParameters: GetCosmHandleRequest, initOverrides?: RequestInit): Promise<GetCosmHandleResponse> {
    const response = await this.getCosmHandleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The figure every stake-exclusive grant is decided on, readable on its own so a UI can show progress rather than only reporting failure at claim time. LONGEST CONTINUOUS active stake — a gap resets it, and a cooling stake does not count.
   * How long a subject has held a stake continuously, in days.
   */
  async getCosmStakeTenureRaw(requestParameters: GetCosmStakeTenureRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCosmStakeTenureResponse>> {
    if (requestParameters.subjectId === null || requestParameters.subjectId === undefined) {
      throw new runtime.RequiredError('subjectId','Required parameter requestParameters.subjectId was null or undefined when calling getCosmStakeTenure.');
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
      path: `/v1/cosm/stake-tenure`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCosmStakeTenureResponseFromJSON(jsonValue));
  }

  /**
   * The figure every stake-exclusive grant is decided on, readable on its own so a UI can show progress rather than only reporting failure at claim time. LONGEST CONTINUOUS active stake — a gap resets it, and a cooling stake does not count.
   * How long a subject has held a stake continuously, in days.
   */
  async getCosmStakeTenure(requestParameters: GetCosmStakeTenureRequest, initOverrides?: RequestInit): Promise<GetCosmStakeTenureResponse> {
    const response = await this.getCosmStakeTenureRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The one question a holder of an emitted currency cannot answer for themselves. Every figure is derived from the ledger rather than a cached counter, so it cannot drift from the rows it summarises. `reconciles` is the check you can run against us: minted minus burned minus reversed must equal the sum of every balance, and the auction debit/credit pair must cancel exactly. False means a bug on our side, not stale data. Once COSM is transferable the on-chain `total_minted` emitted by `cosm-minter` is the authoritative figure and this becomes the convenient one.
   * Total supply — minted, burned, circulating.
   */
  async getCosmSupplyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCosmSupplyResponse>> {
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
      path: `/v1/cosm/supply`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCosmSupplyResponseFromJSON(jsonValue));
  }

  /**
   * The one question a holder of an emitted currency cannot answer for themselves. Every figure is derived from the ledger rather than a cached counter, so it cannot drift from the rows it summarises. `reconciles` is the check you can run against us: minted minus burned minus reversed must equal the sum of every balance, and the auction debit/credit pair must cancel exactly. False means a bug on our side, not stale data. Once COSM is transferable the on-chain `total_minted` emitted by `cosm-minter` is the authoritative figure and this becomes the convenient one.
   * Total supply — minted, burned, circulating.
   */
  async getCosmSupply(initOverrides?: RequestInit): Promise<GetCosmSupplyResponse> {
    const response = await this.getCosmSupplyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Two claims become verifiable here. `cosm_emission` commits an epoch’s activity claims, so anybody can confirm emission never exceeded the sum of committed real activity — and every input is in the leaf, so the payout arithmetic can be rechecked, not just membership. `cbx_liability` commits every balance, which is the half of proof-of-reserve usually hand-waved. READ `anchoredAt` BEFORE RELYING ON A ROOT. Null means the commitment is computed and stored but NOT yet on chain — which makes it a row we could edit, so it proves nothing to somebody who does not already trust us. `totalBaseUnits` lets you check the sum without rebuilding the tree.
   * Published Merkle commitments. What you can check instead of trusting us.
   */
  async listCosmAttestationsRaw(requestParameters: ListCosmAttestationsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmAttestationsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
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
      path: `/v1/cosm/attestations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmAttestationsResponseFromJSON(jsonValue));
  }

  /**
   * Two claims become verifiable here. `cosm_emission` commits an epoch’s activity claims, so anybody can confirm emission never exceeded the sum of committed real activity — and every input is in the leaf, so the payout arithmetic can be rechecked, not just membership. `cbx_liability` commits every balance, which is the half of proof-of-reserve usually hand-waved. READ `anchoredAt` BEFORE RELYING ON A ROOT. Null means the commitment is computed and stored but NOT yet on chain — which makes it a row we could edit, so it proves nothing to somebody who does not already trust us. `totalBaseUnits` lets you check the sum without rebuilding the tree.
   * Published Merkle commitments. What you can check instead of trusting us.
   */
  async listCosmAttestations(requestParameters: ListCosmAttestationsRequest = {}, initOverrides?: RequestInit): Promise<ListCosmAttestationsResponse> {
    const response = await this.listCosmAttestationsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A COSM-denominated peer market: buyers pay COSM, sellers receive COSM, and the 8% fee BURNS. It is not a cash market — a cash resale market for COSM-bought items would reintroduce the arbitrage between a fixed COSM price and a floating market price. `feeBaseUnits` was quoted when the listing was created and is held, because a fee recomputed at sale time is a quote nobody can rely on.
   * Open auction listings, priced in COSM.
   */
  async listCosmAuctionRaw(requestParameters: ListCosmAuctionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmAuctionResponse>> {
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
      path: `/v1/cosm/auction`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmAuctionResponseFromJSON(jsonValue));
  }

  /**
   * A COSM-denominated peer market: buyers pay COSM, sellers receive COSM, and the 8% fee BURNS. It is not a cash market — a cash resale market for COSM-bought items would reintroduce the arbitrage between a fixed COSM price and a floating market price. `feeBaseUnits` was quoted when the listing was created and is held, because a fee recomputed at sale time is a quote nobody can rely on.
   * Open auction listings, priced in COSM.
   */
  async listCosmAuction(requestParameters: ListCosmAuctionRequest = {}, initOverrides?: RequestInit): Promise<ListCosmAuctionResponse> {
    const response = await this.listCosmAuctionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Tiers are DISJOINT and no SKU carries two prices: `premium` is cash only, `earned` is COSM only, `stake_exclusive` cannot be bought at any price in any currency. That is not a presentation choice — pricing one SKU in both currencies would expose a fixed COSM price to a floating market price, which is free money in the gap and hands limited editions to whoever automates it. `priceCents` is set only on premium, `priceBaseUnits` only on earned.
   * The cosmetics catalogue.
   */
  async listCosmCosmeticsRaw(requestParameters: ListCosmCosmeticsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmCosmeticsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.tier !== undefined) {
      queryParameters['tier'] = requestParameters.tier;
    }

    if (requestParameters.slot !== undefined) {
      queryParameters['slot'] = requestParameters.slot;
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
      path: `/v1/cosm/cosmetics`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmCosmeticsResponseFromJSON(jsonValue));
  }

  /**
   * Tiers are DISJOINT and no SKU carries two prices: `premium` is cash only, `earned` is COSM only, `stake_exclusive` cannot be bought at any price in any currency. That is not a presentation choice — pricing one SKU in both currencies would expose a fixed COSM price to a floating market price, which is free money in the gap and hands limited editions to whoever automates it. `priceCents` is set only on premium, `priceBaseUnits` only on earned.
   * The cosmetics catalogue.
   */
  async listCosmCosmetics(requestParameters: ListCosmCosmeticsRequest = {}, initOverrides?: RequestInit): Promise<ListCosmCosmeticsResponse> {
    const response = await this.listCosmCosmeticsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Aggregate burn crossing a threshold unlocks a cosmetic for everyone who contributed — scoped to contributors, because a goal that rewarded non-participants makes contributing irrational. Only burns inside the window count; a goal counting all history would complete the moment it was created. `progressBps` is capped at 10000: the total is snapshotted on completion so a bar never reads over 100%.
   * Community burn goal progress.
   */
  async listCosmGoalsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmGoalsResponse>> {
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
      path: `/v1/cosm/goals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmGoalsResponseFromJSON(jsonValue));
  }

  /**
   * Aggregate burn crossing a threshold unlocks a cosmetic for everyone who contributed — scoped to contributors, because a goal that rewarded non-participants makes contributing irrational. Only burns inside the window count; a goal counting all history would complete the moment it was created. `progressBps` is capped at 10000: the total is snapshotted on completion so a bar never reads over 100%.
   * Community burn goal progress.
   */
  async listCosmGoals(initOverrides?: RequestInit): Promise<ListCosmGoalsResponse> {
    const response = await this.listCosmGoalsRaw(initOverrides);
    return await response.value();
  }

  /**
   * `bound` is derived from how it was acquired and is enforced by a database CHECK, not set by hand: a stake-exclusive grant and a make-good are bound forever, everything else trades. Bound items cannot be listed on the auction house or used as a fusion input. `editionNumber` identifies the ITEM and travels with it through a sale, because a reissued #7 would falsify every scarcity claim a market has priced.
   * Cosmetics a subject holds.
   */
  async listCosmInventoryRaw(requestParameters: ListCosmInventoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmInventoryResponse>> {
    if (requestParameters.subjectId === null || requestParameters.subjectId === undefined) {
      throw new runtime.RequiredError('subjectId','Required parameter requestParameters.subjectId was null or undefined when calling listCosmInventory.');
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
      path: `/v1/cosm/inventory`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmInventoryResponseFromJSON(jsonValue));
  }

  /**
   * `bound` is derived from how it was acquired and is enforced by a database CHECK, not set by hand: a stake-exclusive grant and a make-good are bound forever, everything else trades. Bound items cannot be listed on the auction house or used as a fusion input. `editionNumber` identifies the ITEM and travels with it through a sale, because a reissued #7 would falsify every scarcity claim a market has priced.
   * Cosmetics a subject holds.
   */
  async listCosmInventory(requestParameters: ListCosmInventoryRequest, initOverrides?: RequestInit): Promise<ListCosmInventoryResponse> {
    const response = await this.listCosmInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A peg holds a CBX ask at a dollar target. `lastReason` says what the last cycle did: repriced, no_rate, below_threshold, clamped_floor, clamped_ceiling or clamped_change. A seller asking why their price has not moved deserves an answer that is not “it should have”. The repricer reads a 24h MINIMUM rate, never spot — tracking spot would let somebody pump CBX, watch the ask drop, and pay with cheaply bought tokens.
   * CBX-pegged listings and why each last moved.
   */
  async listCosmPegsRaw(requestParameters: ListCosmPegsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmPegsResponse>> {
    if (requestParameters.sellerUserId === null || requestParameters.sellerUserId === undefined) {
      throw new runtime.RequiredError('sellerUserId','Required parameter requestParameters.sellerUserId was null or undefined when calling listCosmPegs.');
    }

    const queryParameters: any = {};

    if (requestParameters.sellerUserId !== undefined) {
      queryParameters['sellerUserId'] = requestParameters.sellerUserId;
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
      path: `/v1/cosm/pegs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmPegsResponseFromJSON(jsonValue));
  }

  /**
   * A peg holds a CBX ask at a dollar target. `lastReason` says what the last cycle did: repriced, no_rate, below_threshold, clamped_floor, clamped_ceiling or clamped_change. A seller asking why their price has not moved deserves an answer that is not “it should have”. The repricer reads a 24h MINIMUM rate, never spot — tracking spot would let somebody pump CBX, watch the ask drop, and pay with cheaply bought tokens.
   * CBX-pegged listings and why each last moved.
   */
  async listCosmPegs(requestParameters: ListCosmPegsRequest, initOverrides?: RequestInit): Promise<ListCosmPegsResponse> {
    const response = await this.listCosmPegsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `demanded` is what activity would have earned at full rate; `emitted` is what was actually credited. Both are reported because storing only the second would make a refusal indistinguishable from a quiet rate cut. `ceilingBound` should be rare — the governor is the emission rate itself, which is a share of transaction value, so the ceiling binding means an anomaly rather than a busy week.
   * Per-epoch emission against the backstop.
   */
  async listCosmSupplyEpochsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmSupplyEpochsResponse>> {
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
      path: `/v1/cosm/supply/epochs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmSupplyEpochsResponseFromJSON(jsonValue));
  }

  /**
   * `demanded` is what activity would have earned at full rate; `emitted` is what was actually credited. Both are reported because storing only the second would make a refusal indistinguishable from a quiet rate cut. `ceilingBound` should be rare — the governor is the emission rate itself, which is a share of transaction value, so the ceiling binding means an anomaly rather than a busy week.
   * Per-epoch emission against the backstop.
   */
  async listCosmSupplyEpochs(initOverrides?: RequestInit): Promise<ListCosmSupplyEpochsResponse> {
    const response = await this.listCosmSupplyEpochsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Indexed on CUMULATIVE MINTED, which is monotonic and which nothing anybody does can move backwards. Net circulating supply would be self-correcting against a healthy sink and would also be reflexive — burning to hold the taper back would become a strategy. A schedule nobody can game beats a clever loop. The final step is a floor, not zero: a terminating schedule is a loyalty programme with an expiry date, where the last cohort to join earns nothing.
   * The published emission taper. Fixed years ahead.
   */
  async listCosmSupplyScheduleRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmSupplyScheduleResponse>> {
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
      path: `/v1/cosm/supply/schedule`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmSupplyScheduleResponseFromJSON(jsonValue));
  }

  /**
   * Indexed on CUMULATIVE MINTED, which is monotonic and which nothing anybody does can move backwards. Net circulating supply would be self-correcting against a healthy sink and would also be reflexive — burning to hold the taper back would become a strategy. A schedule nobody can game beats a clever loop. The final step is a floor, not zero: a terminating schedule is a loyalty programme with an expiry date, where the last cohort to join earns nothing.
   * The published emission taper. Fixed years ahead.
   */
  async listCosmSupplySchedule(initOverrides?: RequestInit): Promise<ListCosmSupplyScheduleResponse> {
    const response = await this.listCosmSupplyScheduleRaw(initOverrides);
    return await response.value();
  }

  /**
   * Owning a cosmetic is what permits setting the room value it claims. Values no SKU claims — the stock walls, floors and themes — are free and are not listed here. Paint a picker from this rather than discovering a refusal on submit: the redecorate endpoint returns the locked items by name so a swatch can be greyed out instead.
   * Which spatial cosmetic values this subject may apply.
   */
  async listCosmUnlocksRaw(requestParameters: ListCosmUnlocksRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmUnlocksResponse>> {
    if (requestParameters.subjectId === null || requestParameters.subjectId === undefined) {
      throw new runtime.RequiredError('subjectId','Required parameter requestParameters.subjectId was null or undefined when calling listCosmUnlocks.');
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
      path: `/v1/cosm/unlocks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmUnlocksResponseFromJSON(jsonValue));
  }

  /**
   * Owning a cosmetic is what permits setting the room value it claims. Values no SKU claims — the stock walls, floors and themes — are free and are not listed here. Paint a picker from this rather than discovering a refusal on submit: the redecorate endpoint returns the locked items by name so a swatch can be greyed out instead.
   * Which spatial cosmetic values this subject may apply.
   */
  async listCosmUnlocks(requestParameters: ListCosmUnlocksRequest, initOverrides?: RequestInit): Promise<ListCosmUnlocksResponse> {
    const response = await this.listCosmUnlocksRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * COSM does not leave the platform yet. `open` is false and `outstanding` lists the preconditions still to be met: an audited minter, a securities opinion, a money-transmission review, and the emission invariant proven under real volume. None of them has a date, so do not present one. The endpoint exists so a client can show that state honestly rather than hiding the feature and surprising somebody later.
   * Withdrawal history, and whether withdrawals are open at all.
   */
  async listCosmWithdrawalsRaw(requestParameters: ListCosmWithdrawalsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCosmWithdrawalsResponse>> {
    if (requestParameters.subjectId === null || requestParameters.subjectId === undefined) {
      throw new runtime.RequiredError('subjectId','Required parameter requestParameters.subjectId was null or undefined when calling listCosmWithdrawals.');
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
      path: `/v1/cosm/withdrawals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCosmWithdrawalsResponseFromJSON(jsonValue));
  }

  /**
   * COSM does not leave the platform yet. `open` is false and `outstanding` lists the preconditions still to be met: an audited minter, a securities opinion, a money-transmission review, and the emission invariant proven under real volume. None of them has a date, so do not present one. The endpoint exists so a client can show that state honestly rather than hiding the feature and surprising somebody later.
   * Withdrawal history, and whether withdrawals are open at all.
   */
  async listCosmWithdrawals(requestParameters: ListCosmWithdrawalsRequest, initOverrides?: RequestInit): Promise<ListCosmWithdrawalsResponse> {
    const response = await this.listCosmWithdrawalsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A cosmetic can gate a spatial control — a theme, a prop, a room feature — by naming a key/value pair the scene reads. Both or neither: a key with no value would claim EVERY value of that key and silently gate the whole control, so passing one without the other clears both. Pass two nulls to remove the gate entirely, which makes the control free for everyone. Treasury scope — this changes what every holder can reach, not one subject.
   * Set (or clear) what a cosmetic unlocks spatially.
   */
  async updateCosmCosmeticUnlockRaw(requestParameters: UpdateCosmCosmeticUnlockOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateCosmCosmeticUnlockResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateCosmCosmeticUnlock.');
    }

    if (requestParameters.updateCosmCosmeticUnlockRequest === null || requestParameters.updateCosmCosmeticUnlockRequest === undefined) {
      throw new runtime.RequiredError('updateCosmCosmeticUnlockRequest','Required parameter requestParameters.updateCosmCosmeticUnlockRequest was null or undefined when calling updateCosmCosmeticUnlock.');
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
      path: `/v1/cosm/cosmetics/{id}/unlock`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateCosmCosmeticUnlockRequestToJSON(requestParameters.updateCosmCosmeticUnlockRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateCosmCosmeticUnlockResponseFromJSON(jsonValue));
  }

  /**
   * A cosmetic can gate a spatial control — a theme, a prop, a room feature — by naming a key/value pair the scene reads. Both or neither: a key with no value would claim EVERY value of that key and silently gate the whole control, so passing one without the other clears both. Pass two nulls to remove the gate entirely, which makes the control free for everyone. Treasury scope — this changes what every holder can reach, not one subject.
   * Set (or clear) what a cosmetic unlocks spatially.
   */
  async updateCosmCosmeticUnlock(requestParameters: UpdateCosmCosmeticUnlockOperationRequest, initOverrides?: RequestInit): Promise<UpdateCosmCosmeticUnlockResponse> {
    const response = await this.updateCosmCosmeticUnlockRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Holds a CBX ask at a dollar target, repriced hourly against a 24h MINIMUM rate. Three bounds, each for a different failure: `maxChangeBps` stops one bad reading posting an absurd ask (it converges over cycles instead), `floorBaseUnits` and `ceilingBaseUnits` are YOUR limits so a sustained real move never posts a price you did not consider, and `minChangeBps` stops the ask being rewritten for a fraction of a percent. Accepting CBX means holding CBX. The peg protects the dollar value of the ASK; it cannot protect the value of tokens once you have them.
   * Set or update a CBX price peg. OFF unless you turn it on.
   */
  async updateCosmPegRaw(requestParameters: UpdateCosmPegOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateCosmPegResponse>> {
    if (requestParameters.updateCosmPegRequest === null || requestParameters.updateCosmPegRequest === undefined) {
      throw new runtime.RequiredError('updateCosmPegRequest','Required parameter requestParameters.updateCosmPegRequest was null or undefined when calling updateCosmPeg.');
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
      path: `/v1/cosm/pegs`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateCosmPegRequestToJSON(requestParameters.updateCosmPegRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateCosmPegResponseFromJSON(jsonValue));
  }

  /**
   * Holds a CBX ask at a dollar target, repriced hourly against a 24h MINIMUM rate. Three bounds, each for a different failure: `maxChangeBps` stops one bad reading posting an absurd ask (it converges over cycles instead), `floorBaseUnits` and `ceilingBaseUnits` are YOUR limits so a sustained real move never posts a price you did not consider, and `minChangeBps` stops the ask being rewritten for a fraction of a percent. Accepting CBX means holding CBX. The peg protects the dollar value of the ASK; it cannot protect the value of tokens once you have them.
   * Set or update a CBX price peg. OFF unless you turn it on.
   */
  async updateCosmPeg(requestParameters: UpdateCosmPegOperationRequest, initOverrides?: RequestInit): Promise<UpdateCosmPegResponse> {
    const response = await this.updateCosmPegRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListCosmAttestationsKindEnum {
  CosmEmission = 'cosm_emission',
  CbxLiability = 'cbx_liability'
}
export enum ListCosmCosmeticsTierEnum {
  Premium = 'premium',
  Earned = 'earned',
  StakeExclusive = 'stake_exclusive'
}
