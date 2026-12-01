import * as runtime from '../runtime.ts';
import {
  CreateTcgCreatorGameCheckResponse,
  CreateTcgCreatorGameCheckResponseFromJSON,
  CreateTcgCreatorGameCheckResponseToJSON,
  CreateTcgCreatorGamePackOpenResponse,
  CreateTcgCreatorGamePackOpenResponseFromJSON,
  CreateTcgCreatorGamePackOpenResponseToJSON,
  CreateTcgCreatorGameRequest,
  CreateTcgCreatorGameRequestFromJSON,
  CreateTcgCreatorGameRequestToJSON,
  CreateTcgCreatorGameResponse,
  CreateTcgCreatorGameResponseFromJSON,
  CreateTcgCreatorGameResponseToJSON,
  CreateTcgCreatorGameStarterRequest,
  CreateTcgCreatorGameStarterRequestFromJSON,
  CreateTcgCreatorGameStarterRequestToJSON,
  CreateTcgStarterResponse,
  CreateTcgStarterResponseFromJSON,
  CreateTcgStarterResponseToJSON,
  GetTcgCreatorGameCollectionResponse,
  GetTcgCreatorGameCollectionResponseFromJSON,
  GetTcgCreatorGameCollectionResponseToJSON,
  GetTcgCreatorGamePopularityResponse,
  GetTcgCreatorGamePopularityResponseFromJSON,
  GetTcgCreatorGamePopularityResponseToJSON,
  GetTcgCreatorGameResponse,
  GetTcgCreatorGameResponseFromJSON,
  GetTcgCreatorGameResponseToJSON,
  GetTcgCreatorGameShelfResponse,
  GetTcgCreatorGameShelfResponseFromJSON,
  GetTcgCreatorGameShelfResponseToJSON,
  ListTcgCreatorGamePacksResponse,
  ListTcgCreatorGamePacksResponseFromJSON,
  ListTcgCreatorGamePacksResponseToJSON,
  ListTcgCreatorGamesResponse,
  ListTcgCreatorGamesResponseFromJSON,
  ListTcgCreatorGamesResponseToJSON,
  ListTcgCreatorMineResponse,
  ListTcgCreatorMineResponseFromJSON,
  ListTcgCreatorMineResponseToJSON,
} from '../models/index.ts';

export interface CreateTcgCreatorGameOperationRequest {
  createTcgCreatorGameRequest: CreateTcgCreatorGameRequest;
}

export interface CreateTcgCreatorGameCheckRequest {
  createTcgCreatorGameRequest: CreateTcgCreatorGameRequest;
}

export interface CreateTcgCreatorGamePackOpenRequest {
  id: string;
  packId: string;
}

export interface CreateTcgCreatorGameStarterOperationRequest {
  id: string;
  createTcgCreatorGameStarterRequest?: CreateTcgCreatorGameStarterRequest;
}

export interface CreateTcgCreatorGameVersionWithdrawRequest {
  id: string;
  v: string;
}

export interface GetTcgCreatorGameRequest {
  id: string;
}

export interface GetTcgCreatorGameCollectionRequest {
  id: string;
}

export interface GetTcgCreatorGamePopularityRequest {
  id: string;
}

export interface GetTcgCreatorGameShelfRequest {
  id: string;
}

export interface ListTcgCreatorGamePacksRequest {
  id: string;
}

export class TCGCreatorsApi extends runtime.BaseAPI {

