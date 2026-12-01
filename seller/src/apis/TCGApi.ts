import * as runtime from '../runtime.ts';
import {
  CreateTcgDeckRequest,
  CreateTcgDeckRequestFromJSON,
  CreateTcgDeckRequestToJSON,
  CreateTcgDeckResponse,
  CreateTcgDeckResponseFromJSON,
  CreateTcgDeckResponseToJSON,
  CreateTcgMatchActRequest,
  CreateTcgMatchActRequestFromJSON,
  CreateTcgMatchActRequestToJSON,
  CreateTcgPackOpenResponse,
  CreateTcgPackOpenResponseFromJSON,
  CreateTcgPackOpenResponseToJSON,
  CreateTcgQueueResponse,
  CreateTcgQueueResponseFromJSON,
  CreateTcgQueueResponseToJSON,
  CreateTcgStarterRequest,
  CreateTcgStarterRequestFromJSON,
  CreateTcgStarterRequestToJSON,
  CreateTcgStarterResponse,
  CreateTcgStarterResponseFromJSON,
  CreateTcgStarterResponseToJSON,
  CreateTcgTableRequest,
  CreateTcgTableRequestFromJSON,
  CreateTcgTableRequestToJSON,
  CreateTcgTournamentRequest,
  CreateTcgTournamentRequestFromJSON,
  CreateTcgTournamentRequestToJSON,
  CreateTcgTournamentResponse,
  CreateTcgTournamentResponseFromJSON,
  CreateTcgTournamentResponseToJSON,
  DeckIdRequest,
  DeckIdRequestFromJSON,
  DeckIdRequestToJSON,
  GetTcgCreatorGamePrintResponse,
  GetTcgCreatorGamePrintResponseFromJSON,
  GetTcgCreatorGamePrintResponseToJSON,
  GetTcgLadderMeResponse,
  GetTcgLadderMeResponseFromJSON,
  GetTcgLadderMeResponseToJSON,
  GetTcgLadderResponse,
  GetTcgLadderResponseFromJSON,
  GetTcgLadderResponseToJSON,
  GetTcgMatchResponse,
  GetTcgMatchResponseFromJSON,
  GetTcgMatchResponseToJSON,
  GetTcgMeResponse,
  GetTcgMeResponseFromJSON,
  GetTcgMeResponseToJSON,
  GetTcgPrintResponse,
  GetTcgPrintResponseFromJSON,
  GetTcgPrintResponseToJSON,
  ListTcgCardsResponse,
  ListTcgCardsResponseFromJSON,
  ListTcgCardsResponseToJSON,
  ListTcgGamesResponse,
  ListTcgGamesResponseFromJSON,
  ListTcgGamesResponseToJSON,
  ListTcgTournamentsResponse,
  ListTcgTournamentsResponseFromJSON,
  ListTcgTournamentsResponseToJSON,
  TcgResponse,
  TcgResponseFromJSON,
  TcgResponseToJSON,
  TcgTournamentResponse,
  TcgTournamentResponseFromJSON,
  TcgTournamentResponseToJSON,
} from '../models/index.ts';

export interface CreateTcgChallengeRequest {
  game: string;
  deckIdRequest?: DeckIdRequest;
}

export interface CreateTcgDeckOperationRequest {
  game: string;
  createTcgDeckRequest?: CreateTcgDeckRequest;
}

export interface CreateTcgMatchActOperationRequest {
  id: string;
  createTcgMatchActRequest?: CreateTcgMatchActRequest;
}

export interface CreateTcgMatchJoinRequest {
  id: string;
  deckIdRequest?: DeckIdRequest;
}

export interface CreateTcgPackOpenRequest {
  id: string;
}

export interface CreateTcgPracticeRequest {
  game: string;
  deckIdRequest?: DeckIdRequest;
}

export interface CreateTcgQueueRequest {
  game: string;
  deckIdRequest?: DeckIdRequest;
}

