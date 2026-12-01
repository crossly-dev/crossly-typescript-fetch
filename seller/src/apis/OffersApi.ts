import * as runtime from '../runtime.ts';
import {
  CreateOfferRespondRequest,
  CreateOfferRespondRequestFromJSON,
  CreateOfferRespondRequestToJSON,
  CreateOfferRespondResponse,
  CreateOfferRespondResponseFromJSON,
  CreateOfferRespondResponseToJSON,
  CreateOfferRuleCopyRequest,
  CreateOfferRuleCopyRequestFromJSON,
  CreateOfferRuleCopyRequestToJSON,
  CreateOfferRuleCopyResponse,
  CreateOfferRuleCopyResponseFromJSON,
  CreateOfferRuleCopyResponseToJSON,
  CreateOfferRuleRequest,
  CreateOfferRuleRequestFromJSON,
  CreateOfferRuleRequestToJSON,
  CreateOfferRuleResponse,
  CreateOfferRuleResponseFromJSON,
  CreateOfferRuleResponseToJSON,
  DeleteStoryResponse,
  DeleteStoryResponseFromJSON,
  DeleteStoryResponseToJSON,
  GetListingOfferFloorResponse,
  GetListingOfferFloorResponseFromJSON,
  GetListingOfferFloorResponseToJSON,
  GetOfferResponse,
  GetOfferResponseFromJSON,
  GetOfferResponseToJSON,
  GetOfferRuleResponse,
  GetOfferRuleResponseFromJSON,
  GetOfferRuleResponseToJSON,
  ListOfferRuleActivityResponse,
  ListOfferRuleActivityResponseFromJSON,
  ListOfferRuleActivityResponseToJSON,
  ListOfferRulesResponse,
  ListOfferRulesResponseFromJSON,
  ListOfferRulesResponseToJSON,
  UpdateOfferRuleRequest,
  UpdateOfferRuleRequestFromJSON,
  UpdateOfferRuleRequestToJSON,
} from '../models/index.ts';

export interface CreateOfferRespondOperationRequest {
  id: string;
  createOfferRespondRequest: CreateOfferRespondRequest;
}

export interface CreateOfferRuleOperationRequest {
  createOfferRuleRequest?: CreateOfferRuleRequest;
}

export interface CreateOfferRuleCopyOperationRequest {
  id: string;
  createOfferRuleCopyRequest?: CreateOfferRuleCopyRequest;
}

export interface DeleteOfferRuleRequest {
  id: string;
}

export interface GetListingOfferFloorRequest {
  platform: string;
  id: string;
}

export interface GetOfferRequest {
  status?: GetOfferStatusEnum;
  limit?: number;
}

export interface GetOfferRuleRequest {
  id: string;
}

export interface ListOfferRuleActivityRequest {
  ruleSetId?: string;
  limit?: number;
}

export interface UpdateOfferRuleOperationRequest {
  id: string;
  updateOfferRuleRequest?: UpdateOfferRuleRequest;
}

export class OffersApi extends runtime.BaseAPI {

  /**
   * Accept, decline, or counter a buyer offer on a Crossly marketplace listing. The response carries floorCents and floorSource (listing | item | break_even | null): your floor for that listing, null for a bundle.
   */
  async createOfferRespondRaw(requestParameters: CreateOfferRespondOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOfferRespondResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOfferRespond.');
    }

    if (requestParameters.createOfferRespondRequest === null || requestParameters.createOfferRespondRequest === undefined) {
      throw new runtime.RequiredError('createOfferRespondRequest','Required parameter requestParameters.createOfferRespondRequest was null or undefined when calling createOfferRespond.');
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
      path: `/v1/offers/{id}/respond`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOfferRespondRequestToJSON(requestParameters.createOfferRespondRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOfferRespondResponseFromJSON(jsonValue));
  }