  /**
   * Submit a card-game package version for review: game.json, cards.json, rules/game.js, thumb.png, art/_*.png as { path, base64 }. Checked, conformance-run, art quarantined, then reviewed by a person.
   */
  async createTcgCreatorGameRaw(requestParameters: CreateTcgCreatorGameOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTcgCreatorGameResponse>> {
    if (requestParameters.createTcgCreatorGameRequest === null || requestParameters.createTcgCreatorGameRequest === undefined) {
      throw new runtime.RequiredError('createTcgCreatorGameRequest','Required parameter requestParameters.createTcgCreatorGameRequest was null or undefined when calling createTcgCreatorGame.');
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
      path: `/v1/tcg/creator/games`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTcgCreatorGameRequestToJSON(requestParameters.createTcgCreatorGameRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTcgCreatorGameResponseFromJSON(jsonValue));
  }

  /**
   * Submit a card-game package version for review: game.json, cards.json, rules/game.js, thumb.png, art/_*.png as { path, base64 }. Checked, conformance-run, art quarantined, then reviewed by a person.
   */
  async createTcgCreatorGame(requestParameters: CreateTcgCreatorGameOperationRequest, initOverrides?: RequestInit): Promise<CreateTcgCreatorGameResponse> {
    const response = await this.createTcgCreatorGameRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check a card-game package exactly as a submission is checked -- the static report and bot games played against your rules in the sandbox -- storing nothing. Files as { path, base64 }.
   */
  async createTcgCreatorGameCheckRaw(requestParameters: CreateTcgCreatorGameCheckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTcgCreatorGameCheckResponse>> {
    if (requestParameters.createTcgCreatorGameRequest === null || requestParameters.createTcgCreatorGameRequest === undefined) {
      throw new runtime.RequiredError('createTcgCreatorGameRequest','Required parameter requestParameters.createTcgCreatorGameRequest was null or undefined when calling createTcgCreatorGameCheck.');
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
      path: `/v1/tcg/creator/games/check`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTcgCreatorGameRequestToJSON(requestParameters.createTcgCreatorGameRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTcgCreatorGameCheckResponseFromJSON(jsonValue));
  }

  /**
   * Check a card-game package exactly as a submission is checked -- the static report and bot games played against your rules in the sandbox -- storing nothing. Files as { path, base64 }.
   */
  async createTcgCreatorGameCheck(requestParameters: CreateTcgCreatorGameCheckRequest, initOverrides?: RequestInit): Promise<CreateTcgCreatorGameCheckResponse> {
    const response = await this.createTcgCreatorGameCheckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open a booster you hold: the game\'s rules pick the pulls, the pack is used up, and one COSM copy per card joins your collection (logged with its seed).
   */
  async createTcgCreatorGamePackOpenRaw(requestParameters: CreateTcgCreatorGamePackOpenRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTcgCreatorGamePackOpenResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTcgCreatorGamePackOpen.');
    }

    if (requestParameters.packId === null || requestParameters.packId === undefined) {
      throw new runtime.RequiredError('packId','Required parameter requestParameters.packId was null or undefined when calling createTcgCreatorGamePackOpen.');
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
      path: `/v1/tcg/creator/games/{id}/packs/{packId}/open`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"packId"}}`, encodeURIComponent(String(requestParameters.packId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTcgCreatorGamePackOpenResponseFromJSON(jsonValue));
  }

  /**
   * Open a booster you hold: the game\'s rules pick the pulls, the pack is used up, and one COSM copy per card joins your collection (logged with its seed).
   */
  async createTcgCreatorGamePackOpen(requestParameters: CreateTcgCreatorGamePackOpenRequest, initOverrides?: RequestInit): Promise<CreateTcgCreatorGamePackOpenResponse> {
    const response = await this.createTcgCreatorGamePackOpenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Claim a creator game\'s free starter deck by its key (once per account; account-bound, never tradeable).
   */
  async createTcgCreatorGameStarterRaw(requestParameters: CreateTcgCreatorGameStarterOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTcgStarterResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTcgCreatorGameStarter.');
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
      path: `/v1/tcg/creator/games/{id}/starter`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTcgCreatorGameStarterRequestToJSON(requestParameters.createTcgCreatorGameStarterRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTcgStarterResponseFromJSON(jsonValue));
  }

  /**
   * Claim a creator game\'s free starter deck by its key (once per account; account-bound, never tradeable).
   */
  async createTcgCreatorGameStarter(requestParameters: CreateTcgCreatorGameStarterOperationRequest, initOverrides?: RequestInit): Promise<CreateTcgStarterResponse> {
    const response = await this.createTcgCreatorGameStarterRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Withdraw one of your versions that is still waiting for review.
   */
  async createTcgCreatorGameVersionWithdrawRaw(requestParameters: CreateTcgCreatorGameVersionWithdrawRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTcgCreatorGameVersionWithdraw.');
    }

    if (requestParameters.v === null || requestParameters.v === undefined) {
      throw new runtime.RequiredError('v','Required parameter requestParameters.v was null or undefined when calling createTcgCreatorGameVersionWithdraw.');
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
      path: `/v1/tcg/creator/games/{id}/versions/{v}/withdraw`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"v"}}`, encodeURIComponent(String(requestParameters.v))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Withdraw one of your versions that is still waiting for review.
   */
  async createTcgCreatorGameVersionWithdraw(requestParameters: CreateTcgCreatorGameVersionWithdrawRequest, initOverrides?: RequestInit): Promise<void> {
    await this.createTcgCreatorGameVersionWithdrawRaw(requestParameters, initOverrides);
  }

  /**
   * One live creator card game: its set, every card (rules text, rarity, art URL, game data) and its COSM prices.
   */
  async getTcgCreatorGameRaw(requestParameters: GetTcgCreatorGameRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTcgCreatorGameResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTcgCreatorGame.');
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
      path: `/v1/tcg/creator/games/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTcgCreatorGameResponseFromJSON(jsonValue));
  }

  /**
   * One live creator card game: its set, every card (rules text, rarity, art URL, game data) and its COSM prices.
   */
  async getTcgCreatorGame(requestParameters: GetTcgCreatorGameRequest, initOverrides?: RequestInit): Promise<GetTcgCreatorGameResponse> {
    const response = await this.getTcgCreatorGameRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your playable copies of a creator game: card id -> copies (free starter plus every COSM copy you hold).
   */
  async getTcgCreatorGameCollectionRaw(requestParameters: GetTcgCreatorGameCollectionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTcgCreatorGameCollectionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTcgCreatorGameCollection.');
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
      path: `/v1/tcg/creator/games/{id}/collection`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTcgCreatorGameCollectionResponseFromJSON(jsonValue));
  }

  /**
   * Your playable copies of a creator game: card id -> copies (free starter plus every COSM copy you hold).
   */
  async getTcgCreatorGameCollection(requestParameters: GetTcgCreatorGameCollectionRequest, initOverrides?: RequestInit): Promise<GetTcgCreatorGameCollectionResponse> {
    const response = await this.getTcgCreatorGameCollectionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The set\'s progress toward going on chain: distinct collectors, packs opened and resales against the bar; when it passes, every holder may mint their cards as NFTs.
   */
  async getTcgCreatorGamePopularityRaw(requestParameters: GetTcgCreatorGamePopularityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTcgCreatorGamePopularityResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTcgCreatorGamePopularity.');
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
      path: `/v1/tcg/creator/games/{id}/popularity`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTcgCreatorGamePopularityResponseFromJSON(jsonValue));
  }

  /**
   * The set\'s progress toward going on chain: distinct collectors, packs opened and resales against the bar; when it passes, every holder may mint their cards as NFTs.
   */
  async getTcgCreatorGamePopularity(requestParameters: GetTcgCreatorGamePopularityRequest, initOverrides?: RequestInit): Promise<GetTcgCreatorGamePopularityResponse> {
    const response = await this.getTcgCreatorGamePopularityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The game\'s COSM shelf: the booster and every single, each with its COSM design id (buy via /api/v1/cosm/cosmetics/:id/buy), price, edition cap and copies issued.
   */
  async getTcgCreatorGameShelfRaw(requestParameters: GetTcgCreatorGameShelfRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTcgCreatorGameShelfResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTcgCreatorGameShelf.');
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
      path: `/v1/tcg/creator/games/{id}/shelf`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTcgCreatorGameShelfResponseFromJSON(jsonValue));
  }

  /**
   * The game\'s COSM shelf: the booster and every single, each with its COSM design id (buy via /api/v1/cosm/cosmetics/:id/buy), price, edition cap and copies issued.
   */
  async getTcgCreatorGameShelf(requestParameters: GetTcgCreatorGameShelfRequest, initOverrides?: RequestInit): Promise<GetTcgCreatorGameShelfResponse> {
    const response = await this.getTcgCreatorGameShelfRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your unopened boosters of a creator game.
   */
  async listTcgCreatorGamePacksRaw(requestParameters: ListTcgCreatorGamePacksRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTcgCreatorGamePacksResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listTcgCreatorGamePacks.');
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
      path: `/v1/tcg/creator/games/{id}/packs`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTcgCreatorGamePacksResponseFromJSON(jsonValue));
  }

  /**
   * Your unopened boosters of a creator game.
   */
  async listTcgCreatorGamePacks(requestParameters: ListTcgCreatorGamePacksRequest, initOverrides?: RequestInit): Promise<ListTcgCreatorGamePacksResponse> {
    const response = await this.listTcgCreatorGamePacksRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Live creator card games: name, set, description, typical match length, frame colours, thumbnail.
   */
  async listTcgCreatorGamesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTcgCreatorGamesResponse>> {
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
      path: `/v1/tcg/creator/games`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTcgCreatorGamesResponseFromJSON(jsonValue));
  }

  /**
   * Live creator card games: name, set, description, typical match length, frame colours, thumbnail.
   */
  async listTcgCreatorGames(initOverrides?: RequestInit): Promise<ListTcgCreatorGamesResponse> {
    const response = await this.listTcgCreatorGamesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your creator card games and every version with its review state and note.
   */
  async listTcgCreatorMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTcgCreatorMineResponse>> {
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
      path: `/v1/tcg/creator/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTcgCreatorMineResponseFromJSON(jsonValue));
  }

  /**
   * Your creator card games and every version with its review state and note.
   */
  async listTcgCreatorMine(initOverrides?: RequestInit): Promise<ListTcgCreatorMineResponse> {
    const response = await this.listTcgCreatorMineRaw(initOverrides);
    return await response.value();
  }

}
