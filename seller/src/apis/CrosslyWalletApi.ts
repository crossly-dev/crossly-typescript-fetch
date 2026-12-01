import * as runtime from '../runtime.ts';
import {
  CreateTcgNftReconcileResponse,
  CreateTcgNftReconcileResponseFromJSON,
  CreateTcgNftReconcileResponseToJSON,
  GetWalletCrosslyResponse,
  GetWalletCrosslyResponseFromJSON,
  GetWalletCrosslyResponseToJSON,
  ListTcgNftsResponse,
  ListTcgNftsResponseFromJSON,
  ListTcgNftsResponseToJSON,
} from '../models/index.ts';

export interface ListTcgNftsRequest {
  game: string;
}

export class CrosslyWalletApi extends runtime.BaseAPI {

  /**
   * Re-read your wallets on chain so your card counts follow what you hold (cards you moved away leave; cards you received join).
   */
  async createTcgNftReconcileRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateTcgNftReconcileResponse>> {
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
      path: `/v1/tcg/nfts/reconcile`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateTcgNftReconcileResponseFromJSON(jsonValue));
  }

  /**
   * Re-read your wallets on chain so your card counts follow what you hold (cards you moved away leave; cards you received join).
   */
  async createTcgNftReconcile(initOverrides?: RequestInit): Promise<CreateTcgNftReconcileResponse> {
    const response = await this.createTcgNftReconcileRaw(initOverrides);
    return await response.value();
  }

  /**
   * Create your Crossly wallet now (it is otherwise created for you in the background). Idempotent.
   */
  async createWalletCrosslyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWalletCrosslyResponse>> {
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
      path: `/v1/wallet/crossly`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWalletCrosslyResponseFromJSON(jsonValue));
  }

  /**
   * Create your Crossly wallet now (it is otherwise created for you in the background). Idempotent.
   */
  async createWalletCrossly(initOverrides?: RequestInit): Promise<GetWalletCrosslyResponse> {
    const response = await this.createWalletCrosslyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly wallet (self-custody Solana): status, address, whether it is configured, and your card NFT counts by status.
   */
  async getWalletCrosslyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWalletCrosslyResponse>> {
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
      path: `/v1/wallet/crossly`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWalletCrosslyResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly wallet (self-custody Solana): status, address, whether it is configured, and your card NFT counts by status.
   */
  async getWalletCrossly(initOverrides?: RequestInit): Promise<GetWalletCrosslyResponse> {
    const response = await this.getWalletCrosslyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your card NFTs for a Crossly TCG game: each copy, its mint status, asset id and whether it is soulbound (starter).
   */
  async listTcgNftsRaw(requestParameters: ListTcgNftsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTcgNftsResponse>> {
    if (requestParameters.game === null || requestParameters.game === undefined) {
      throw new runtime.RequiredError('game','Required parameter requestParameters.game was null or undefined when calling listTcgNfts.');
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
      path: `/v1/tcg/{game}/nfts`.replace(`{${"game"}}`, encodeURIComponent(String(requestParameters.game))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTcgNftsResponseFromJSON(jsonValue));
  }

  /**
   * Your card NFTs for a Crossly TCG game: each copy, its mint status, asset id and whether it is soulbound (starter).
   */
  async listTcgNfts(requestParameters: ListTcgNftsRequest, initOverrides?: RequestInit): Promise<ListTcgNftsResponse> {
    const response = await this.listTcgNftsRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
