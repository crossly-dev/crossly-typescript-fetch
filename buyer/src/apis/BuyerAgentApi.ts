import * as runtime from '../runtime.ts';
import {
  CreateBuyerAgentSessionActRequest,
  CreateBuyerAgentSessionActRequestFromJSON,
  CreateBuyerAgentSessionActRequestToJSON,
  CreateBuyerAgentSessionActResponse,
  CreateBuyerAgentSessionActResponseFromJSON,
  CreateBuyerAgentSessionActResponseToJSON,
  CreateBuyerAgentSessionReactRequest,
  CreateBuyerAgentSessionReactRequestFromJSON,
  CreateBuyerAgentSessionReactRequestToJSON,
  CreateBuyerAgentSessionResponse,
  CreateBuyerAgentSessionResponseFromJSON,
  CreateBuyerAgentSessionResponseToJSON,
  CreateBuyerAgentSessionTurnRequest,
  CreateBuyerAgentSessionTurnRequestFromJSON,
  CreateBuyerAgentSessionTurnRequestToJSON,
  CreateBuyerAgentSessionTurnResponse,
  CreateBuyerAgentSessionTurnResponseFromJSON,
  CreateBuyerAgentSessionTurnResponseToJSON,
  DeleteBuyerAgentSessionResponse,
  DeleteBuyerAgentSessionResponseFromJSON,
  DeleteBuyerAgentSessionResponseToJSON,
  GetBuyerAgentSessionResponse,
  GetBuyerAgentSessionResponseFromJSON,
  GetBuyerAgentSessionResponseToJSON,
  ListBuyerAgentSessionsResponse,
  ListBuyerAgentSessionsResponseFromJSON,
  ListBuyerAgentSessionsResponseToJSON,
} from '../models/index.ts';

export interface CreateBuyerAgentSessionActOperationRequest {
  id: string;
  createBuyerAgentSessionActRequest: CreateBuyerAgentSessionActRequest;
}

export interface CreateBuyerAgentSessionReactOperationRequest {
  id: string;
  createBuyerAgentSessionReactRequest: CreateBuyerAgentSessionReactRequest;
}

export interface CreateBuyerAgentSessionTurnOperationRequest {
  id: string;
  createBuyerAgentSessionTurnRequest: CreateBuyerAgentSessionTurnRequest;
}

export interface DeleteBuyerAgentSessionRequest {
  id: string;
}

export interface GetBuyerAgentSessionRequest {
  id: string;
}

export class BuyerAgentApi extends runtime.BaseAPI {

