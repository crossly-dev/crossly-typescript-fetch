import * as runtime from '../runtime.ts';
import {
  WalletResponse,
  WalletResponseFromJSON,
  WalletResponseToJSON,
} from '../models/index.ts';

export class WalletApi extends runtime.BaseAPI {

  /**
   * Clear a default (the purpose falls back to your only wallet, or none) or one override (`refKind` + `refKey`).
   */
  async deleteWalletDefaultRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<WalletResponse>> {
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
      path: `/v1/wallet/defaults`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WalletResponseFromJSON(jsonValue));
  }

  /**
   * Clear a default (the purpose falls back to your only wallet, or none) or one override (`refKind` + `refKey`).
   */
  async deleteWalletDefault(initOverrides?: RequestInit): Promise<WalletResponse> {
    const response = await this.deleteWalletDefaultRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your default wallet per purpose (royalties, deploys, drops, game rewards, staking, CBX withdrawals), with per-collection and per-game overrides and what each resolves to today.
   */
  async listWalletDefaultsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<WalletResponse>> {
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
      path: `/v1/wallet/defaults`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WalletResponseFromJSON(jsonValue));
  }

  /**
   * Your default wallet per purpose (royalties, deploys, drops, game rewards, staking, CBX withdrawals), with per-collection and per-game overrides and what each resolves to today.
   */
  async listWalletDefaults(initOverrides?: RequestInit): Promise<WalletResponse> {
    const response = await this.listWalletDefaultsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Set the default wallet for a purpose, or an override for one collection (`ref: { kind: \"collection\", chain, contract }`) or game (`ref: { kind: \"game\", experienceId }`). The wallet must be yours, verified, and on a network the purpose accepts.
   */
  async updateWalletDefaultRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<WalletResponse>> {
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
      path: `/v1/wallet/defaults`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WalletResponseFromJSON(jsonValue));
  }

  /**
   * Set the default wallet for a purpose, or an override for one collection (`ref: { kind: \"collection\", chain, contract }`) or game (`ref: { kind: \"game\", experienceId }`). The wallet must be yours, verified, and on a network the purpose accepts.
   */
  async updateWalletDefault(initOverrides?: RequestInit): Promise<WalletResponse> {
    const response = await this.updateWalletDefaultRaw(initOverrides);
    return await response.value();
  }

}
