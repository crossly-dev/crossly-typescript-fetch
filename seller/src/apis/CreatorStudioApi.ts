import * as runtime from '../runtime.ts';
import {
  CreateCreatorCardGamePublishResponse,
  CreateCreatorCardGamePublishResponseFromJSON,
  CreateCreatorCardGamePublishResponseToJSON,
  CreateCreatorCardSetArtRequest,
  CreateCreatorCardSetArtRequestFromJSON,
  CreateCreatorCardSetArtRequestToJSON,
  CreateCreatorCardSetPublishResponse,
  CreateCreatorCardSetPublishResponseFromJSON,
  CreateCreatorCardSetPublishResponseToJSON,
  CreateCreatorCardSetRequest,
  CreateCreatorCardSetRequestFromJSON,
  CreateCreatorCardSetRequestToJSON,
  CreateCreatorCreationSubmitRequest,
  CreateCreatorCreationSubmitRequestFromJSON,
  CreateCreatorCreationSubmitRequestToJSON,
  CreateCreatorCreationSubmitResponse,
  CreateCreatorCreationSubmitResponseFromJSON,
  CreateCreatorCreationSubmitResponseToJSON,
  CreateCreatorImportCommitResponse,
  CreateCreatorImportCommitResponseFromJSON,
  CreateCreatorImportCommitResponseToJSON,
  CreateCreatorImportRequest,
  CreateCreatorImportRequestFromJSON,
  CreateCreatorImportRequestToJSON,
  CreateCreatorItemModelCheckRequest,
  CreateCreatorItemModelCheckRequestFromJSON,
  CreateCreatorItemModelCheckRequestToJSON,
  CreateCreatorItemModelCheckResponse,
  CreateCreatorItemModelCheckResponseFromJSON,
  CreateCreatorItemModelCheckResponseToJSON,
  CreateCreatorItemModelRequest,
  CreateCreatorItemModelRequestFromJSON,
  CreateCreatorItemModelRequestToJSON,
  CreateCreatorItemPreviewResponse,
  CreateCreatorItemPreviewResponseFromJSON,
  CreateCreatorItemPreviewResponseToJSON,
  CreateCreatorItemWearableRequest,
  CreateCreatorItemWearableRequestFromJSON,
  CreateCreatorItemWearableRequestToJSON,
  CreateCreatorItemWearableSubmitRequest,
  CreateCreatorItemWearableSubmitRequestFromJSON,
  CreateCreatorItemWearableSubmitRequestToJSON,
  CreateCreatorReviewReplyRequest,
  CreateCreatorReviewReplyRequestFromJSON,
  CreateCreatorReviewReplyRequestToJSON,
  CreatorCardGameResponse,
  CreatorCardGameResponseFromJSON,
  CreatorCardGameResponseToJSON,
  CreatorCardSetResponse,
  CreatorCardSetResponseFromJSON,
  CreatorCardSetResponseToJSON,
  CreatorItemModelResponse,
  CreatorItemModelResponseFromJSON,
  CreatorItemModelResponseToJSON,
  CreatorItemWearableResponse,
  CreatorItemWearableResponseFromJSON,
  CreatorItemWearableResponseToJSON,
  CreatorReviewResponse,
  CreatorReviewResponseFromJSON,
  CreatorReviewResponseToJSON,
  GetCreatorCardSetProgressResponse,
  GetCreatorCardSetProgressResponseFromJSON,
  GetCreatorCardSetProgressResponseToJSON,
  GetCreatorCollectionPerkResponse,
  GetCreatorCollectionPerkResponseFromJSON,
  GetCreatorCollectionPerkResponseToJSON,
  GetCreatorCollectionResponse,
  GetCreatorCollectionResponseFromJSON,
  GetCreatorCollectionResponseToJSON,
  GetCreatorCreationResponse,
  GetCreatorCreationResponseFromJSON,
  GetCreatorCreationResponseToJSON,
  GetCreatorCreationStatusResponse,
  GetCreatorCreationStatusResponseFromJSON,
  GetCreatorCreationStatusResponseToJSON,
  GetCreatorEarningReconcileResponse,
  GetCreatorEarningReconcileResponseFromJSON,
  GetCreatorEarningReconcileResponseToJSON,
  GetCreatorImportResponse,
  GetCreatorImportResponseFromJSON,
  GetCreatorImportResponseToJSON,
  GetCreatorItemTemplateResponse,
  GetCreatorItemTemplateResponseFromJSON,
  GetCreatorItemTemplateResponseToJSON,
  GetCreatorMintingResponse,
  GetCreatorMintingResponseFromJSON,
  GetCreatorMintingResponseToJSON,
  GetCreatorOverviewResponse,
  GetCreatorOverviewResponseFromJSON,
  GetCreatorOverviewResponseToJSON,
  GetCreatorTemplateResponse,
  GetCreatorTemplateResponseFromJSON,
  GetCreatorTemplateResponseToJSON,
  ListCreatorCardGamesResponse,
  ListCreatorCardGamesResponseFromJSON,
  ListCreatorCardGamesResponseToJSON,
  ListCreatorCardSetsResponse,
  ListCreatorCardSetsResponseFromJSON,
  ListCreatorCardSetsResponseToJSON,
  ListCreatorCreationReviewsResponse,
  ListCreatorCreationReviewsResponseFromJSON,
  ListCreatorCreationReviewsResponseToJSON,
  ListCreatorCreationsResponse,
  ListCreatorCreationsResponseFromJSON,
  ListCreatorCreationsResponseToJSON,
  ListCreatorEarningTrendResponse,
  ListCreatorEarningTrendResponseFromJSON,
  ListCreatorEarningTrendResponseToJSON,
  ListCreatorEarningsResponse,
  ListCreatorEarningsResponseFromJSON,
  ListCreatorEarningsResponseToJSON,
  ListCreatorItemModelsResponse,
  ListCreatorItemModelsResponseFromJSON,
  ListCreatorItemModelsResponseToJSON,
  ListCreatorItemWearablesResponse,
  ListCreatorItemWearablesResponseFromJSON,
  ListCreatorItemWearablesResponseToJSON,
  ListCreatorItemsResponse,
  ListCreatorItemsResponseFromJSON,
  ListCreatorItemsResponseToJSON,
  ListCreatorReviewsResponse,
  ListCreatorReviewsResponseFromJSON,
  ListCreatorReviewsResponseToJSON,
  ReasonRequest,
  ReasonRequestFromJSON,
  ReasonRequestToJSON,
  ReasonRequest2,
  ReasonRequest2FromJSON,
  ReasonRequest2ToJSON,
  UpdateCreatorItemWearableRequest,
  UpdateCreatorItemWearableRequestFromJSON,
  UpdateCreatorItemWearableRequestToJSON,
} from '../models/index.ts';

export interface CreateCreatorCardGameCheckRequest {
  id: string;
}

export interface CreateCreatorCardGamePublishRequest {
  id: string;
}

export interface CreateCreatorCardSetOperationRequest {
  createCreatorCardSetRequest?: CreateCreatorCardSetRequest;
}

export interface CreateCreatorCardSetArtOperationRequest {
  id: string;
  slug: string;
  createCreatorCardSetArtRequest?: CreateCreatorCardSetArtRequest;
}

export interface CreateCreatorCardSetCheckRequest {
  id: string;
}

export interface CreateCreatorCardSetPublishRequest {
  id: string;
}

export interface CreateCreatorCreationSubmitOperationRequest {
  format: string;
  id: string;
  createCreatorCreationSubmitRequest?: CreateCreatorCreationSubmitRequest;
}

export interface CreateCreatorImportOperationRequest {
  createCreatorImportRequest?: CreateCreatorImportRequest;
}

export interface CreateCreatorImportCommitRequest {
  id: string;
}

export interface CreateCreatorItemModelOperationRequest {
  createCreatorItemModelRequest?: CreateCreatorItemModelRequest;
}

