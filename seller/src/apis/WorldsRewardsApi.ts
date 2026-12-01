import * as runtime from '../runtime.ts';
import {
  CreateFundingDrawQuoteRequest,
  CreateFundingDrawQuoteRequestFromJSON,
  CreateFundingDrawQuoteRequestToJSON,
  CreateWorldExperienceRewardCloseResponse,
  CreateWorldExperienceRewardCloseResponseFromJSON,
  CreateWorldExperienceRewardCloseResponseToJSON,
  CreateWorldExperienceRewardDefinitionRequest,
  CreateWorldExperienceRewardDefinitionRequestFromJSON,
  CreateWorldExperienceRewardDefinitionRequestToJSON,
  CreateWorldExperienceRewardDefinitionResponse,
  CreateWorldExperienceRewardDefinitionResponseFromJSON,
  CreateWorldExperienceRewardDefinitionResponseToJSON,
  CreateWorldExperienceRewardDepositRequest,
  CreateWorldExperienceRewardDepositRequestFromJSON,
  CreateWorldExperienceRewardDepositRequestToJSON,
  CreateWorldExperienceRewardDepositResponse,
  CreateWorldExperienceRewardDepositResponseFromJSON,
  CreateWorldExperienceRewardDepositResponseToJSON,
  CreateWorldExperienceRewardTopupResponse,
  CreateWorldExperienceRewardTopupResponseFromJSON,
  CreateWorldExperienceRewardTopupResponseToJSON,
  CreateWorldSpaceJoinResponse,
  CreateWorldSpaceJoinResponseFromJSON,
  CreateWorldSpaceJoinResponseToJSON,
  GetWorldExperienceRewardResponse,
  GetWorldExperienceRewardResponseFromJSON,
  GetWorldExperienceRewardResponseToJSON,
  GetWorldRewardTopupResponse,
  GetWorldRewardTopupResponseFromJSON,
  GetWorldRewardTopupResponseToJSON,
  ListWorldExperienceRewardGrantsResponse,
  ListWorldExperienceRewardGrantsResponseFromJSON,
  ListWorldExperienceRewardGrantsResponseToJSON,
  ListWorldExperienceRewardLedgerResponse,
  ListWorldExperienceRewardLedgerResponseFromJSON,
  ListWorldExperienceRewardLedgerResponseToJSON,
  ListWorldExperienceRewardTopupsResponse,
  ListWorldExperienceRewardTopupsResponseFromJSON,
  ListWorldExperienceRewardTopupsResponseToJSON,
  UpdateWorldExperienceRewardDefinitionRequest,
  UpdateWorldExperienceRewardDefinitionRequestFromJSON,
  UpdateWorldExperienceRewardDefinitionRequestToJSON,
  UpdateWorldExperienceRewardPoolRequest,
  UpdateWorldExperienceRewardPoolRequestFromJSON,
  UpdateWorldExperienceRewardPoolRequestToJSON,
  UpdateWorldExperienceRewardPoolResponse,
  UpdateWorldExperienceRewardPoolResponseFromJSON,
  UpdateWorldExperienceRewardPoolResponseToJSON,
} from '../models/index.ts';

export interface CreateWorldExperienceRewardCloseRequest {
  experienceId: string;
}

export interface CreateWorldExperienceRewardDefinitionOperationRequest {
  experienceId: string;
  createWorldExperienceRewardDefinitionRequest?: CreateWorldExperienceRewardDefinitionRequest;
}

export interface CreateWorldExperienceRewardDepositOperationRequest {
  experienceId: string;
  createWorldExperienceRewardDepositRequest?: CreateWorldExperienceRewardDepositRequest;
}

export interface CreateWorldExperienceRewardTopupRequest {
  experienceId: string;
  createFundingDrawQuoteRequest?: CreateFundingDrawQuoteRequest;
}

export interface CreateWorldRewardTopupCancelRequest {
  topupId: string;
}