  /**
   * Start a shopping agent conversation.
   */
  async createBuyerAgentSessionRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerAgentSessionResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/agent/sessions`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerAgentSessionResponseFromJSON(jsonValue));
  }

  /**
   * Start a shopping agent conversation.
   */
  async createBuyerAgentSession(initOverrides?: RequestInit): Promise<CreateBuyerAgentSessionResponse> {
    const response = await this.createBuyerAgentSessionRaw(initOverrides);
    return await response.value();
  }

  /**
   * Act on an option: save, cart, alert, registry, price (real-sales check), offer (prepare / confirm), or buy (quote — complete with POST /api/v1/buyer/checkout). Needs the action’s own scope too.
   */
  async createBuyerAgentSessionActRaw(requestParameters: CreateBuyerAgentSessionActOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerAgentSessionActResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerAgentSessionAct.');
    }

    if (requestParameters.createBuyerAgentSessionActRequest === null || requestParameters.createBuyerAgentSessionActRequest === undefined) {
      throw new runtime.RequiredError('createBuyerAgentSessionActRequest','Required parameter requestParameters.createBuyerAgentSessionActRequest was null or undefined when calling createBuyerAgentSessionAct.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/agent/sessions/{id}/act`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerAgentSessionActRequestToJSON(requestParameters.createBuyerAgentSessionActRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerAgentSessionActResponseFromJSON(jsonValue));
  }

  /**
   * Act on an option: save, cart, alert, registry, price (real-sales check), offer (prepare / confirm), or buy (quote — complete with POST /api/v1/buyer/checkout). Needs the action’s own scope too.
   */
  async createBuyerAgentSessionAct(requestParameters: CreateBuyerAgentSessionActOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerAgentSessionActResponse> {
    const response = await this.createBuyerAgentSessionActRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Like or dislike an option; the next search leans toward likes and drops dislikes.
   */
  async createBuyerAgentSessionReactRaw(requestParameters: CreateBuyerAgentSessionReactOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteBuyerAgentSessionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerAgentSessionReact.');
    }

    if (requestParameters.createBuyerAgentSessionReactRequest === null || requestParameters.createBuyerAgentSessionReactRequest === undefined) {
      throw new runtime.RequiredError('createBuyerAgentSessionReactRequest','Required parameter requestParameters.createBuyerAgentSessionReactRequest was null or undefined when calling createBuyerAgentSessionReact.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/agent/sessions/{id}/react`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerAgentSessionReactRequestToJSON(requestParameters.createBuyerAgentSessionReactRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteBuyerAgentSessionResponseFromJSON(jsonValue));
  }

  /**
   * Like or dislike an option; the next search leans toward likes and drops dislikes.
   */
  async createBuyerAgentSessionReact(requestParameters: CreateBuyerAgentSessionReactOperationRequest, initOverrides?: RequestInit): Promise<DeleteBuyerAgentSessionResponse> {
    const response = await this.createBuyerAgentSessionReactRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Say something to the agent: what you want, a critique of the options (\"cheaper\", \"more like #2\"), or send a photo (imageBase64) to find things like it. Returns its reply and the new numbered options.
   */
  async createBuyerAgentSessionTurnRaw(requestParameters: CreateBuyerAgentSessionTurnOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateBuyerAgentSessionTurnResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createBuyerAgentSessionTurn.');
    }

    if (requestParameters.createBuyerAgentSessionTurnRequest === null || requestParameters.createBuyerAgentSessionTurnRequest === undefined) {
      throw new runtime.RequiredError('createBuyerAgentSessionTurnRequest','Required parameter requestParameters.createBuyerAgentSessionTurnRequest was null or undefined when calling createBuyerAgentSessionTurn.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/agent/sessions/{id}/turns`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateBuyerAgentSessionTurnRequestToJSON(requestParameters.createBuyerAgentSessionTurnRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateBuyerAgentSessionTurnResponseFromJSON(jsonValue));
  }

  /**
   * Say something to the agent: what you want, a critique of the options (\"cheaper\", \"more like #2\"), or send a photo (imageBase64) to find things like it. Returns its reply and the new numbered options.
   */
  async createBuyerAgentSessionTurn(requestParameters: CreateBuyerAgentSessionTurnOperationRequest, initOverrides?: RequestInit): Promise<CreateBuyerAgentSessionTurnResponse> {
    const response = await this.createBuyerAgentSessionTurnRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a conversation.
   */
  async deleteBuyerAgentSessionRaw(requestParameters: DeleteBuyerAgentSessionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteBuyerAgentSessionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteBuyerAgentSession.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/agent/sessions/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteBuyerAgentSessionResponseFromJSON(jsonValue));
  }

  /**
   * Delete a conversation.
   */
  async deleteBuyerAgentSession(requestParameters: DeleteBuyerAgentSessionRequest, initOverrides?: RequestInit): Promise<DeleteBuyerAgentSessionResponse> {
    const response = await this.deleteBuyerAgentSessionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A conversation: its brief and turns, with each turn’s options re-read live.
   */
  async getBuyerAgentSessionRaw(requestParameters: GetBuyerAgentSessionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetBuyerAgentSessionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getBuyerAgentSession.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/agent/sessions/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetBuyerAgentSessionResponseFromJSON(jsonValue));
  }

  /**
   * A conversation: its brief and turns, with each turn’s options re-read live.
   */
  async getBuyerAgentSession(requestParameters: GetBuyerAgentSessionRequest, initOverrides?: RequestInit): Promise<GetBuyerAgentSessionResponse> {
    const response = await this.getBuyerAgentSessionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your shopping agent conversations, newest first.
   */
  async listBuyerAgentSessionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListBuyerAgentSessionsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("BuyerOAuth", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/buyer/agent/sessions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListBuyerAgentSessionsResponseFromJSON(jsonValue));
  }

  /**
   * Your shopping agent conversations, newest first.
   */
  async listBuyerAgentSessions(initOverrides?: RequestInit): Promise<ListBuyerAgentSessionsResponse> {
    const response = await this.listBuyerAgentSessionsRaw(initOverrides);
    return await response.value();
  }

}