export interface CreateCreatorItemModelCheckOperationRequest {
  createCreatorItemModelCheckRequest?: CreateCreatorItemModelCheckRequest;
}

export interface CreateCreatorItemModelSubmitRequest {
  id: string;
}

export interface CreateCreatorItemPreviewRequest {
  createCreatorCardSetArtRequest?: CreateCreatorCardSetArtRequest;
}

export interface CreateCreatorItemWearableOperationRequest {
  createCreatorItemWearableRequest?: CreateCreatorItemWearableRequest;
}

export interface CreateCreatorItemWearableSubmitOperationRequest {
  id: string;
  createCreatorItemWearableSubmitRequest?: CreateCreatorItemWearableSubmitRequest;
}

export interface CreateCreatorReviewHideRequest {
  reviewId: string;
  reasonRequest2?: ReasonRequest2;
}

export interface CreateCreatorReviewReplyOperationRequest {
  reviewId: string;
  createCreatorReviewReplyRequest?: CreateCreatorReviewReplyRequest;
}

export interface CreateCreatorReviewReportRequest {
  reviewId: string;
  reasonRequest?: ReasonRequest;
}

export interface CreateCreatorReviewUnhideRequest {
  reviewId: string;
}

export interface DeleteCreatorCardGameRequest {
  id: string;
}

export interface DeleteCreatorCardSetRequest {
  id: string;
}

export interface DeleteCreatorItemModelRequest {
  id: string;
}

export interface DeleteCreatorItemWearableRequest {
  id: string;
}

export interface GetCreatorCardGameRequest {
  id: string;
}

export interface GetCreatorCardSetRequest {
  id: string;
}

export interface GetCreatorCardSetProgressRequest {
  id: string;
}

export interface GetCreatorCollectionRequest {
  collectionId: string;
}

export interface GetCreatorCollectionPerkRequest {
  collectionId: string;
}

export interface GetCreatorCreationRequest {
  format: string;
  id: string;
}

export interface GetCreatorCreationStatusRequest {
  format: string;
  id: string;
}

export interface GetCreatorEarningExportRequest {
  format?: GetCreatorEarningExportFormatEnum;
  rail?: GetCreatorEarningExportRailEnum;
  source?: GetCreatorEarningExportSourceEnum;
  state?: GetCreatorEarningExportStateEnum;
  group?: GetCreatorEarningExportGroupEnum;
  gameId?: string;
  from?: Date;
  to?: Date;
}

export interface GetCreatorImportRequest {
  id: string;
}

export interface GetCreatorItemModelRequest {
  id: string;
}

export interface GetCreatorItemWearableRequest {
  id: string;
}

export interface GetCreatorTemplateRequest {
  format: string;
}

export interface GetCreatorTemplateZipRequest {
  format: string;
}

export interface ListCreatorCreationReviewsRequest {
  format: string;
  id: string;
  cursor?: string;
  limit?: number;
}

export interface ListCreatorCreationsRequest {
  kind?: ListCreatorCreationsKindEnum;
  format?: ListCreatorCreationsFormatEnum;
  status?: ListCreatorCreationsStatusEnum;
  collection?: string;
  q?: string;
}

export interface ListCreatorEarningTrendRequest {
  bucket?: ListCreatorEarningTrendBucketEnum;
  rail?: ListCreatorEarningTrendRailEnum;
  group?: ListCreatorEarningTrendGroupEnum;
  gameId?: string;
  from?: Date;
  to?: Date;
}

export interface ListCreatorEarningsRequest {
  rail?: ListCreatorEarningsRailEnum;
  source?: ListCreatorEarningsSourceEnum;
  group?: ListCreatorEarningsGroupEnum;
  gameId?: string;
  state?: ListCreatorEarningsStateEnum;
  from?: Date;
  to?: Date;
  cursor?: string;
  limit?: number;
}

export interface ListCreatorItemsRequest {
  kind?: ListCreatorItemsKindEnum;
  status?: ListCreatorItemsStatusEnum;
  rail?: ListCreatorItemsRailEnum;
}

export interface ListCreatorReviewsRequest {
  kind?: ListCreatorReviewsKindEnum;
  state?: ListCreatorReviewsStateEnum;
  limit?: number;
}

export interface UpdateCreatorCardGameRequest {
  id: string;
}

export interface UpdateCreatorCardSetRequest {
  id: string;
}

export interface UpdateCreatorCollectionPerkRequest {
  collectionId: string;
}

export interface UpdateCreatorItemWearableOperationRequest {
  id: string;
  updateCreatorItemWearableRequest?: UpdateCreatorItemWearableRequest;
}

export class CreatorStudioApi extends runtime.BaseAPI {