  /**
   * Accept, decline, or counter a buyer offer on a Crossly marketplace listing. The response carries floorCents and floorSource (listing | item | break_even | null): your floor for that listing, null for a bundle.
   */
  async createOfferRespond(requestParameters: CreateOfferRespondOperationRequest, initOverrides?: RequestInit): Promise<CreateOfferRespondResponse> {
    const response = await this.createOfferRespondRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bands are price ranges in cents (`toCents` exclusive, null = unlimited on the last band) with a discount each; `basis` \"original\" prices the band and the offer off the listing\'s first recorded price. Every offer respects the seller\'s offer floor. 400 with the reason when bands overlap, a follow-up comes sooner than the marketplace allows or the total discount is too deep; 409 `offer_rule_set_exists` when the marketplace already has rules in this store; 402 at the plan\'s automation limit.
   * Make offer rules for a marketplace.
   */
  async createOfferRuleRaw(requestParameters: CreateOfferRuleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOfferRuleResponse>> {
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
      path: `/v1/offer-rules`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOfferRuleRequestToJSON(requestParameters.createOfferRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOfferRuleResponseFromJSON(jsonValue));
  }

  /**
   * Bands are price ranges in cents (`toCents` exclusive, null = unlimited on the last band) with a discount each; `basis` \"original\" prices the band and the offer off the listing\'s first recorded price. Every offer respects the seller\'s offer floor. 400 with the reason when bands overlap, a follow-up comes sooner than the marketplace allows or the total discount is too deep; 409 `offer_rule_set_exists` when the marketplace already has rules in this store; 402 at the plan\'s automation limit.
   * Make offer rules for a marketplace.
   */
  async createOfferRule(requestParameters: CreateOfferRuleOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateOfferRuleResponse> {
    const response = await this.createOfferRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each platform reports `created` (new rules, off), `updated` (with overwrite), `exists`, `unsupported` or `invalid` (with the reason: e.g. a follow-up sooner than that marketplace allows).
   * Copy offer rules to other marketplaces.
   */
  async createOfferRuleCopyRaw(requestParameters: CreateOfferRuleCopyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOfferRuleCopyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createOfferRuleCopy.');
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
      path: `/v1/offer-rules/{id}/copy`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateOfferRuleCopyRequestToJSON(requestParameters.createOfferRuleCopyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOfferRuleCopyResponseFromJSON(jsonValue));
  }

  /**
   * Each platform reports `created` (new rules, off), `updated` (with overwrite), `exists`, `unsupported` or `invalid` (with the reason: e.g. a follow-up sooner than that marketplace allows).
   * Copy offer rules to other marketplaces.
   */
  async createOfferRuleCopy(requestParameters: CreateOfferRuleCopyOperationRequest, initOverrides?: RequestInit): Promise<CreateOfferRuleCopyResponse> {
    const response = await this.createOfferRuleCopyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove offer rules. Their past runs stay in the workflow history.
   */
  async deleteOfferRuleRaw(requestParameters: DeleteOfferRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteStoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteOfferRule.');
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
      path: `/v1/offer-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteStoryResponseFromJSON(jsonValue));
  }

  /**
   * Remove offer rules. Their past runs stay in the workflow history.
   */
  async deleteOfferRule(requestParameters: DeleteOfferRuleRequest, initOverrides?: RequestInit): Promise<DeleteStoryResponse> {
    const response = await this.deleteOfferRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The lowest price an offer may be accepted or countered at for this listing on a platform: grossCents, origin (listing | item | break_even | null), text, and the same as floorCents + floorSource.
   */
  async getListingOfferFloorRaw(requestParameters: GetListingOfferFloorRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingOfferFloorResponse>> {
    if (requestParameters.platform === null || requestParameters.platform === undefined) {
      throw new runtime.RequiredError('platform','Required parameter requestParameters.platform was null or undefined when calling getListingOfferFloor.');
    }

    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getListingOfferFloor.');
    }

    const queryParameters: any = {};

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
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
      path: `/v1/listings/{id}/offer-floor`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingOfferFloorResponseFromJSON(jsonValue));
  }

  /**
   * The lowest price an offer may be accepted or countered at for this listing on a platform: grossCents, origin (listing | item | break_even | null), text, and the same as floorCents + floorSource.
   */
  async getListingOfferFloor(requestParameters: GetListingOfferFloorRequest, initOverrides?: RequestInit): Promise<GetListingOfferFloorResponse> {
    const response = await this.getListingOfferFloorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List buyer offers on your Crossly marketplace listings, including bundles.
   */
  async getOfferRaw(requestParameters: GetOfferRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOfferResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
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
      path: `/v1/offers`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOfferResponseFromJSON(jsonValue));
  }

  /**
   * List buyer offers on your Crossly marketplace listings, including bundles.
   */
  async getOffer(requestParameters: GetOfferRequest = {}, initOverrides?: RequestInit): Promise<GetOfferResponse> {
    const response = await this.getOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One offer rule set.
   */
  async getOfferRuleRaw(requestParameters: GetOfferRuleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetOfferRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getOfferRule.');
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
      path: `/v1/offer-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetOfferRuleResponseFromJSON(jsonValue));
  }

  /**
   * One offer rule set.
   */
  async getOfferRule(requestParameters: GetOfferRuleRequest, initOverrides?: RequestInit): Promise<GetOfferRuleResponse> {
    const response = await this.getOfferRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `outcome` is sent, skipped, waiting or failed; `step` names the check that decided it and `reason` says why in plain words (an excluded condition, outside every band, under the floor, offered recently…).
   * What the offer rules did, newest first: one row per like or watch, with the offer sent or why it was skipped.
   */
  async listOfferRuleActivityRaw(requestParameters: ListOfferRuleActivityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOfferRuleActivityResponse>> {
    const queryParameters: any = {};

    if (requestParameters.ruleSetId !== undefined) {
      queryParameters['ruleSetId'] = requestParameters.ruleSetId;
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
      path: `/v1/offer-rules/activity`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOfferRuleActivityResponseFromJSON(jsonValue));
  }

  /**
   * `outcome` is sent, skipped, waiting or failed; `step` names the check that decided it and `reason` says why in plain words (an excluded condition, outside every band, under the floor, offered recently…).
   * What the offer rules did, newest first: one row per like or watch, with the offer sent or why it was skipped.
   */
  async listOfferRuleActivity(requestParameters: ListOfferRuleActivityRequest = {}, initOverrides?: RequestInit): Promise<ListOfferRuleActivityResponse> {
    const response = await this.listOfferRuleActivityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `active` is the rule set\'s workflow switch. `meta.platforms` lists the marketplaces a rule set can be made for, who it offers to there (`likers` or `watchers`), the shortest follow-up gap and the deepest total discount.
   * List offer rules: one rule set per marketplace with its price bands, exclusions, delay and follow-ups.
   */
  async listOfferRulesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListOfferRulesResponse>> {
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
      path: `/v1/offer-rules`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListOfferRulesResponseFromJSON(jsonValue));
  }

  /**
   * `active` is the rule set\'s workflow switch. `meta.platforms` lists the marketplaces a rule set can be made for, who it offers to there (`likers` or `watchers`), the shortest follow-up gap and the deepest total discount.
   * List offer rules: one rule set per marketplace with its price bands, exclusions, delay and follow-ups.
   */
  async listOfferRules(initOverrides?: RequestInit): Promise<ListOfferRulesResponse> {
    const response = await this.listOfferRulesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Change offer rules (name, the whole config) or turn them on / off with `active`.
   */
  async updateOfferRuleRaw(requestParameters: UpdateOfferRuleOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateOfferRuleResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateOfferRule.');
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
      path: `/v1/offer-rules/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateOfferRuleRequestToJSON(requestParameters.updateOfferRuleRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateOfferRuleResponseFromJSON(jsonValue));
  }

  /**
   * Change offer rules (name, the whole config) or turn them on / off with `active`.
   */
  async updateOfferRule(requestParameters: UpdateOfferRuleOperationRequest, initOverrides?: RequestInit): Promise<CreateOfferRuleResponse> {
    const response = await this.updateOfferRuleRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetOfferStatusEnum {
  Pending = 'pending',
  Accepted = 'accepted',
  Declined = 'declined',
  Countered = 'countered',
  Expired = 'expired',
  Withdrawn = 'withdrawn'
}