export interface CreateTcgStarterOperationRequest {
  game: string;
  createTcgStarterRequest?: CreateTcgStarterRequest;
}

export interface CreateTcgTableOperationRequest {
  game: string;
  createTcgTableRequest?: CreateTcgTableRequest;
}

export interface CreateTcgTournamentOperationRequest {
  game: string;
  createTcgTournamentRequest?: CreateTcgTournamentRequest;
}

export interface CreateTcgTournamentDropRequest {
  id: string;
}

export interface CreateTcgTournamentRegisterRequest {
  id: string;
  deckIdRequest?: DeckIdRequest;
}

export interface CreateTcgTournamentStartRequest {
  id: string;
}

export interface DeleteTcgDeckRequest {
  id: string;
}

export interface DeleteTcgQueueRequest {
  game: string;
}

export interface GetTcgCreatorGamePrintRequest {
  id: string;
}

export interface GetTcgCreatorGamePrintByKindRequest {
  id: string;
  kind: string;
}

export interface GetTcgLadderRequest {
  game: string;
}

export interface GetTcgLadderMeRequest {
  game: string;
}

export interface GetTcgMatchRequest {
  game: string;
}

export interface GetTcgMatchByIdRequest {
  id: string;
}

export interface GetTcgMeRequest {
  game: string;
}

export interface GetTcgPrintRequest {
  game: string;
}

export interface GetTcgTournamentRequest {
  id: string;
}

export interface ListTcgCardsRequest {
  game: string;
}

export interface ListTcgTournamentsRequest {
  game: string;
}

export class TCGApi extends runtime.BaseAPI {

  /**
   * Open a 1v1 challenge with one of your decks; another player joins it.
   */
  async createTcgChallengeRaw(requestParameters: CreateTcgChallengeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TcgResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling createTcgChallenge.');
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
      path: `/v1/tcg/{game}/challenges`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: DeckIdRequestToJSON(requestParameters.deckIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TcgResponseFromJSON(jsonValue));
  }