  /**
   * Compose a card game from your card sets: a game id, its own set code, a name and the set ids; optionally the deck size (8-40), copies per card (1-4), the win condition (most points, or first to N) and the cover (a card with art, or a colour). Paid seller plans only.
   */
  async createCreatorCardGameRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorCardGameResponse>> {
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
      path: `/v1/creator/cards/games`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorCardGameResponseFromJSON(jsonValue));
  }

  /**
   * Compose a card game from your card sets: a game id, its own set code, a name and the set ids; optionally the deck size (8-40), copies per card (1-4), the win condition (most points, or first to N) and the cover (a card with art, or a colour). Paid seller plans only.
   */
  async createCreatorCardGame(initOverrides?: RequestInit): Promise<CreatorCardGameResponse> {
    const response = await this.createCreatorCardGameRaw(initOverrides);
    return await response.value();
  }

  /**
   * The full check publish runs: issues, tcgStaticConformance and bot-vs-bot games of the composed rules.
   */
  async createCreatorCardGameCheckRaw(requestParameters: CreateCreatorCardGameCheckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorCardGameResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCreatorCardGameCheck.');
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
      path: `/v1/creator/cards/games/{id}/check`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorCardGameResponseFromJSON(jsonValue));
  }

  /**
   * The full check publish runs: issues, tcgStaticConformance and bot-vs-bot games of the composed rules.
   */
  async createCreatorCardGameCheck(requestParameters: CreateCreatorCardGameCheckRequest, initOverrides?: RequestInit): Promise<CreatorCardGameResponse> {
    const response = await this.createCreatorCardGameCheckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish: the composition must pass its check; its cards, the composed rules, art and cover are packaged and submitted as a new immutable version for review, through the same intake as every card game.
   */
  async createCreatorCardGamePublishRaw(requestParameters: CreateCreatorCardGamePublishRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCreatorCardGamePublishResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCreatorCardGamePublish.');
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
      path: `/v1/creator/cards/games/{id}/publish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCreatorCardGamePublishResponseFromJSON(jsonValue));
  }

  /**
   * Publish: the composition must pass its check; its cards, the composed rules, art and cover are packaged and submitted as a new immutable version for review, through the same intake as every card game.
   */
  async createCreatorCardGamePublish(requestParameters: CreateCreatorCardGamePublishRequest, initOverrides?: RequestInit): Promise<CreateCreatorCardGamePublishResponse> {
    const response = await this.createCreatorCardGamePublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a card set: a game id (3-24 of a-z, 0-9, -), a set code (MG1) and a name. Answers a starter draft that already passes conformance. Paid seller plans only.
   */
  async createCreatorCardSetRaw(requestParameters: CreateCreatorCardSetOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorCardSetResponse>> {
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
      path: `/v1/creator/cards/sets`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorCardSetRequestToJSON(requestParameters.createCreatorCardSetRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorCardSetResponseFromJSON(jsonValue));
  }

  /**
   * Start a card set: a game id (3-24 of a-z, 0-9, -), a set code (MG1) and a name. Answers a starter draft that already passes conformance. Paid seller plans only.
   */
  async createCreatorCardSet(requestParameters: CreateCreatorCardSetOperationRequest = {}, initOverrides?: RequestInit): Promise<CreatorCardSetResponse> {
    const response = await this.createCreatorCardSetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One card\'s art: a PNG (base64, at most 1 MB and 2048 px), scanned and stored until the version is approved.
   */
  async createCreatorCardSetArtRaw(requestParameters: CreateCreatorCardSetArtOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorCardSetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCreatorCardSetArt.');
    }

    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createCreatorCardSetArt.');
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
      path: `/v1/creator/cards/sets/{id}/art/{slug}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorCardSetArtRequestToJSON(requestParameters.createCreatorCardSetArtRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorCardSetResponseFromJSON(jsonValue));
  }

  /**
   * One card\'s art: a PNG (base64, at most 1 MB and 2048 px), scanned and stored until the version is approved.
   */
  async createCreatorCardSetArt(requestParameters: CreateCreatorCardSetArtOperationRequest, initOverrides?: RequestInit): Promise<CreatorCardSetResponse> {
    const response = await this.createCreatorCardSetArtRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The full check publish runs: draft issues, tcgStaticConformance and bot-vs-bot games of the set.
   */
  async createCreatorCardSetCheckRaw(requestParameters: CreateCreatorCardSetCheckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorCardSetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCreatorCardSetCheck.');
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
      path: `/v1/creator/cards/sets/{id}/check`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorCardSetResponseFromJSON(jsonValue));
  }

  /**
   * The full check publish runs: draft issues, tcgStaticConformance and bot-vs-bot games of the set.
   */
  async createCreatorCardSetCheck(requestParameters: CreateCreatorCardSetCheckRequest, initOverrides?: RequestInit): Promise<CreatorCardSetResponse> {
    const response = await this.createCreatorCardSetCheckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish: the set must pass its check; it is packaged (game.json, cards.json, the designer rules, art) and submitted as a new immutable version for review, through the same intake as a hand-made card game.
   */
  async createCreatorCardSetPublishRaw(requestParameters: CreateCreatorCardSetPublishRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCreatorCardSetPublishResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCreatorCardSetPublish.');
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
      path: `/v1/creator/cards/sets/{id}/publish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCreatorCardSetPublishResponseFromJSON(jsonValue));
  }

  /**
   * Publish: the set must pass its check; it is packaged (game.json, cards.json, the designer rules, art) and submitted as a new immutable version for review, through the same intake as a hand-made card game.
   */
  async createCreatorCardSetPublish(requestParameters: CreateCreatorCardSetPublishRequest, initOverrides?: RequestInit): Promise<CreateCreatorCardSetPublishResponse> {
    const response = await this.createCreatorCardSetPublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send one creation to review through its format\'s own submit (wearable, model, decor, interactive, card: its whole set). Games are published from world-kit.
   */
  async createCreatorCreationSubmitRaw(requestParameters: CreateCreatorCreationSubmitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCreatorCreationSubmitResponse>> {
    if (requestParameters.format === null || requestParameters.format === undefined) {
      throw new runtime.RequiredError('format','Required parameter requestParameters.format was null or undefined when calling createCreatorCreationSubmit.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCreatorCreationSubmit.');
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
      path: `/v1/creator/creations/{format}/{id}/submit`.replace(`{${"format"}}`, encodeURIComponent(String(requestParameters.format))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorCreationSubmitRequestToJSON(requestParameters.createCreatorCreationSubmitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCreatorCreationSubmitResponseFromJSON(jsonValue));
  }

  /**
   * Send one creation to review through its format\'s own submit (wearable, model, decor, interactive, card: its whole set). Games are published from world-kit.
   */
  async createCreatorCreationSubmit(requestParameters: CreateCreatorCreationSubmitOperationRequest, initOverrides?: RequestInit): Promise<CreateCreatorCreationSubmitResponse> {
    const response = await this.createCreatorCreationSubmitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Validate a filled-in template (manifest text, CSV text, every path in the upload): issues with file, line and column, and a preview. Creates nothing.
   */
  async createCreatorImportRaw(requestParameters: CreateCreatorImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorImportResponse>> {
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
      path: `/v1/creator/imports`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorImportRequestToJSON(requestParameters.createCreatorImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorImportResponseFromJSON(jsonValue));
  }

  /**
   * Validate a filled-in template (manifest text, CSV text, every path in the upload): issues with file, line and column, and a preview. Creates nothing.
   */
  async createCreatorImport(requestParameters: CreateCreatorImportOperationRequest = {}, initOverrides?: RequestInit): Promise<GetCreatorImportResponse> {
    const response = await this.createCreatorImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create the drafts of a validated template upload (drafts only; nothing is submitted to review).
   */
  async createCreatorImportCommitRaw(requestParameters: CreateCreatorImportCommitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCreatorImportCommitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCreatorImportCommit.');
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
      path: `/v1/creator/imports/{id}/commit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCreatorImportCommitResponseFromJSON(jsonValue));
  }

  /**
   * Create the drafts of a validated template upload (drafts only; nothing is submitted to review).
   */
  async createCreatorImportCommit(requestParameters: CreateCreatorImportCommitRequest, initOverrides?: RequestInit): Promise<CreateCreatorImportCommitResponse> {
    const response = await this.createCreatorImportCommitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Upload a .glb (base64, 4 MB): validated, measured and stored (quarantined until approved). An over-budget model is refused with every failing number.
   */
  async createCreatorItemModelRaw(requestParameters: CreateCreatorItemModelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorItemModelResponse>> {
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
      path: `/v1/creator/items/models`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorItemModelRequestToJSON(requestParameters.createCreatorItemModelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorItemModelResponseFromJSON(jsonValue));
  }

  /**
   * Upload a .glb (base64, 4 MB): validated, measured and stored (quarantined until approved). An over-budget model is refused with every failing number.
   */
  async createCreatorItemModel(requestParameters: CreateCreatorItemModelOperationRequest = {}, initOverrides?: RequestInit): Promise<CreatorItemModelResponse> {
    const response = await this.createCreatorItemModelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The budget report for a .glb (base64), storing nothing: every limit (triangles, draw calls, texture edge per phone/desktop; size, nodes, meshes, images, animations; bones for wearables) with pass/fail, problems and LOD suggestions.
   */
  async createCreatorItemModelCheckRaw(requestParameters: CreateCreatorItemModelCheckOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCreatorItemModelCheckResponse>> {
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
      path: `/v1/creator/items/models/check`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorItemModelCheckRequestToJSON(requestParameters.createCreatorItemModelCheckRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCreatorItemModelCheckResponseFromJSON(jsonValue));
  }

  /**
   * The budget report for a .glb (base64), storing nothing: every limit (triangles, draw calls, texture edge per phone/desktop; size, nodes, meshes, images, animations; bones for wearables) with pass/fail, problems and LOD suggestions.
   */
  async createCreatorItemModelCheck(requestParameters: CreateCreatorItemModelCheckOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateCreatorItemModelCheckResponse> {
    const response = await this.createCreatorItemModelCheckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send an uploaded model to art review.
   */
  async createCreatorItemModelSubmitRaw(requestParameters: CreateCreatorItemModelSubmitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorItemModelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCreatorItemModelSubmit.');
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
      path: `/v1/creator/items/models/{id}/submit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorItemModelResponseFromJSON(jsonValue));
  }

  /**
   * Send an uploaded model to art review.
   */
  async createCreatorItemModelSubmit(requestParameters: CreateCreatorItemModelSubmitRequest, initOverrides?: RequestInit): Promise<CreatorItemModelResponse> {
    const response = await this.createCreatorItemModelSubmitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Upload a preview PNG (base64, at most 1 MB and 2048 px): parsed, scanned and stored on the Crossly CDN; answers its https URL.
   */
  async createCreatorItemPreviewRaw(requestParameters: CreateCreatorItemPreviewRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCreatorItemPreviewResponse>> {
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
      path: `/v1/creator/items/previews`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorCardSetArtRequestToJSON(requestParameters.createCreatorCardSetArtRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCreatorItemPreviewResponseFromJSON(jsonValue));
  }

  /**
   * Upload a preview PNG (base64, at most 1 MB and 2048 px): parsed, scanned and stored on the Crossly CDN; answers its https URL.
   */
  async createCreatorItemPreview(requestParameters: CreateCreatorItemPreviewRequest = {}, initOverrides?: RequestInit): Promise<CreateCreatorItemPreviewResponse> {
    const response = await this.createCreatorItemPreviewRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a wearable from a template: slug, name, colourways (panel -> #rrggbb), a COSM price and optional edition size. Text is filtered; answers the automated checks. Paid seller plans only.
   */
  async createCreatorItemWearableRaw(requestParameters: CreateCreatorItemWearableOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorItemWearableResponse>> {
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
      path: `/v1/creator/items/wearables`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorItemWearableRequestToJSON(requestParameters.createCreatorItemWearableRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorItemWearableResponseFromJSON(jsonValue));
  }

  /**
   * Start a wearable from a template: slug, name, colourways (panel -> #rrggbb), a COSM price and optional edition size. Text is filtered; answers the automated checks. Paid seller plans only.
   */
  async createCreatorItemWearable(requestParameters: CreateCreatorItemWearableOperationRequest = {}, initOverrides?: RequestInit): Promise<CreatorItemWearableResponse> {
    const response = await this.createCreatorItemWearableRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Submit a wearable whose checks pass: each colourway becomes a COSM design (inactive) filed for review. Needs an https preview image (POST /v1/creator/items/previews).
   */
  async createCreatorItemWearableSubmitRaw(requestParameters: CreateCreatorItemWearableSubmitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorItemWearableResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCreatorItemWearableSubmit.');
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
      path: `/v1/creator/items/wearables/{id}/submit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorItemWearableSubmitRequestToJSON(requestParameters.createCreatorItemWearableSubmitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorItemWearableResponseFromJSON(jsonValue));
  }

  /**
   * Submit a wearable whose checks pass: each colourway becomes a COSM design (inactive) filed for review. Needs an https preview image (POST /v1/creator/items/previews).
   */
  async createCreatorItemWearableSubmit(requestParameters: CreateCreatorItemWearableSubmitOperationRequest, initOverrides?: RequestInit): Promise<CreatorItemWearableResponse> {
    const response = await this.createCreatorItemWearableSubmitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Hide a buyer review from your public page (it is kept, and its rating still counts).
   */
  async createCreatorReviewHideRaw(requestParameters: CreateCreatorReviewHideRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorReviewResponse>> {
    if (requestParameters.reviewId === null || requestParameters.reviewId === undefined) {
      throw new runtime.RequiredError('reviewId','Required parameter requestParameters.reviewId was null or undefined when calling createCreatorReviewHide.');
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
      path: `/v1/creator/reviews/{reviewId}/hide`.replace(`{${"reviewId"}}`, encodeURIComponent(String(requestParameters.reviewId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: ReasonRequest2ToJSON(requestParameters.reasonRequest2),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorReviewResponseFromJSON(jsonValue));
  }

  /**
   * Hide a buyer review from your public page (it is kept, and its rating still counts).
   */
  async createCreatorReviewHide(requestParameters: CreateCreatorReviewHideRequest, initOverrides?: RequestInit): Promise<CreatorReviewResponse> {
    const response = await this.createCreatorReviewHideRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reply to a buyer review of your creation (or change your reply).
   */
  async createCreatorReviewReplyRaw(requestParameters: CreateCreatorReviewReplyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorReviewResponse>> {
    if (requestParameters.reviewId === null || requestParameters.reviewId === undefined) {
      throw new runtime.RequiredError('reviewId','Required parameter requestParameters.reviewId was null or undefined when calling createCreatorReviewReply.');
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
      path: `/v1/creator/reviews/{reviewId}/reply`.replace(`{${"reviewId"}}`, encodeURIComponent(String(requestParameters.reviewId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateCreatorReviewReplyRequestToJSON(requestParameters.createCreatorReviewReplyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorReviewResponseFromJSON(jsonValue));
  }

  /**
   * Reply to a buyer review of your creation (or change your reply).
   */
  async createCreatorReviewReply(requestParameters: CreateCreatorReviewReplyOperationRequest, initOverrides?: RequestInit): Promise<CreatorReviewResponse> {
    const response = await this.createCreatorReviewReplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Report a buyer review to Crossly (abuse, spam, not a real buyer).
   */
  async createCreatorReviewReportRaw(requestParameters: CreateCreatorReviewReportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorReviewResponse>> {
    if (requestParameters.reviewId === null || requestParameters.reviewId === undefined) {
      throw new runtime.RequiredError('reviewId','Required parameter requestParameters.reviewId was null or undefined when calling createCreatorReviewReport.');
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
      path: `/v1/creator/reviews/{reviewId}/report`.replace(`{${"reviewId"}}`, encodeURIComponent(String(requestParameters.reviewId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: ReasonRequestToJSON(requestParameters.reasonRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorReviewResponseFromJSON(jsonValue));
  }

  /**
   * Report a buyer review to Crossly (abuse, spam, not a real buyer).
   */
  async createCreatorReviewReport(requestParameters: CreateCreatorReviewReportRequest, initOverrides?: RequestInit): Promise<CreatorReviewResponse> {
    const response = await this.createCreatorReviewReportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Show a hidden buyer review on your page again.
   */
  async createCreatorReviewUnhideRaw(requestParameters: CreateCreatorReviewUnhideRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorReviewResponse>> {
    if (requestParameters.reviewId === null || requestParameters.reviewId === undefined) {
      throw new runtime.RequiredError('reviewId','Required parameter requestParameters.reviewId was null or undefined when calling createCreatorReviewUnhide.');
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
      path: `/v1/creator/reviews/{reviewId}/unhide`.replace(`{${"reviewId"}}`, encodeURIComponent(String(requestParameters.reviewId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorReviewResponseFromJSON(jsonValue));
  }

  /**
   * Show a hidden buyer review on your page again.
   */
  async createCreatorReviewUnhide(requestParameters: CreateCreatorReviewUnhideRequest, initOverrides?: RequestInit): Promise<CreatorReviewResponse> {
    const response = await this.createCreatorReviewUnhideRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a composed card game that was never published.
   */
  async deleteCreatorCardGameRaw(requestParameters: DeleteCreatorCardGameRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteCreatorCardGame.');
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
      path: `/v1/creator/cards/games/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Delete a composed card game that was never published.
   */
  async deleteCreatorCardGame(requestParameters: DeleteCreatorCardGameRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteCreatorCardGameRaw(requestParameters, initOverrides);
  }

  /**
   * Delete a set draft that was never published.
   */
  async deleteCreatorCardSetRaw(requestParameters: DeleteCreatorCardSetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteCreatorCardSet.');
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
      path: `/v1/creator/cards/sets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Delete a set draft that was never published.
   */
  async deleteCreatorCardSet(requestParameters: DeleteCreatorCardSetRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteCreatorCardSetRaw(requestParameters, initOverrides);
  }

  /**
   * Delete a draft or rejected model.
   */
  async deleteCreatorItemModelRaw(requestParameters: DeleteCreatorItemModelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteCreatorItemModel.');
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
      path: `/v1/creator/items/models/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Delete a draft or rejected model.
   */
  async deleteCreatorItemModel(requestParameters: DeleteCreatorItemModelRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteCreatorItemModelRaw(requestParameters, initOverrides);
  }

  /**
   * Delete a draft wearable.
   */
  async deleteCreatorItemWearableRaw(requestParameters: DeleteCreatorItemWearableRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteCreatorItemWearable.');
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
      path: `/v1/creator/items/wearables/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Delete a draft wearable.
   */
  async deleteCreatorItemWearable(requestParameters: DeleteCreatorItemWearableRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteCreatorItemWearableRaw(requestParameters, initOverrides);
  }

  /**
   * One composed card game with its check: issues by field and conformance problems.
   */
  async getCreatorCardGameRaw(requestParameters: GetCreatorCardGameRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorCardGameResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCreatorCardGame.');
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
      path: `/v1/creator/cards/games/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorCardGameResponseFromJSON(jsonValue));
  }

  /**
   * One composed card game with its check: issues by field and conformance problems.
   */
  async getCreatorCardGame(requestParameters: GetCreatorCardGameRequest, initOverrides?: RequestInit): Promise<CreatorCardGameResponse> {
    const response = await this.getCreatorCardGameRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One set draft with its check: draft issues by field and tcgStaticConformance problems.
   */
  async getCreatorCardSetRaw(requestParameters: GetCreatorCardSetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorCardSetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCreatorCardSet.');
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
      path: `/v1/creator/cards/sets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorCardSetResponseFromJSON(jsonValue));
  }

  /**
   * One set draft with its check: draft issues by field and tcgStaticConformance problems.
   */
  async getCreatorCardSet(requestParameters: GetCreatorCardSetRequest, initOverrides?: RequestInit): Promise<CreatorCardSetResponse> {
    const response = await this.getCreatorCardSetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A set\'s three steps: live on COSM, the mint threshold toward NFTs, and the print-run cost (trading_cards estimate) against production funding banked.
   */
  async getCreatorCardSetProgressRaw(requestParameters: GetCreatorCardSetProgressRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorCardSetProgressResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCreatorCardSetProgress.');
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
      path: `/v1/creator/cards/sets/{id}/progress`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorCardSetProgressResponseFromJSON(jsonValue));
  }

  /**
   * A set\'s three steps: live on COSM, the mint threshold toward NFTs, and the print-run cost (trading_cards estimate) against production funding banked.
   */
  async getCreatorCardSetProgress(requestParameters: GetCreatorCardSetProgressRequest, initOverrides?: RequestInit): Promise<GetCreatorCardSetProgressResponse> {
    const response = await this.getCreatorCardSetProgressRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One collection (a card set, a launch or a claimed contract): its six-stage road to the chain, the launch (phase timeline, proceeds, recent mints), sales by marketplace, royalty estimate, holders, its cards or creations with their earnings, holder perks set at mint, and which actions apply.
   */
  async getCreatorCollectionRaw(requestParameters: GetCreatorCollectionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorCollectionResponse>> {
    if (requestParameters.collectionId === null || requestParameters.collectionId === undefined) {
      throw new runtime.RequiredError('collectionId','Required parameter requestParameters.collectionId was null or undefined when calling getCreatorCollection.');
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
      path: `/v1/creator/collections/{collectionId}`.replace(`{${"collectionId"}}`, encodeURIComponent(String(requestParameters.collectionId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorCollectionResponseFromJSON(jsonValue));
  }

  /**
   * One collection (a card set, a launch or a claimed contract): its six-stage road to the chain, the launch (phase timeline, proceeds, recent mints), sales by marketplace, royalty estimate, holders, its cards or creations with their earnings, holder perks set at mint, and which actions apply.
   */
  async getCreatorCollection(requestParameters: GetCreatorCollectionRequest, initOverrides?: RequestInit): Promise<GetCreatorCollectionResponse> {
    const response = await this.getCreatorCollectionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A collection\'s holder perks (percent off at your shop, early access, a World item, a loyalty tier), whether they can be edited, and why not (a card set not started yet, a contract claimed from elsewhere).
   */
  async getCreatorCollectionPerkRaw(requestParameters: GetCreatorCollectionPerkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorCollectionPerkResponse>> {
    if (requestParameters.collectionId === null || requestParameters.collectionId === undefined) {
      throw new runtime.RequiredError('collectionId','Required parameter requestParameters.collectionId was null or undefined when calling getCreatorCollectionPerk.');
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
      path: `/v1/creator/collections/{collectionId}/perks`.replace(`{${"collectionId"}}`, encodeURIComponent(String(requestParameters.collectionId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorCollectionPerkResponseFromJSON(jsonValue));
  }

  /**
   * A collection\'s holder perks (percent off at your shop, early access, a World item, a loyalty tier), whether they can be edited, and why not (a card set not started yet, a contract claimed from elsewhere).
   */
  async getCreatorCollectionPerk(requestParameters: GetCreatorCollectionPerkRequest, initOverrides?: RequestInit): Promise<GetCreatorCollectionPerkResponse> {
    const response = await this.getCreatorCollectionPerkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One creation: its status timeline and review history, the files it uses, where it sells, its sales, its buyer reviews and its mint status.
   */
  async getCreatorCreationRaw(requestParameters: GetCreatorCreationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorCreationResponse>> {
    if (requestParameters.format === null || requestParameters.format === undefined) {
      throw new runtime.RequiredError('format','Required parameter requestParameters.format was null or undefined when calling getCreatorCreation.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCreatorCreation.');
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
      path: `/v1/creator/creations/{format}/{id}`.replace(`{${"format"}}`, encodeURIComponent(String(requestParameters.format))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorCreationResponseFromJSON(jsonValue));
  }

  /**
   * One creation: its status timeline and review history, the files it uses, where it sells, its sales, its buyer reviews and its mint status.
   */
  async getCreatorCreation(requestParameters: GetCreatorCreationRequest, initOverrides?: RequestInit): Promise<GetCreatorCreationResponse> {
    const response = await this.getCreatorCreationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Where one creation stands: its status, the reviewer\'s last note and its status timeline.
   */
  async getCreatorCreationStatusRaw(requestParameters: GetCreatorCreationStatusRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorCreationStatusResponse>> {
    if (requestParameters.format === null || requestParameters.format === undefined) {
      throw new runtime.RequiredError('format','Required parameter requestParameters.format was null or undefined when calling getCreatorCreationStatus.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCreatorCreationStatus.');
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
      path: `/v1/creator/creations/{format}/{id}/status`.replace(`{${"format"}}`, encodeURIComponent(String(requestParameters.format))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorCreationStatusResponseFromJSON(jsonValue));
  }

  /**
   * Where one creation stands: its status, the reviewer\'s last note and its status timeline.
   */
  async getCreatorCreationStatus(requestParameters: GetCreatorCreationStatusRequest, initOverrides?: RequestInit): Promise<GetCreatorCreationStatusResponse> {
    const response = await this.getCreatorCreationStatusRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Download your creator earnings: format=csv (every ledger row for the filter) or format=pdf (a statement with per-rail totals for the same filter: rail, source, group, gameId, state; period defaults to this month).
   */
  async getCreatorEarningExportRaw(requestParameters: GetCreatorEarningExportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<string>> {
    const queryParameters: any = {};

    if (requestParameters.format !== undefined) {
      queryParameters['format'] = requestParameters.format;
    }

    if (requestParameters.rail !== undefined) {
      queryParameters['rail'] = requestParameters.rail;
    }

    if (requestParameters.source !== undefined) {
      queryParameters['source'] = requestParameters.source;
    }

    if (requestParameters.state !== undefined) {
      queryParameters['state'] = requestParameters.state;
    }

    if (requestParameters.group !== undefined) {
      queryParameters['group'] = requestParameters.group;
    }

    if (requestParameters.gameId !== undefined) {
      queryParameters['gameId'] = requestParameters.gameId;
    }

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = (requestParameters.from as any).toISOString();
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = (requestParameters.to as any).toISOString();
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
      path: `/v1/creator/earnings/export`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.TextApiResponse(response) as any;
  }

  /**
   * Download your creator earnings: format=csv (every ledger row for the filter) or format=pdf (a statement with per-rail totals for the same filter: rail, source, group, gameId, state; period defaults to this month).
   */
  async getCreatorEarningExport(requestParameters: GetCreatorEarningExportRequest = {}, initOverrides?: RequestInit): Promise<string> {
    const response = await this.getCreatorEarningExportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reconcile your creator earnings: every source recomputed directly from its own ledger, side by side with the earnings view. ok is true when every source matches.
   */
  async getCreatorEarningReconcileRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorEarningReconcileResponse>> {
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
      path: `/v1/creator/earnings/reconcile`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorEarningReconcileResponseFromJSON(jsonValue));
  }

  /**
   * Reconcile your creator earnings: every source recomputed directly from its own ledger, side by side with the earnings view. ok is true when every source matches.
   */
  async getCreatorEarningReconcile(initOverrides?: RequestInit): Promise<GetCreatorEarningReconcileResponse> {
    const response = await this.getCreatorEarningReconcileRaw(initOverrides);
    return await response.value();
  }

  /**
   * A stored template validation.
   */
  async getCreatorImportRaw(requestParameters: GetCreatorImportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorImportResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCreatorImport.');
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
      path: `/v1/creator/imports/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorImportResponseFromJSON(jsonValue));
  }

  /**
   * A stored template validation.
   */
  async getCreatorImport(requestParameters: GetCreatorImportRequest, initOverrides?: RequestInit): Promise<GetCreatorImportResponse> {
    const response = await this.getCreatorImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One of your models with its budget report.
   */
  async getCreatorItemModelRaw(requestParameters: GetCreatorItemModelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorItemModelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCreatorItemModel.');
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
      path: `/v1/creator/items/models/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorItemModelResponseFromJSON(jsonValue));
  }

  /**
   * One of your models with its budget report.
   */
  async getCreatorItemModel(requestParameters: GetCreatorItemModelRequest, initOverrides?: RequestInit): Promise<CreatorItemModelResponse> {
    const response = await this.getCreatorItemModelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Wearable templates: each garment the Crossly avatar wears, its recolourable panels, default colours and measured cost (triangles, draw calls, bones, bytes, phone LOD), plus the per-wearable budget.
   */
  async getCreatorItemTemplateRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorItemTemplateResponse>> {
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
      path: `/v1/creator/items/templates`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorItemTemplateResponseFromJSON(jsonValue));
  }

  /**
   * Wearable templates: each garment the Crossly avatar wears, its recolourable panels, default colours and measured cost (triangles, draw calls, bones, bytes, phone LOD), plus the per-wearable budget.
   */
  async getCreatorItemTemplate(initOverrides?: RequestInit): Promise<GetCreatorItemTemplateResponse> {
    const response = await this.getCreatorItemTemplateRaw(initOverrides);
    return await response.value();
  }

  /**
   * One of your wearables with its checks, review state and note.
   */
  async getCreatorItemWearableRaw(requestParameters: GetCreatorItemWearableRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorItemWearableResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getCreatorItemWearable.');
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
      path: `/v1/creator/items/wearables/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorItemWearableResponseFromJSON(jsonValue));
  }

  /**
   * One of your wearables with its checks, review state and note.
   */
  async getCreatorItemWearable(requestParameters: GetCreatorItemWearableRequest, initOverrides?: RequestInit): Promise<CreatorItemWearableResponse> {
    const response = await this.getCreatorItemWearableRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Everything you take on chain as collection rows with a six-stage status (designed, eligible, drafted, deploying, live, ended): gettingReady and launched. Game items (source game_item: tradeable game products, NFT declarations for your games) carry href and gameId.
   */
  async getCreatorMintingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorMintingResponse>> {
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
      path: `/v1/creator/minting`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorMintingResponseFromJSON(jsonValue));
  }

  /**
   * Everything you take on chain as collection rows with a six-stage status (designed, eligible, drafted, deploying, live, ended): gettingReady and launched. Game items (source game_item: tradeable game products, NFT declarations for your games) carry href and gameId.
   */
  async getCreatorMinting(initOverrides?: RequestInit): Promise<GetCreatorMintingResponse> {
    const response = await this.getCreatorMintingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Creator Studio overview: earnings this month and last by rail, live creations, review queue, publish lock and next steps.
   */
  async getCreatorOverviewRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorOverviewResponse>> {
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
      path: `/v1/creator/overview`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorOverviewResponseFromJSON(jsonValue));
  }

  /**
   * Creator Studio overview: earnings this month and last by rail, live creations, review queue, publish lock and next steps.
   */
  async getCreatorOverview(initOverrides?: RequestInit): Promise<GetCreatorOverviewResponse> {
    const response = await this.getCreatorOverviewRaw(initOverrides);
    return await response.value();
  }

  /**
   * The template files for a format (wearable, model, decor, interactive, card_set): crossly-creation.json, creations.csv where it applies, and a README.
   */
  async getCreatorTemplateRaw(requestParameters: GetCreatorTemplateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorTemplateResponse>> {
    if (requestParameters.format === null || requestParameters.format === undefined) {
      throw new runtime.RequiredError('format','Required parameter requestParameters.format was null or undefined when calling getCreatorTemplate.');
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
      path: `/v1/creator/templates/{format}`.replace(`{${"format"}}`, encodeURIComponent(String(requestParameters.format))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorTemplateResponseFromJSON(jsonValue));
  }

  /**
   * The template files for a format (wearable, model, decor, interactive, card_set): crossly-creation.json, creations.csv where it applies, and a README.
   */
  async getCreatorTemplate(requestParameters: GetCreatorTemplateRequest, initOverrides?: RequestInit): Promise<GetCreatorTemplateResponse> {
    const response = await this.getCreatorTemplateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A format\'s template as a .zip download (the same files as GET /templates/:format, plus its empty folders).
   */
  async getCreatorTemplateZipRaw(requestParameters: GetCreatorTemplateZipRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<Blob>> {
    if (requestParameters.format === null || requestParameters.format === undefined) {
      throw new runtime.RequiredError('format','Required parameter requestParameters.format was null or undefined when calling getCreatorTemplateZip.');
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
      path: `/v1/creator/templates/{format}/zip`.replace(`{${"format"}}`, encodeURIComponent(String(requestParameters.format))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.BlobApiResponse(response);
  }

  /**
   * A format\'s template as a .zip download (the same files as GET /templates/:format, plus its empty folders).
   */
  async getCreatorTemplateZip(requestParameters: GetCreatorTemplateZipRequest, initOverrides?: RequestInit): Promise<Blob> {
    const response = await this.getCreatorTemplateZipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your card games composed from several card sets: the sets, deck size, copies per card, win condition and cover, each with its check.
   */
  async listCreatorCardGamesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorCardGamesResponse>> {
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
      path: `/v1/creator/cards/games`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorCardGamesResponseFromJSON(jsonValue));
  }

  /**
   * Your card games composed from several card sets: the sets, deck size, copies per card, win condition and cover, each with its check.
   */
  async listCreatorCardGames(initOverrides?: RequestInit): Promise<ListCreatorCardGamesResponse> {
    const response = await this.listCreatorCardGamesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your card set drafts, each with its road from COSM to print: live on COSM, the mint threshold (collectors, packs opened, resales) and the print-run cost against what NFT sales have banked.
   */
  async listCreatorCardSetsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorCardSetsResponse>> {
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
      path: `/v1/creator/cards/sets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorCardSetsResponseFromJSON(jsonValue));
  }

  /**
   * Your card set drafts, each with its road from COSM to print: live on COSM, the mint threshold (collectors, packs opened, resales) and the print-run cost against what NFT sales have banked.
   */
  async listCreatorCardSets(initOverrides?: RequestInit): Promise<ListCreatorCardSetsResponse> {
    const response = await this.listCreatorCardSetsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Buyer reviews of one creation, newest first (hidden ones included).
   */
  async listCreatorCreationReviewsRaw(requestParameters: ListCreatorCreationReviewsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorCreationReviewsResponse>> {
    if (requestParameters.format === null || requestParameters.format === undefined) {
      throw new runtime.RequiredError('format','Required parameter requestParameters.format was null or undefined when calling listCreatorCreationReviews.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listCreatorCreationReviews.');
    }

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
      path: `/v1/creator/creations/{format}/{id}/reviews`.replace(`{${"format"}}`, encodeURIComponent(String(requestParameters.format))).replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorCreationReviewsResponseFromJSON(jsonValue));
  }

  /**
   * Buyer reviews of one creation, newest first (hidden ones included).
   */
  async listCreatorCreationReviews(requestParameters: ListCreatorCreationReviewsRequest, initOverrides?: RequestInit): Promise<ListCreatorCreationReviewsResponse> {
    const response = await this.listCreatorCreationReviewsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every creation of your shop in one list: wearables, 3D objects, decor, interactive objects, each card of your card sets, Classic games and card games, with status, collection, rating, earnings and mint status.
   */
  async listCreatorCreationsRaw(requestParameters: ListCreatorCreationsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorCreationsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
    }

    if (requestParameters.format !== undefined) {
      queryParameters['format'] = requestParameters.format;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.collection !== undefined) {
      queryParameters['collection'] = requestParameters.collection;
    }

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
      path: `/v1/creator/creations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorCreationsResponseFromJSON(jsonValue));
  }

  /**
   * Every creation of your shop in one list: wearables, 3D objects, decor, interactive objects, each card of your card sets, Classic games and card games, with status, collection, rating, earnings and mint status.
   */
  async listCreatorCreations(requestParameters: ListCreatorCreationsRequest = {}, initOverrides?: RequestInit): Promise<ListCreatorCreationsResponse> {
    const response = await this.listCreatorCreationsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your creator earnings over time: net (available + paid) per day, week or month (UTC) and rail, for the same filter as the ledger. meta.totals holds the per-rail and per-source totals of that filter.
   */
  async listCreatorEarningTrendRaw(requestParameters: ListCreatorEarningTrendRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorEarningTrendResponse>> {
    const queryParameters: any = {};

    if (requestParameters.bucket !== undefined) {
      queryParameters['bucket'] = requestParameters.bucket;
    }

    if (requestParameters.rail !== undefined) {
      queryParameters['rail'] = requestParameters.rail;
    }

    if (requestParameters.group !== undefined) {
      queryParameters['group'] = requestParameters.group;
    }

    if (requestParameters.gameId !== undefined) {
      queryParameters['gameId'] = requestParameters.gameId;
    }

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = (requestParameters.from as any).toISOString();
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = (requestParameters.to as any).toISOString();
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
      path: `/v1/creator/earnings/trend`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorEarningTrendResponseFromJSON(jsonValue));
  }

  /**
   * Your creator earnings over time: net (available + paid) per day, week or month (UTC) and rail, for the same filter as the ledger. meta.totals holds the per-rail and per-source totals of that filter.
   */
  async listCreatorEarningTrend(requestParameters: ListCreatorEarningTrendRequest = {}, initOverrides?: RequestInit): Promise<ListCreatorEarningTrendResponse> {
    const response = await this.listCreatorEarningTrendRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your creator earnings ledger across every rail (cash, COSM, CBX), newest first. Each row names the source ledger row it is. meta.totals holds per-rail and per-source totals for the same filter; meta.nextCursor pages.
   */
  async listCreatorEarningsRaw(requestParameters: ListCreatorEarningsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorEarningsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.rail !== undefined) {
      queryParameters['rail'] = requestParameters.rail;
    }

    if (requestParameters.source !== undefined) {
      queryParameters['source'] = requestParameters.source;
    }

    if (requestParameters.group !== undefined) {
      queryParameters['group'] = requestParameters.group;
    }

    if (requestParameters.gameId !== undefined) {
      queryParameters['gameId'] = requestParameters.gameId;
    }

    if (requestParameters.state !== undefined) {
      queryParameters['state'] = requestParameters.state;
    }

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = (requestParameters.from as any).toISOString();
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = (requestParameters.to as any).toISOString();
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
      path: `/v1/creator/earnings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorEarningsResponseFromJSON(jsonValue));
  }

  /**
   * Your creator earnings ledger across every rail (cash, COSM, CBX), newest first. Each row names the source ledger row it is. meta.totals holds per-rail and per-source totals for the same filter; meta.nextCursor pages.
   */
  async listCreatorEarnings(requestParameters: ListCreatorEarningsRequest = {}, initOverrides?: RequestInit): Promise<ListCreatorEarningsResponse> {
    const response = await this.listCreatorEarningsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your uploaded 3D models with their budget reports and review state.
   */
  async listCreatorItemModelsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorItemModelsResponse>> {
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
      path: `/v1/creator/items/models`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorItemModelsResponseFromJSON(jsonValue));
  }

  /**
   * Your uploaded 3D models with their budget reports and review state.
   */
  async listCreatorItemModels(initOverrides?: RequestInit): Promise<ListCreatorItemModelsResponse> {
    const response = await this.listCreatorItemModelsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your wearables: drafts, in review, live or with changes requested, each with its automated checks and per-colourway designs.
   */
  async listCreatorItemWearablesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorItemWearablesResponse>> {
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
      path: `/v1/creator/items/wearables`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorItemWearablesResponseFromJSON(jsonValue));
  }

  /**
   * Your wearables: drafts, in review, live or with changes requested, each with its automated checks and per-colourway designs.
   */
  async listCreatorItemWearables(initOverrides?: RequestInit): Promise<ListCreatorItemWearablesResponse> {
    const response = await this.listCreatorItemWearablesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every creation of your shop — wearables, decor, uploaded 3D models, interactive objects, Classic games, card games (incl. unpublished designer sets), physical runs — with status, price and earnings.
   */
  async listCreatorItemsRaw(requestParameters: ListCreatorItemsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorItemsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.rail !== undefined) {
      queryParameters['rail'] = requestParameters.rail;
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
      path: `/v1/creator/items`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorItemsResponseFromJSON(jsonValue));
  }

  /**
   * Every creation of your shop — wearables, decor, uploaded 3D models, interactive objects, Classic games, card games (incl. unpublished designer sets), physical runs — with status, price and earnings.
   */
  async listCreatorItems(requestParameters: ListCreatorItemsRequest = {}, initOverrides?: RequestInit): Promise<ListCreatorItemsResponse> {
    const response = await this.listCreatorItemsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every creator submission (items, interactive objects, Classic games, card games) and its review decision with the reviewer note.
   */
  async listCreatorReviewsRaw(requestParameters: ListCreatorReviewsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCreatorReviewsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
    }

    if (requestParameters.state !== undefined) {
      queryParameters['state'] = requestParameters.state;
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
      path: `/v1/creator/reviews`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCreatorReviewsResponseFromJSON(jsonValue));
  }

  /**
   * Every creator submission (items, interactive objects, Classic games, card games) and its review decision with the reviewer note.
   */
  async listCreatorReviews(requestParameters: ListCreatorReviewsRequest = {}, initOverrides?: RequestInit): Promise<ListCreatorReviewsResponse> {
    const response = await this.listCreatorReviewsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save the whole composition: name, description, setTitle, the set ids, deck size, copies per card, win condition and cover. Every word goes through the text filter. Answers the check.
   */
  async updateCreatorCardGameRaw(requestParameters: UpdateCreatorCardGameRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorCardGameResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateCreatorCardGame.');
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
      path: `/v1/creator/cards/games/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorCardGameResponseFromJSON(jsonValue));
  }

  /**
   * Save the whole composition: name, description, setTitle, the set ids, deck size, copies per card, win condition and cover. Every word goes through the text filter. Answers the check.
   */
  async updateCreatorCardGame(requestParameters: UpdateCreatorCardGameRequest, initOverrides?: RequestInit): Promise<CreatorCardGameResponse> {
    const response = await this.updateCreatorCardGameRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save the whole draft: cards (name, type, rarity, rules text, flavour, power/draw/guard), COSM prices and supply, frame colours, print plan. Every word goes through the text filter. Art is merged: a card without `art` (or with art as read) keeps its stored art, `art: null` clears it; only the art upload sets art. Answers the check.
   */
  async updateCreatorCardSetRaw(requestParameters: UpdateCreatorCardSetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorCardSetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateCreatorCardSet.');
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
      path: `/v1/creator/cards/sets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorCardSetResponseFromJSON(jsonValue));
  }

  /**
   * Save the whole draft: cards (name, type, rarity, rules text, flavour, power/draw/guard), COSM prices and supply, frame colours, print plan. Every word goes through the text filter. Art is merged: a card without `art` (or with art as read) keeps its stored art, `art: null` clears it; only the art upload sets art. Answers the check.
   */
  async updateCreatorCardSet(requestParameters: UpdateCreatorCardSetRequest, initOverrides?: RequestInit): Promise<CreatorCardSetResponse> {
    const response = await this.updateCreatorCardSetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace a collection\'s holder perks: `{ perks: [...] }`, at most one of each type: percent_off { percent 1-50 }, early_access { hours 1-720 }, world_item { creationRef, name }, loyalty_tier { tierId, tierName } (one of your loyalty tiers), each with an optional note. 409 when the collection has no launch yet.
   */
  async updateCreatorCollectionPerkRaw(requestParameters: UpdateCreatorCollectionPerkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetCreatorCollectionPerkResponse>> {
    if (requestParameters.collectionId === null || requestParameters.collectionId === undefined) {
      throw new runtime.RequiredError('collectionId','Required parameter requestParameters.collectionId was null or undefined when calling updateCreatorCollectionPerk.');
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
      path: `/v1/creator/collections/{collectionId}/perks`.replace(`{${"collectionId"}}`, encodeURIComponent(String(requestParameters.collectionId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetCreatorCollectionPerkResponseFromJSON(jsonValue));
  }

  /**
   * Replace a collection\'s holder perks: `{ perks: [...] }`, at most one of each type: percent_off { percent 1-50 }, early_access { hours 1-720 }, world_item { creationRef, name }, loyalty_tier { tierId, tierName } (one of your loyalty tiers), each with an optional note. 409 when the collection has no launch yet.
   */
  async updateCreatorCollectionPerk(requestParameters: UpdateCreatorCollectionPerkRequest, initOverrides?: RequestInit): Promise<GetCreatorCollectionPerkResponse> {
    const response = await this.updateCreatorCollectionPerkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a draft wearable (name, description, colourways, price, edition). Submitted wearables are frozen.
   */
  async updateCreatorItemWearableRaw(requestParameters: UpdateCreatorItemWearableOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreatorItemWearableResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateCreatorItemWearable.');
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
      path: `/v1/creator/items/wearables/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateCreatorItemWearableRequestToJSON(requestParameters.updateCreatorItemWearableRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreatorItemWearableResponseFromJSON(jsonValue));
  }

  /**
   * Edit a draft wearable (name, description, colourways, price, edition). Submitted wearables are frozen.
   */
  async updateCreatorItemWearable(requestParameters: UpdateCreatorItemWearableOperationRequest, initOverrides?: RequestInit): Promise<CreatorItemWearableResponse> {
    const response = await this.updateCreatorItemWearableRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetCreatorEarningExportFormatEnum {
  Csv = 'csv',
  Pdf = 'pdf'
}
export enum GetCreatorEarningExportRailEnum {
  Cash = 'cash',
  Cosm = 'cosm',
  Cbx = 'cbx'
}
export enum GetCreatorEarningExportSourceEnum {
  ItemSale = 'item_sale',
  ClassicStore = 'classic_store',
  VaultCreatorCode = 'vault_creator_code',
  ItemRoyalty = 'item_royalty',
  CardSale = 'card_sale',
  ResaleRoyalty = 'resale_royalty',
  ProductionRoyalty = 'production_royalty',
  WorldPass = 'world_pass',
  WorldProduct = 'world_product',
  WorldSubscription = 'world_subscription',
  WorldPrivateServer = 'world_private_server',
  WorldPaidAccess = 'world_paid_access',
  WorldCommerceAffiliate = 'world_commerce_affiliate',
  ToolboxAsset = 'toolbox_asset',
  CreatorRewards = 'creator_rewards',
  WorldAds = 'world_ads'
}
export enum GetCreatorEarningExportStateEnum {
  Available = 'available',
  Paid = 'paid',
  Reversed = 'reversed'
}
export enum GetCreatorEarningExportGroupEnum {
  Creator = 'creator',
  Carnival = 'carnival',
  Toolbox = 'toolbox',
  Rewards = 'rewards',
  Physical = 'physical',
  Items = 'items',
  Cards = 'cards',
  Collections = 'collections',
  Royalties = 'royalties'
}
export enum ListCreatorCreationsKindEnum {
  Item = 'item',
  Decor = 'decor',
  Interactive = 'interactive',
  Card = 'card',
  Game = 'game'
}
export enum ListCreatorCreationsFormatEnum {
  Wearable = 'wearable',
  Model = 'model',
  Decor = 'decor',
  Interactive = 'interactive',
  Card = 'card',
  ClassicGame = 'classic_game',
  CardGame = 'card_game'
}
export enum ListCreatorCreationsStatusEnum {
  Draft = 'draft',
  Live = 'live',
  Paused = 'paused',
  InReview = 'in_review',
  ChangesRequested = 'changes_requested',
  Rejected = 'rejected',
  Retired = 'retired'
}
export enum ListCreatorEarningTrendBucketEnum {
  Day = 'day',
  Week = 'week',
  Month = 'month'
}
export enum ListCreatorEarningTrendRailEnum {
  Cash = 'cash',
  Cosm = 'cosm',
  Cbx = 'cbx'
}
export enum ListCreatorEarningTrendGroupEnum {
  Creator = 'creator',
  Carnival = 'carnival',
  Toolbox = 'toolbox',
  Rewards = 'rewards',
  Physical = 'physical',
  Items = 'items',
  Cards = 'cards',
  Collections = 'collections',
  Royalties = 'royalties'
}
export enum ListCreatorEarningsRailEnum {
  Cash = 'cash',
  Cosm = 'cosm',
  Cbx = 'cbx'
}
export enum ListCreatorEarningsSourceEnum {
  ItemSale = 'item_sale',
  ClassicStore = 'classic_store',
  VaultCreatorCode = 'vault_creator_code',
  ItemRoyalty = 'item_royalty',
  CardSale = 'card_sale',
  ResaleRoyalty = 'resale_royalty',
  ProductionRoyalty = 'production_royalty',
  WorldPass = 'world_pass',
  WorldProduct = 'world_product',
  WorldSubscription = 'world_subscription',
  WorldPrivateServer = 'world_private_server',
  WorldPaidAccess = 'world_paid_access',
  WorldCommerceAffiliate = 'world_commerce_affiliate',
  ToolboxAsset = 'toolbox_asset',
  CreatorRewards = 'creator_rewards',
  WorldAds = 'world_ads'
}
export enum ListCreatorEarningsGroupEnum {
  Creator = 'creator',
  Carnival = 'carnival',
  Toolbox = 'toolbox',
  Rewards = 'rewards',
  Physical = 'physical',
  Items = 'items',
  Cards = 'cards',
  Collections = 'collections',
  Royalties = 'royalties'
}
export enum ListCreatorEarningsStateEnum {
  Available = 'available',
  Paid = 'paid',
  Reversed = 'reversed'
}
export enum ListCreatorItemsKindEnum {
  Wearable = 'wearable',
  Decor = 'decor',
  Model = 'model',
  Interactive = 'interactive',
  ClassicGame = 'classic_game',
  CardGame = 'card_game',
  PhysicalRun = 'physical_run'
}
export enum ListCreatorItemsStatusEnum {
  Draft = 'draft',
  InReview = 'in_review',
  ChangesRequested = 'changes_requested',
  Live = 'live',
  Rejected = 'rejected',
  Retired = 'retired'
}
export enum ListCreatorItemsRailEnum {
  Cash = 'cash',
  Cosm = 'cosm'
}
export enum ListCreatorReviewsKindEnum {
  Item = 'item',
  Interactive = 'interactive',
  ClassicGame = 'classic_game',
  CardGame = 'card_game',
  Model = 'model',
  Toolbox = 'toolbox',
  Notification = 'notification',
  GameMedia = 'game_media'
}
export enum ListCreatorReviewsStateEnum {
  InReview = 'in_review',
  Approved = 'approved',
  Rejected = 'rejected',
  Withdrawn = 'withdrawn',
  Superseded = 'superseded'
}