export interface GetWorldExperienceRewardRequest {
  experienceId: string;
}

export interface GetWorldRewardTopupRequest {
  topupId: string;
}

export interface ListWorldExperienceRewardGrantsRequest {
  experienceId: string;
  cursor?: string;
  limit?: number;
  sub?: string;
}

export interface ListWorldExperienceRewardLedgerRequest {
  experienceId: string;
  cursor?: string;
  limit?: number;
}

export interface ListWorldExperienceRewardTopupsRequest {
  experienceId: string;
}

export interface UpdateWorldExperienceRewardDefinitionOperationRequest {
  experienceId: string;
  rewardId: string;
  updateWorldExperienceRewardDefinitionRequest?: UpdateWorldExperienceRewardDefinitionRequest;
}

export interface UpdateWorldExperienceRewardPoolOperationRequest {
  experienceId: string;
  updateWorldExperienceRewardPoolRequest?: UpdateWorldExperienceRewardPoolRequest;
}

export class WorldsRewardsApi extends runtime.BaseAPI {

  /**
   * Close the pool: the unspent balance returns to your Crossly Carnival earnings. Free rewards keep working.
   */
  async createWorldExperienceRewardCloseRaw(requestParameters: CreateWorldExperienceRewardCloseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceRewardCloseResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceRewardClose.');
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
      path: `/v1/worlds/experiences/{experienceId}/rewards/close`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceRewardCloseResponseFromJSON(jsonValue));
  }

  /**
   * Close the pool: the unspent balance returns to your Crossly Carnival earnings. Free rewards keep working.
   */
  async createWorldExperienceRewardClose(requestParameters: CreateWorldExperienceRewardCloseRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceRewardCloseResponse> {
    const response = await this.createWorldExperienceRewardCloseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a reward scripts can grant: pin, emote, decor, item (your own COSM design), cosm or cbx (with an amount).
   */
  async createWorldExperienceRewardDefinitionRaw(requestParameters: CreateWorldExperienceRewardDefinitionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceRewardDefinitionResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceRewardDefinition.');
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
      path: `/v1/worlds/experiences/{experienceId}/rewards/definitions`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceRewardDefinitionRequestToJSON(requestParameters.createWorldExperienceRewardDefinitionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceRewardDefinitionResponseFromJSON(jsonValue));
  }

  /**
   * Add a reward scripts can grant: pin, emote, decor, item (your own COSM design), cosm or cbx (with an amount).
   */
  async createWorldExperienceRewardDefinition(requestParameters: CreateWorldExperienceRewardDefinitionOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceRewardDefinitionResponse> {
    const response = await this.createWorldExperienceRewardDefinitionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Move available Crossly Carnival earnings into the pool ($1-$10,000). Owner only; idempotent on idempotencyKey.
   */
  async createWorldExperienceRewardDepositRaw(requestParameters: CreateWorldExperienceRewardDepositOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceRewardDepositResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceRewardDeposit.');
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
      path: `/v1/worlds/experiences/{experienceId}/rewards/deposits`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceRewardDepositRequestToJSON(requestParameters.createWorldExperienceRewardDepositRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceRewardDepositResponseFromJSON(jsonValue));
  }

  /**
   * Move available Crossly Carnival earnings into the pool ($1-$10,000). Owner only; idempotent on idempotencyKey.
   */
  async createWorldExperienceRewardDeposit(requestParameters: CreateWorldExperienceRewardDepositOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceRewardDepositResponse> {
    const response = await this.createWorldExperienceRewardDepositRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open a card top-up ($5-$10,000 into the pool; the 2.9% + 30¢ card fee is added on top). Returns checkoutUrl, where the owner pays with Crossly checkout; the pool is credited once when the payment lands. Owner only.
   */
  async createWorldExperienceRewardTopupRaw(requestParameters: CreateWorldExperienceRewardTopupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceRewardTopupResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceRewardTopup.');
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
      path: `/v1/worlds/experiences/{experienceId}/rewards/topups`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateFundingDrawQuoteRequestToJSON(requestParameters.createFundingDrawQuoteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceRewardTopupResponseFromJSON(jsonValue));
  }

  /**
   * Open a card top-up ($5-$10,000 into the pool; the 2.9% + 30¢ card fee is added on top). Returns checkoutUrl, where the owner pays with Crossly checkout; the pool is credited once when the payment lands. Owner only.
   */
  async createWorldExperienceRewardTopup(requestParameters: CreateWorldExperienceRewardTopupRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceRewardTopupResponse> {
    const response = await this.createWorldExperienceRewardTopupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel an unpaid top-up sheet.
   */
  async createWorldRewardTopupCancelRaw(requestParameters: CreateWorldRewardTopupCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldSpaceJoinResponse>> {
    if (requestParameters.topupId === null || requestParameters.topupId === undefined) {
      throw new runtime.RequiredError('topupId','Required parameter requestParameters.topupId was null or undefined when calling createWorldRewardTopupCancel.');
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
      path: `/v1/worlds/rewards/topups/{topupId}/cancel`.replace(`{${"topupId"}}`, encodeURIComponent(String(requestParameters.topupId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldSpaceJoinResponseFromJSON(jsonValue));
  }

  /**
   * Cancel an unpaid top-up sheet.
   */
  async createWorldRewardTopupCancel(requestParameters: CreateWorldRewardTopupCancelRequest, initOverrides?: RequestInit): Promise<CreateWorldSpaceJoinResponse> {
    const response = await this.createWorldRewardTopupCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The funded reward pool: balance, reserved (owed) value, caps, today\'s grants, the reward catalogue and the published rates.
   */
  async getWorldExperienceRewardRaw(requestParameters: GetWorldExperienceRewardRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceRewardResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceReward.');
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
      path: `/v1/worlds/experiences/{experienceId}/rewards`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceRewardResponseFromJSON(jsonValue));
  }

  /**
   * The funded reward pool: balance, reserved (owed) value, caps, today\'s grants, the reward catalogue and the published rates.
   */
  async getWorldExperienceReward(requestParameters: GetWorldExperienceRewardRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceRewardResponse> {
    const response = await this.getWorldExperienceRewardRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One card top-up: its status (open, paying, paid, cancelled, expired, refused), amounts and the pool it funds.
   */
  async getWorldRewardTopupRaw(requestParameters: GetWorldRewardTopupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldRewardTopupResponse>> {
    if (requestParameters.topupId === null || requestParameters.topupId === undefined) {
      throw new runtime.RequiredError('topupId','Required parameter requestParameters.topupId was null or undefined when calling getWorldRewardTopup.');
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
      path: `/v1/worlds/rewards/topups/{topupId}`.replace(`{${"topupId"}}`, encodeURIComponent(String(requestParameters.topupId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldRewardTopupResponseFromJSON(jsonValue));
  }

  /**
   * One card top-up: its status (open, paying, paid, cancelled, expired, refused), amounts and the pool it funds.
   */
  async getWorldRewardTopup(requestParameters: GetWorldRewardTopupRequest, initOverrides?: RequestInit): Promise<GetWorldRewardTopupResponse> {
    const response = await this.getWorldRewardTopupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every grant, newest first: reward, player sub, amount, cost, status. Cursor-paged; ?sub= for one player.
   */
  async listWorldExperienceRewardGrantsRaw(requestParameters: ListWorldExperienceRewardGrantsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceRewardGrantsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceRewardGrants.');
    }

    const queryParameters: any = {};

    if (requestParameters.cursor !== undefined) {
      queryParameters['cursor'] = requestParameters.cursor;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.sub !== undefined) {
      queryParameters['sub'] = requestParameters.sub;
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
      path: `/v1/worlds/experiences/{experienceId}/rewards/grants`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceRewardGrantsResponseFromJSON(jsonValue));
  }

  /**
   * Every grant, newest first: reward, player sub, amount, cost, status. Cursor-paged; ?sub= for one player.
   */
  async listWorldExperienceRewardGrants(requestParameters: ListWorldExperienceRewardGrantsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceRewardGrantsResponse> {
    const response = await this.listWorldExperienceRewardGrantsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The pool\'s own ledger: deposits, grant draw-downs, refunds. Cursor-paged.
   */
  async listWorldExperienceRewardLedgerRaw(requestParameters: ListWorldExperienceRewardLedgerRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceRewardLedgerResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceRewardLedger.');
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
      path: `/v1/worlds/experiences/{experienceId}/rewards/ledger`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceRewardLedgerResponseFromJSON(jsonValue));
  }

  /**
   * The pool\'s own ledger: deposits, grant draw-downs, refunds. Cursor-paged.
   */
  async listWorldExperienceRewardLedger(requestParameters: ListWorldExperienceRewardLedgerRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceRewardLedgerResponse> {
    const response = await this.listWorldExperienceRewardLedgerRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Card top-ups of the reward pool, newest first: amount into the pool, card fee, status, what went back to the card.
   */
  async listWorldExperienceRewardTopupsRaw(requestParameters: ListWorldExperienceRewardTopupsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceRewardTopupsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceRewardTopups.');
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
      path: `/v1/worlds/experiences/{experienceId}/rewards/topups`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceRewardTopupsResponseFromJSON(jsonValue));
  }

  /**
   * Card top-ups of the reward pool, newest first: amount into the pool, card fee, status, what went back to the card.
   */
  async listWorldExperienceRewardTopups(requestParameters: ListWorldExperienceRewardTopupsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceRewardTopupsResponse> {
    const response = await this.listWorldExperienceRewardTopupsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a reward: name, description, image, amount, per-player daily cap, on/off. Key and kind never change.
   */
  async updateWorldExperienceRewardDefinitionRaw(requestParameters: UpdateWorldExperienceRewardDefinitionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceRewardDefinitionResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceRewardDefinition.');
    }

    if (requestParameters.rewardId === null || requestParameters.rewardId === undefined) {
      throw new runtime.RequiredError('rewardId','Required parameter requestParameters.rewardId was null or undefined when calling updateWorldExperienceRewardDefinition.');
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
      path: `/v1/worlds/experiences/{experienceId}/rewards/definitions/{rewardId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"rewardId"}}`, encodeURIComponent(String(requestParameters.rewardId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceRewardDefinitionRequestToJSON(requestParameters.updateWorldExperienceRewardDefinitionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceRewardDefinitionResponseFromJSON(jsonValue));
  }

  /**
   * Edit a reward: name, description, image, amount, per-player daily cap, on/off. Key and kind never change.
   */
  async updateWorldExperienceRewardDefinition(requestParameters: UpdateWorldExperienceRewardDefinitionOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceRewardDefinitionResponse> {
    const response = await this.updateWorldExperienceRewardDefinitionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set the pool\'s daily caps: total value per day, value and grant count per player per day.
   */
  async updateWorldExperienceRewardPoolRaw(requestParameters: UpdateWorldExperienceRewardPoolOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceRewardPoolResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceRewardPool.');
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
      path: `/v1/worlds/experiences/{experienceId}/rewards/pool`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceRewardPoolRequestToJSON(requestParameters.updateWorldExperienceRewardPoolRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceRewardPoolResponseFromJSON(jsonValue));
  }

  /**
   * Set the pool\'s daily caps: total value per day, value and grant count per player per day.
   */
  async updateWorldExperienceRewardPool(requestParameters: UpdateWorldExperienceRewardPoolOperationRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceRewardPoolResponse> {
    const response = await this.updateWorldExperienceRewardPoolRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