  /**
   * Open a 1v1 challenge with one of your decks; another player joins it.
   */
  async createTcgChallenge(requestParameters: CreateTcgChallengeRequest, initOverrides?: RequestInit): Promise<TcgResponse> {
    const response = await this.createTcgChallengeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create (no id) or update a deck: its lead (Crew Boss, Mastermind or Keeper) and 40 cards you own, checked against the deck rules of its game.
   */
  async createTcgDeckRaw(requestParameters: CreateTcgDeckOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTcgDeckResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling createTcgDeck.');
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
      path: `/v1/tcg/{game}/decks`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTcgDeckRequestToJSON(requestParameters.createTcgDeckRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTcgDeckResponseFromJSON(jsonValue));
  }

  /**
   * Create (no id) or update a deck: its lead (Crew Boss, Mastermind or Keeper) and 40 cards you own, checked against the deck rules of its game.
   */
  async createTcgDeck(requestParameters: CreateTcgDeckOperationRequest, initOverrides?: RequestInit): Promise<CreateTcgDeckResponse> {
    const response = await this.createTcgDeckRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make one move: { action } as listed in the match\'s legal moves. The engine checks it.
   */
  async createTcgMatchActRaw(requestParameters: CreateTcgMatchActOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TcgResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTcgMatchAct.');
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
      path: `/v1/tcg/matches/{id}/act`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTcgMatchActRequestToJSON(requestParameters.createTcgMatchActRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TcgResponseFromJSON(jsonValue));
  }

  /**
   * Make one move: { action } as listed in the match\'s legal moves. The engine checks it.
   */
  async createTcgMatchAct(requestParameters: CreateTcgMatchActOperationRequest, initOverrides?: RequestInit): Promise<TcgResponse> {
    const response = await this.createTcgMatchActRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join an open 1v1 challenge with one of your decks.
   */
  async createTcgMatchJoinRaw(requestParameters: CreateTcgMatchJoinRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TcgResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTcgMatchJoin.');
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
      path: `/v1/tcg/matches/{id}/join`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: DeckIdRequestToJSON(requestParameters.deckIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TcgResponseFromJSON(jsonValue));
  }

  /**
   * Join an open 1v1 challenge with one of your decks.
   */
  async createTcgMatchJoin(requestParameters: CreateTcgMatchJoinRequest, initOverrides?: RequestInit): Promise<TcgResponse> {
    const response = await this.createTcgMatchJoinRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open one of your earned packs: its eight cards join your collection.
   */
  async createTcgPackOpenRaw(requestParameters: CreateTcgPackOpenRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTcgPackOpenResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTcgPackOpen.');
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
      path: `/v1/tcg/packs/{id}/open`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTcgPackOpenResponseFromJSON(jsonValue));
  }

  /**
   * Open one of your earned packs: its eight cards join your collection.
   */
  async createTcgPackOpen(requestParameters: CreateTcgPackOpenRequest, initOverrides?: RequestInit): Promise<CreateTcgPackOpenResponse> {
    const response = await this.createTcgPackOpenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start a practice match against the house bot with one of your decks.
   */
  async createTcgPracticeRaw(requestParameters: CreateTcgPracticeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TcgResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling createTcgPractice.');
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
      path: `/v1/tcg/{game}/practice`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: DeckIdRequestToJSON(requestParameters.deckIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TcgResponseFromJSON(jsonValue));
  }

  /**
   * Start a practice match against the house bot with one of your decks.
   */
  async createTcgPractice(requestParameters: CreateTcgPracticeRequest, initOverrides?: RequestInit): Promise<TcgResponse> {
    const response = await this.createTcgPracticeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Join the ranked queue with an owned, legal deck (free). Returns the match at once when an opponent fits.
   */
  async createTcgQueueRaw(requestParameters: CreateTcgQueueRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTcgQueueResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling createTcgQueue.');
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
      path: `/v1/tcg/{game}/queue`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: DeckIdRequestToJSON(requestParameters.deckIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTcgQueueResponseFromJSON(jsonValue));
  }

  /**
   * Join the ranked queue with an owned, legal deck (free). Returns the match at once when an opponent fits.
   */
  async createTcgQueue(requestParameters: CreateTcgQueueRequest, initOverrides?: RequestInit): Promise<CreateTcgQueueResponse> {
    const response = await this.createTcgQueueRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Claim the free starter deck for a game, choosing its faction (once per account; account-bound, untradeable).
   */
  async createTcgStarterRaw(requestParameters: CreateTcgStarterOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTcgStarterResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling createTcgStarter.');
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
      path: `/v1/tcg/{game}/starter`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTcgStarterRequestToJSON(requestParameters.createTcgStarterRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTcgStarterResponseFromJSON(jsonValue));
  }

  /**
   * Claim the free starter deck for a game, choosing its faction (once per account; account-bound, untradeable).
   */
  async createTcgStarter(requestParameters: CreateTcgStarterOperationRequest, initOverrides?: RequestInit): Promise<CreateTcgStarterResponse> {
    const response = await this.createTcgStarterRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sit at a table with your free starter deck (claimed now if you never did: starter names it, else one is picked for you): joins the oldest open 1v1 challenge, or opens one; already waiting, your own seat back.
   */
  async createTcgTableRaw(requestParameters: CreateTcgTableOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TcgResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling createTcgTable.');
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
      path: `/v1/tcg/{game}/table`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTcgTableRequestToJSON(requestParameters.createTcgTableRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TcgResponseFromJSON(jsonValue));
  }

  /**
   * Sit at a table with your free starter deck (claimed now if you never did: starter names it, else one is picked for you): joins the oldest open 1v1 challenge, or opens one; already waiting, your own seat back.
   */
  async createTcgTable(requestParameters: CreateTcgTableOperationRequest, initOverrides?: RequestInit): Promise<TcgResponse> {
    const response = await this.createTcgTableRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Host a Swiss tournament: name, optional top cut (4 or 8), round length, player cap and start time.
   */
  async createTcgTournamentRaw(requestParameters: CreateTcgTournamentOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTcgTournamentResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling createTcgTournament.');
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
      path: `/v1/tcg/{game}/tournaments`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateTcgTournamentRequestToJSON(requestParameters.createTcgTournamentRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTcgTournamentResponseFromJSON(jsonValue));
  }

  /**
   * Host a Swiss tournament: name, optional top cut (4 or 8), round length, player cap and start time.
   */
  async createTcgTournament(requestParameters: CreateTcgTournamentOperationRequest, initOverrides?: RequestInit): Promise<CreateTcgTournamentResponse> {
    const response = await this.createTcgTournamentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Leave a tournament before it starts, or drop from it (your results stand).
   */
  async createTcgTournamentDropRaw(requestParameters: CreateTcgTournamentDropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TcgTournamentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTcgTournamentDrop.');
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
      path: `/v1/tcg/tournaments/{id}/drop`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TcgTournamentResponseFromJSON(jsonValue));
  }

  /**
   * Leave a tournament before it starts, or drop from it (your results stand).
   */
  async createTcgTournamentDrop(requestParameters: CreateTcgTournamentDropRequest, initOverrides?: RequestInit): Promise<TcgTournamentResponse> {
    const response = await this.createTcgTournamentDropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Enter a tournament with an owned, legal deck before it starts.
   */
  async createTcgTournamentRegisterRaw(requestParameters: CreateTcgTournamentRegisterRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TcgTournamentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTcgTournamentRegister.');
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
      path: `/v1/tcg/tournaments/{id}/register`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: DeckIdRequestToJSON(requestParameters.deckIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TcgTournamentResponseFromJSON(jsonValue));
  }

  /**
   * Enter a tournament with an owned, legal deck before it starts.
   */
  async createTcgTournamentRegister(requestParameters: CreateTcgTournamentRegisterRequest, initOverrides?: RequestInit): Promise<TcgTournamentResponse> {
    const response = await this.createTcgTournamentRegisterRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * As the host, start the tournament: Swiss rounds are sized to the field and round 1 is dealt.
   */
  async createTcgTournamentStartRaw(requestParameters: CreateTcgTournamentStartRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TcgTournamentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createTcgTournamentStart.');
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
      path: `/v1/tcg/tournaments/{id}/start`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TcgTournamentResponseFromJSON(jsonValue));
  }

  /**
   * As the host, start the tournament: Swiss rounds are sized to the field and round 1 is dealt.
   */
  async createTcgTournamentStart(requestParameters: CreateTcgTournamentStartRequest, initOverrides?: RequestInit): Promise<TcgTournamentResponse> {
    const response = await this.createTcgTournamentStartRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete one of your decks.
   */
  async deleteTcgDeckRaw(requestParameters: DeleteTcgDeckRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteTcgDeck.');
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
      path: `/v1/tcg/decks/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Delete one of your decks.
   */
  async deleteTcgDeck(requestParameters: DeleteTcgDeckRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteTcgDeckRaw(requestParameters, initOverrides);
  }

  /**
   * Leave the ranked queue.
   */
  async deleteTcgQueueRaw(requestParameters: DeleteTcgQueueRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling deleteTcgQueue.');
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
      path: `/v1/tcg/{game}/queue`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Leave the ranked queue.
   */
  async deleteTcgQueue(requestParameters: DeleteTcgQueueRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteTcgQueueRaw(requestParameters, initOverrides);
  }

  /**
   * Print file links for your own creator card game (owner only): the set\'s print file, home sheets and a proof, for its newest version.
   */
  async getTcgCreatorGamePrintRaw(requestParameters: GetTcgCreatorGamePrintRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTcgCreatorGamePrintResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTcgCreatorGamePrint.');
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
      path: `/v1/tcg/creator/games/{id}/print`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTcgCreatorGamePrintResponseFromJSON(jsonValue));
  }

  /**
   * Print file links for your own creator card game (owner only): the set\'s print file, home sheets and a proof, for its newest version.
   */
  async getTcgCreatorGamePrint(requestParameters: GetTcgCreatorGamePrintRequest, initOverrides?: RequestInit): Promise<GetTcgCreatorGamePrintResponse> {
    const response = await this.getTcgCreatorGamePrintRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A PDF of your own creator card game (owner only): kind set | sheet | proof; ?version=, ?paper=letter|a4, ?card= for a proof. Binary (application/pdf).
   */
  async getTcgCreatorGamePrintByKindRaw(requestParameters: GetTcgCreatorGamePrintByKindRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<Blob>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTcgCreatorGamePrintByKind.');
    }

    if (requestParameters.kind === null || requestParameters.kind === undefined) {
      throw new runtime.RequiredError('kind','Required parameter requestParameters.kind was null or undefined when calling getTcgCreatorGamePrintByKind.');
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
      path: `/v1/tcg/creator/games/{id}/print/{kind}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"kind"}}`, encodeURIComponent(String(requestParameters.kind))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.BlobApiResponse(response);
  }

  /**
   * A PDF of your own creator card game (owner only): kind set | sheet | proof; ?version=, ?paper=letter|a4, ?card= for a proof. Binary (application/pdf).
   */
  async getTcgCreatorGamePrintByKind(requestParameters: GetTcgCreatorGamePrintByKindRequest, initOverrides?: RequestInit): Promise<Blob> {
    const response = await this.getTcgCreatorGamePrintByKindRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The season\'s ranked leaderboard for a game: place, rating, tier and record (named only where the player chose to be).
   */
  async getTcgLadderRaw(requestParameters: GetTcgLadderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTcgLadderResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling getTcgLadder.');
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
      path: `/v1/tcg/{game}/ladder`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTcgLadderResponseFromJSON(jsonValue));
  }

  /**
   * The season\'s ranked leaderboard for a game: place, rating, tier and record (named only where the player chose to be).
   */
  async getTcgLadder(requestParameters: GetTcgLadderRequest, initOverrides?: RequestInit): Promise<GetTcgLadderResponse> {
    const response = await this.getTcgLadderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your ranked rating, tier, place and record this season, and whether you are queued.
   */
  async getTcgLadderMeRaw(requestParameters: GetTcgLadderMeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTcgLadderMeResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling getTcgLadderMe.');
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
      path: `/v1/tcg/{game}/ladder/me`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTcgLadderMeResponseFromJSON(jsonValue));
  }

  /**
   * Your ranked rating, tier, place and record this season, and whether you are queued.
   */
  async getTcgLadderMe(requestParameters: GetTcgLadderMeRequest, initOverrides?: RequestInit): Promise<GetTcgLadderMeResponse> {
    const response = await this.getTcgLadderMeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your recent matches, and open challenges you could join.
   */
  async getTcgMatchRaw(requestParameters: GetTcgMatchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTcgMatchResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling getTcgMatch.');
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
      path: `/v1/tcg/{game}/matches`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTcgMatchResponseFromJSON(jsonValue));
  }

  /**
   * Your recent matches, and open challenges you could join.
   */
  async getTcgMatch(requestParameters: GetTcgMatchRequest, initOverrides?: RequestInit): Promise<GetTcgMatchResponse> {
    const response = await this.getTcgMatchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your view of a match (no hidden information) and, on your turn, every legal move.
   */
  async getTcgMatchByIdRaw(requestParameters: GetTcgMatchByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TcgResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTcgMatchById.');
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
      path: `/v1/tcg/matches/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TcgResponseFromJSON(jsonValue));
  }

  /**
   * Your view of a match (no hidden information) and, on your turn, every legal move.
   */
  async getTcgMatchById(requestParameters: GetTcgMatchByIdRequest, initOverrides?: RequestInit): Promise<TcgResponse> {
    const response = await this.getTcgMatchByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your starter faction, collection (card id -> copies), decks and earned packs.
   */
  async getTcgMeRaw(requestParameters: GetTcgMeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTcgMeResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling getTcgMe.');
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
      path: `/v1/tcg/{game}/me`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTcgMeResponseFromJSON(jsonValue));
  }

  /**
   * Your starter faction, collection (card id -> copies), decks and earned packs.
   */
  async getTcgMe(requestParameters: GetTcgMeRequest, initOverrides?: RequestInit): Promise<GetTcgMeResponse> {
    const response = await this.getTcgMeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Print files for one of Crossly\'s own card games: a card proof (template), 3 x 3 Letter/A4 home sheets with crop marks, and the set\'s print file (63 x 88 mm, 3 mm bleed).
   */
  async getTcgPrintRaw(requestParameters: GetTcgPrintRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTcgPrintResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling getTcgPrint.');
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
      path: `/v1/tcg/{game}/print`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTcgPrintResponseFromJSON(jsonValue));
  }

  /**
   * Print files for one of Crossly\'s own card games: a card proof (template), 3 x 3 Letter/A4 home sheets with crop marks, and the set\'s print file (63 x 88 mm, 3 mm bleed).
   */
  async getTcgPrint(requestParameters: GetTcgPrintRequest, initOverrides?: RequestInit): Promise<GetTcgPrintResponse> {
    const response = await this.getTcgPrintRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A tournament\'s standings (points, opponents\' and game win %), this round\'s pairings and your seat.
   */
  async getTcgTournamentRaw(requestParameters: GetTcgTournamentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<TcgTournamentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getTcgTournament.');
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
      path: `/v1/tcg/tournaments/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => TcgTournamentResponseFromJSON(jsonValue));
  }

  /**
   * A tournament\'s standings (points, opponents\' and game win %), this round\'s pairings and your seat.
   */
  async getTcgTournament(requestParameters: GetTcgTournamentRequest, initOverrides?: RequestInit): Promise<TcgTournamentResponse> {
    const response = await this.getTcgTournamentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The game\'s card pool: every card with its rules text, stats, rarity and collector number.
   */
  async listTcgCardsRaw(requestParameters: ListTcgCardsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTcgCardsResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling listTcgCards.');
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
      path: `/v1/tcg/{game}/cards`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTcgCardsResponseFromJSON(jsonValue));
  }

  /**
   * The game\'s card pool: every card with its rules text, stats, rarity and collector number.
   */
  async listTcgCards(requestParameters: ListTcgCardsRequest, initOverrides?: RequestInit): Promise<ListTcgCardsResponse> {
    const response = await this.listTcgCardsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Crossly\'s own card games: id, name, seats and card count.
   */
  async listTcgGamesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTcgGamesResponse>> {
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
      path: `/v1/tcg/games`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTcgGamesResponseFromJSON(jsonValue));
  }

  /**
   * Crossly\'s own card games: id, name, seats and card count.
   */
  async listTcgGames(initOverrides?: RequestInit): Promise<ListTcgGamesResponse> {
    const response = await this.listTcgGamesRaw(initOverrides);
    return await response.value();
  }

  /**
   * A game\'s recent and upcoming Swiss tournaments (free to enter; prizes are earned packs).
   */
  async listTcgTournamentsRaw(requestParameters: ListTcgTournamentsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTcgTournamentsResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling listTcgTournaments.');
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
      path: `/v1/tcg/{game}/tournaments`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTcgTournamentsResponseFromJSON(jsonValue));
  }

  /**
   * A game\'s recent and upcoming Swiss tournaments (free to enter; prizes are earned packs).
   */
  async listTcgTournaments(requestParameters: ListTcgTournamentsRequest, initOverrides?: RequestInit): Promise<ListTcgTournamentsResponse> {
    const response = await this.listTcgTournamentsRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
