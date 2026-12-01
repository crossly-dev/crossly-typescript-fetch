import * as runtime from '../runtime.ts';
import {
  CreateStorefrontOnboardingSuggestResponse,
  CreateStorefrontOnboardingSuggestResponseFromJSON,
  CreateStorefrontOnboardingSuggestResponseToJSON,
  CreateStorefrontPolicyFromTermResponse,
  CreateStorefrontPolicyFromTermResponseFromJSON,
  CreateStorefrontPolicyFromTermResponseToJSON,
  CreateStorefrontRequest,
  CreateStorefrontRequestFromJSON,
  CreateStorefrontRequestToJSON,
  GetHubCapabilityResponse,
  GetHubCapabilityResponseFromJSON,
  GetHubCapabilityResponseToJSON,
  GetHubSetupResponse,
  GetHubSetupResponseFromJSON,
  GetHubSetupResponseToJSON,
  GetSetupStoreResponse,
  GetSetupStoreResponseFromJSON,
  GetSetupStoreResponseToJSON,
  GetStorefrontBrandKitResponse,
  GetStorefrontBrandKitResponseFromJSON,
  GetStorefrontBrandKitResponseToJSON,
  GetStorefrontOnboardingResponse,
  GetStorefrontOnboardingResponseFromJSON,
  GetStorefrontOnboardingResponseToJSON,
  GetStorefrontPolicyResponse,
  GetStorefrontPolicyResponseFromJSON,
  GetStorefrontPolicyResponseToJSON,
  GetStorefrontRequirementResponse,
  GetStorefrontRequirementResponseFromJSON,
  GetStorefrontRequirementResponseToJSON,
  GetStorefrontSettingResponse,
  GetStorefrontSettingResponseFromJSON,
  GetStorefrontSettingResponseToJSON,
  GetStorefrontSlugAvailableResponse,
  GetStorefrontSlugAvailableResponseFromJSON,
  GetStorefrontSlugAvailableResponseToJSON,
  ListStorefrontTeamAccessResponse,
  ListStorefrontTeamAccessResponseFromJSON,
  ListStorefrontTeamAccessResponseToJSON,
  ListStorefrontsResponse,
  ListStorefrontsResponseFromJSON,
  ListStorefrontsResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  StorefrontResponse,
  StorefrontResponseFromJSON,
  StorefrontResponseToJSON,
  StorefrontResponse4,
  StorefrontResponse4FromJSON,
  StorefrontResponse4ToJSON,
  StorefrontSectionResponse,
  StorefrontSectionResponseFromJSON,
  StorefrontSectionResponseToJSON,
  UpdateStorefrontByIdRequest,
  UpdateStorefrontByIdRequestFromJSON,
  UpdateStorefrontByIdRequestToJSON,
  UpdateStorefrontSettingResponse,
  UpdateStorefrontSettingResponseFromJSON,
  UpdateStorefrontSettingResponseToJSON,
} from '../models/index.ts';

export interface CreateSetupStoreDismissRequest {
  stepId: CreateSetupStoreDismissStepIdEnum;
}

export interface CreateStorefrontOperationRequest {
  createStorefrontRequest: CreateStorefrontRequest;
}

export interface CreateStorefrontListingMoveRequest {
  id: string;
  platformListingId: string;
}

export interface CreateStorefrontPolicyFromTermRequest {
  id: string;
}

export interface CreateStorefrontPolicyUseSharedRequest {
  id: string;
}

export interface CreateStorefrontPublishRequest {
  id: string;
}

export interface CreateStorefrontSectionByIdRequest {
  id: string;
}

export interface DeleteStorefrontRequest {
  id: string;
}

export interface DeleteStorefrontSectionBySectionIdRequest {
  id: string;
  sectionId: string;
}

export interface GetHubSetupRequest {
  section: GetHubSetupSectionEnum;
}

export interface GetStorefrontBrandKitRequest {
  id: string;
}

export interface GetStorefrontByIdRequest {
  id: string;
}

export interface GetStorefrontPolicyRequest {
  id: string;
}

export interface GetStorefrontRequirementRequest {
  id: string;
}

export interface GetStorefrontSettingRequest {
  id: string;
}

export interface GetStorefrontSlugAvailableRequest {
  slug: string;
}

export interface ListStorefrontSectionsByIdRequest {
  id: string;
}

export interface ListStorefrontsRequest {
  includeArchived?: boolean;
}

export interface UpdateStorefrontBrandKitRequest {
  id: string;
}

export interface UpdateStorefrontByIdOperationRequest {
  id: string;
  updateStorefrontByIdRequest: UpdateStorefrontByIdRequest;
}

export interface UpdateStorefrontCurrencyRequest {
  id: string;
}

export interface UpdateStorefrontDefaultRequest {
  id: string;
}

export interface UpdateStorefrontPolicyRequest {
  id: string;
}

export interface UpdateStorefrontSectionBySectionIdRequest {
  id: string;
  sectionId: string;
}

export interface UpdateStorefrontSectionReorderByIdRequest {
  id: string;
}

export interface UpdateStorefrontSettingRequest {
  id: string;
}

export interface UpdateStorefrontSlugRequest {
  id: string;
}

export interface UpdateStorefrontStatusRequest {
  id: string;
}

export class StorefrontsApi extends runtime.BaseAPI {

  /**
   * Dismiss one step of the store\'s setup checklist (staying on Free, keeping the default detection rules). A dismissed step counts as handled. Idempotent. Answers the checklist again.
   */
  async createSetupStoreDismissRaw(requestParameters: CreateSetupStoreDismissRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSetupStoreResponse>> {
    if (requestParameters.stepId === null || requestParameters.stepId === undefined) {
      throw new runtime.RequiredError('stepId','Required parameter requestParameters.stepId was null or undefined when calling createSetupStoreDismiss.');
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
      path: `/v1/setup/store/{stepId}/dismiss`.replace(`{${"stepId"}}`, encodeURIComponent(String(requestParameters.stepId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSetupStoreResponseFromJSON(jsonValue));
  }

  /**
   * Dismiss one step of the store\'s setup checklist (staying on Free, keeping the default detection rules). A dismissed step counts as handled. Idempotent. Answers the checklist again.
   */
  async createSetupStoreDismiss(requestParameters: CreateSetupStoreDismissRequest, initOverrides?: RequestInit): Promise<GetSetupStoreResponse> {
    const response = await this.createSetupStoreDismissRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a store: name (1-60) and optional slug (3-40 lowercase letters, numbers, hyphens; derived from the name when omitted). Your first store becomes the default.
   */
  async createStorefrontRaw(requestParameters: CreateStorefrontOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse>> {
    if (requestParameters.createStorefrontRequest === null || requestParameters.createStorefrontRequest === undefined) {
      throw new runtime.RequiredError('createStorefrontRequest','Required parameter requestParameters.createStorefrontRequest was null or undefined when calling createStorefront.');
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
      path: `/v1/storefronts`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateStorefrontRequestToJSON(requestParameters.createStorefrontRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Create a store: name (1-60) and optional slug (3-40 lowercase letters, numbers, hyphens; derived from the name when omitted). Your first store becomes the default.
   */
  async createStorefront(requestParameters: CreateStorefrontOperationRequest, initOverrides?: RequestInit): Promise<StorefrontResponse> {
    const response = await this.createStorefrontRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Move a Crossly listing (by its platform_listing id) into this store.
   */
  async createStorefrontListingMoveRaw(requestParameters: CreateStorefrontListingMoveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontListingMove.');
    }

    if (requestParameters.platformListingId === null || requestParameters.platformListingId === undefined) {
      throw new runtime.RequiredError('platformListingId','Required parameter requestParameters.platformListingId was null or undefined when calling createStorefrontListingMove.');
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
      path: `/v1/storefronts/{id}/listings/{platformListingId}/move`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"platformListingId"}}`, encodeURIComponent(String(requestParameters.platformListingId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Move a Crossly listing (by its platform_listing id) into this store.
   */
  async createStorefrontListingMove(requestParameters: CreateStorefrontListingMoveRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createStorefrontListingMoveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Skip (or dismiss) the setup wizard: ensures your default store exists, with a generated name you can rename any time. Idempotent.
   */
  async createStorefrontOnboardingSkipRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse>> {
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
      path: `/v1/storefronts/onboarding/skip`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Skip (or dismiss) the setup wizard: ensures your default store exists, with a generated name you can rename any time. Idempotent.
   */
  async createStorefrontOnboardingSkip(initOverrides?: RequestInit): Promise<StorefrontResponse> {
    const response = await this.createStorefrontOnboardingSkipRaw(initOverrides);
    return await response.value();
  }

  /**
   * Suggest another generated store name with a free matching slug.
   */
  async createStorefrontOnboardingSuggestRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontOnboardingSuggestResponse>> {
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
      path: `/v1/storefronts/onboarding/suggest`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontOnboardingSuggestResponseFromJSON(jsonValue));
  }

  /**
   * Suggest another generated store name with a free matching slug.
   */
  async createStorefrontOnboardingSuggest(initOverrides?: RequestInit): Promise<CreateStorefrontOnboardingSuggestResponse> {
    const response = await this.createStorefrontOnboardingSuggestRaw(initOverrides);
    return await response.value();
  }

  /**
   * Create a policy preset from this store\'s current terms (body: { kind: \'shipping\' | \'return\' | \'payment\' }) and assign it to the store. Returns { preset, policies }.
   */
  async createStorefrontPolicyFromTermRaw(requestParameters: CreateStorefrontPolicyFromTermRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStorefrontPolicyFromTermResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontPolicyFromTerm.');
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
      path: `/v1/storefronts/{id}/policies/from-terms`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStorefrontPolicyFromTermResponseFromJSON(jsonValue));
  }

  /**
   * Create a policy preset from this store\'s current terms (body: { kind: \'shipping\' | \'return\' | \'payment\' }) and assign it to the store. Returns { preset, policies }.
   */
  async createStorefrontPolicyFromTerm(requestParameters: CreateStorefrontPolicyFromTermRequest, initOverrides?: RequestInit): Promise<CreateStorefrontPolicyFromTermResponse> {
    const response = await this.createStorefrontPolicyFromTermRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make a store use your shared policies: a non-default store drops its own return/shipping/payment policy copies and shows your default policies from then on. No change on the default store. Returns the store settings (policySource per kind, usesOwnPolicy).
   */
  async createStorefrontPolicyUseSharedRaw(requestParameters: CreateStorefrontPolicyUseSharedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateStorefrontSettingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontPolicyUseShared.');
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
      path: `/v1/storefronts/{id}/policies/use-shared`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateStorefrontSettingResponseFromJSON(jsonValue));
  }

  /**
   * Make a store use your shared policies: a non-default store drops its own return/shipping/payment policy copies and shows your default policies from then on. No change on the default store. Returns the store settings (policySource per kind, usesOwnPolicy).
   */
  async createStorefrontPolicyUseShared(requestParameters: CreateStorefrontPolicyUseSharedRequest, initOverrides?: RequestInit): Promise<UpdateStorefrontSettingResponse> {
    const response = await this.createStorefrontPolicyUseSharedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Flip a store live. Fails with storefront_requirements_missing (and the missing list) when ship-from, shipping policy, return policy or payouts are not set.
   */
  async createStorefrontPublishRaw(requestParameters: CreateStorefrontPublishRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontPublish.');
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
      path: `/v1/storefronts/{id}/publish`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Flip a store live. Fails with storefront_requirements_missing (and the missing list) when ship-from, shipping policy, return policy or payouts are not set.
   */
  async createStorefrontPublish(requestParameters: CreateStorefrontPublishRequest, initOverrides?: RequestInit): Promise<StorefrontResponse> {
    const response = await this.createStorefrontPublishRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add a section to a store (kind hero | listings | collections | about | policies | social | announcement | faq | creations).
   */
  async createStorefrontSectionByIdRaw(requestParameters: CreateStorefrontSectionByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontSectionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStorefrontSectionById.');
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
      path: `/v1/storefronts/{id}/sections`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontSectionResponseFromJSON(jsonValue));
  }

  /**
   * Add a section to a store (kind hero | listings | collections | about | policies | social | announcement | faq | creations).
   */
  async createStorefrontSectionById(requestParameters: CreateStorefrontSectionByIdRequest, initOverrides?: RequestInit): Promise<StorefrontSectionResponse> {
    const response = await this.createStorefrontSectionByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Archive a store. If it was the default, your oldest remaining store becomes the default.
   */
  async deleteStorefrontRaw(requestParameters: DeleteStorefrontRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteStorefront.');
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
      path: `/v1/storefronts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Archive a store. If it was the default, your oldest remaining store becomes the default.
   */
  async deleteStorefront(requestParameters: DeleteStorefrontRequest, initOverrides?: RequestInit): Promise<StorefrontResponse> {
    const response = await this.deleteStorefrontRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a section from a store. Listings on a removed shelf stay live.
   */
  async deleteStorefrontSectionBySectionIdRaw(requestParameters: DeleteStorefrontSectionBySectionIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteStorefrontSectionBySectionId.');
    }

    if (requestParameters.sectionId === null || requestParameters.sectionId === undefined) {
      throw new runtime.RequiredError('sectionId','Required parameter requestParameters.sectionId was null or undefined when calling deleteStorefrontSectionBySectionId.');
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
      path: `/v1/storefronts/{id}/sections/{sectionId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"sectionId"}}`, encodeURIComponent(String(requestParameters.sectionId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Remove a section from a store. Listings on a removed shelf stay live.
   */
  async deleteStorefrontSectionBySectionId(requestParameters: DeleteStorefrontSectionBySectionIdRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteStorefrontSectionBySectionIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Revoke a team member\'s access to one store (or their all-stores grant).
   */
  async deleteStorefrontTeamAccessRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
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
      path: `/v1/storefronts/team-access`,
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Revoke a team member\'s access to one store (or their all-stores grant).
   */
  async deleteStorefrontTeamAccess(initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteStorefrontTeamAccessRaw(initOverrides);
    return await response.value();
  }

  /**
   * What is usable in the Hub right now, from real state: funding (the pool can lend, you have a line, your notify-me entry), staking (pool deposits open, you hold a position), invoiceAdvance (an advance can be drawn against a wholesale invoice) and decor (showroom decor is provisioned). A surface that is off is hidden in the apps, never shown as unavailable.
   */
  async getHubCapabilityRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetHubCapabilityResponse>> {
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
      path: `/v1/hub/capabilities`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetHubCapabilityResponseFromJSON(jsonValue));
  }

  /**
   * What is usable in the Hub right now, from real state: funding (the pool can lend, you have a line, your notify-me entry), staking (pool deposits open, you hold a position), invoiceAdvance (an advance can be drawn against a wholesale invoice) and decor (showroom decor is provisioned). A surface that is off is hidden in the apps, never shown as unavailable.
   */
  async getHubCapability(initOverrides?: RequestInit): Promise<GetHubCapabilityResponse> {
    const response = await this.getHubCapabilityRaw(initOverrides);
    return await response.value();
  }

  /**
   * A Hub section\'s setup checklist: each step, whether it is done and the page that completes it. Derived from what exists, never stored.
   */
  async getHubSetupRaw(requestParameters: GetHubSetupRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetHubSetupResponse>> {
    if (requestParameters.section === null || requestParameters.section === undefined) {
      throw new runtime.RequiredError('section','Required parameter requestParameters.section was null or undefined when calling getHubSetup.');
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
      path: `/v1/hub/setup/{section}`.replace(`{${"section"}}`, encodeURIComponent(String(requestParameters.section))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetHubSetupResponseFromJSON(jsonValue));
  }

  /**
   * A Hub section\'s setup checklist: each step, whether it is done and the page that completes it. Derived from what exists, never stored.
   */
  async getHubSetup(requestParameters: GetHubSetupRequest, initOverrides?: RequestInit): Promise<GetHubSetupResponse> {
    const response = await this.getHubSetupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store\'s setup checklist: each step (marketplace connected, ship-from, default policies, plan, extension, detected-events rules, and the optional desktop app, email inbox and teammate) with whether it is done, dismissed, optional, and the page that completes it. Derived from live state; `complete` once every required step is done or dismissed.
   */
  async getSetupStoreRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSetupStoreResponse>> {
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
      path: `/v1/setup/store`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSetupStoreResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s setup checklist: each step (marketplace connected, ship-from, default policies, plan, extension, detected-events rules, and the optional desktop app, email inbox and teammate) with whether it is done, dismissed, optional, and the page that completes it. Derived from live state; `complete` once every required step is done or dismissed.
   */
  async getSetupStore(initOverrides?: RequestInit): Promise<GetSetupStoreResponse> {
    const response = await this.getSetupStoreRaw(initOverrides);
    return await response.value();
  }

  /**
   * A store\'s brand kit: kit (what you saved: logoUrl, markUrl, colors { primary, accent, ink, paper }, fonts { heading, body }, voice { tone, use, avoid, signOff }, packagingNote; null = not set) and effective (the kit with unset logo/colours filled from the store\'s theme and Shop profile: what its site, profile, lookbooks, stories and Write with AI start from).
   */
  async getStorefrontBrandKitRaw(requestParameters: GetStorefrontBrandKitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontBrandKitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStorefrontBrandKit.');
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
      path: `/v1/storefronts/{id}/brand-kit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontBrandKitResponseFromJSON(jsonValue));
  }

  /**
   * A store\'s brand kit: kit (what you saved: logoUrl, markUrl, colors { primary, accent, ink, paper }, fonts { heading, body }, voice { tone, use, avoid, signOff }, packagingNote; null = not set) and effective (the kit with unset logo/colours filled from the store\'s theme and Shop profile: what its site, profile, lookbooks, stories and Write with AI start from).
   */
  async getStorefrontBrandKit(requestParameters: GetStorefrontBrandKitRequest, initOverrides?: RequestInit): Promise<GetStorefrontBrandKitResponse> {
    const response = await this.getStorefrontBrandKitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One store: name, slug, status (draft|live|paused|archived), isDefault, nameAuto, onboardedAt, currency (null = never chosen).
   */
  async getStorefrontByIdRaw(requestParameters: GetStorefrontByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStorefrontById.');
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
      path: `/v1/storefronts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponseFromJSON(jsonValue));
  }

  /**
   * One store: name, slug, status (draft|live|paused|archived), isDefault, nameAuto, onboardedAt, currency (null = never chosen).
   */
  async getStorefrontById(requestParameters: GetStorefrontByIdRequest, initOverrides?: RequestInit): Promise<StorefrontResponse> {
    const response = await this.getStorefrontByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Crossly Shop setup state: whether you have a store, the generated name/slug a skip would use, each optional step and whether it is done, the listing-gate requirements, payouts readiness and the public URL once live.
   */
  async getStorefrontOnboardingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontOnboardingResponse>> {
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
      path: `/v1/storefronts/onboarding`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontOnboardingResponseFromJSON(jsonValue));
  }

  /**
   * Crossly Shop setup state: whether you have a store, the generated name/slug a skip would use, each optional step and whether it is done, the listing-gate requirements, payouts readiness and the public URL once live.
   */
  async getStorefrontOnboarding(initOverrides?: RequestInit): Promise<GetStorefrontOnboardingResponse> {
    const response = await this.getStorefrontOnboardingRaw(initOverrides);
    return await response.value();
  }

  /**
   * A store\'s policies: per kind (shipping, return, payment) the preset the store picked (presetId, null = your default) and what the store resolves to (resolvedPresetId, resolvedPresetName, level: store | seller_default | legacy | default, body).
   */
  async getStorefrontPolicyRaw(requestParameters: GetStorefrontPolicyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontPolicyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStorefrontPolicy.');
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
      path: `/v1/storefronts/{id}/policies`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontPolicyResponseFromJSON(jsonValue));
  }

  /**
   * A store\'s policies: per kind (shipping, return, payment) the preset the store picked (presetId, null = your default) and what the store resolves to (resolvedPresetId, resolvedPresetName, level: store | seller_default | legacy | default, body).
   */
  async getStorefrontPolicy(requestParameters: GetStorefrontPolicyRequest, initOverrides?: RequestInit): Promise<GetStorefrontPolicyResponse> {
    const response = await this.getStorefrontPolicyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What this store still needs before a NEW Crossly listing can publish into it: ship_from, shipping_policy, return_policy, payouts — with where to fix each.
   */
  async getStorefrontRequirementRaw(requestParameters: GetStorefrontRequirementRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontRequirementResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStorefrontRequirement.');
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
      path: `/v1/storefronts/{id}/requirements`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontRequirementResponseFromJSON(jsonValue));
  }

  /**
   * What this store still needs before a NEW Crossly listing can publish into it: ship_from, shipping_policy, return_policy, payouts — with where to fix each.
   */
  async getStorefrontRequirement(requestParameters: GetStorefrontRequirementRequest, initOverrides?: RequestInit): Promise<GetStorefrontRequirementResponse> {
    const response = await this.getStorefrontRequirementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A store\'s settings: design (banner, logo, theme, SEO, social, published), ship-from, return address, policies (storePolicies: the store\'s preset picks + what each kind resolves to), custom-order flag, featured listings, bundle discount, custom domain. DEPRECATED aliases, resolved through the policy cascade: offersFreeShipping, freeShippingThresholdCents, offersLocalPickup, localCourierEnabled, acceptsLayaway, sellerProtections, requestArrivalCondition, arrivalConditionWindowHours — use /v1/storefronts/:id/policies and the preset fields.
   */
  async getStorefrontSettingRaw(requestParameters: GetStorefrontSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontSettingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStorefrontSetting.');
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
      path: `/v1/storefronts/{id}/settings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontSettingResponseFromJSON(jsonValue));
  }

  /**
   * A store\'s settings: design (banner, logo, theme, SEO, social, published), ship-from, return address, policies (storePolicies: the store\'s preset picks + what each kind resolves to), custom-order flag, featured listings, bundle discount, custom domain. DEPRECATED aliases, resolved through the policy cascade: offersFreeShipping, freeShippingThresholdCents, offersLocalPickup, localCourierEnabled, acceptsLayaway, sellerProtections, requestArrivalCondition, arrivalConditionWindowHours — use /v1/storefronts/:id/policies and the preset fields.
   */
  async getStorefrontSetting(requestParameters: GetStorefrontSettingRequest, initOverrides?: RequestInit): Promise<GetStorefrontSettingResponse> {
    const response = await this.getStorefrontSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Is this store slug free? Checks shape, reserved words, current slugs and retired ones.
   */
  async getStorefrontSlugAvailableRaw(requestParameters: GetStorefrontSlugAvailableRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontSlugAvailableResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getStorefrontSlugAvailable.');
    }

    const queryParameters: any = {};

    if (requestParameters.slug !== undefined) {
      queryParameters['slug'] = requestParameters.slug;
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
      path: `/v1/storefronts/slug-available`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontSlugAvailableResponseFromJSON(jsonValue));
  }

  /**
   * Is this store slug free? Checks shape, reserved words, current slugs and retired ones.
   */
  async getStorefrontSlugAvailable(requestParameters: GetStorefrontSlugAvailableRequest, initOverrides?: RequestInit): Promise<GetStorefrontSlugAvailableResponse> {
    const response = await this.getStorefrontSlugAvailableRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A store\'s sections in display order.
   */
  async listStorefrontSectionsByIdRaw(requestParameters: ListStorefrontSectionsByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse4>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listStorefrontSectionsById.');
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
      path: `/v1/storefronts/{id}/sections`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse4FromJSON(jsonValue));
  }

  /**
   * A store\'s sections in display order.
   */
  async listStorefrontSectionsById(requestParameters: ListStorefrontSectionsByIdRequest, initOverrides?: RequestInit): Promise<StorefrontResponse4> {
    const response = await this.listStorefrontSectionsByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every active per-store grant you have made to team members (storefrontId null = all stores).
   */
  async listStorefrontTeamAccessRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStorefrontTeamAccessResponse>> {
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
      path: `/v1/storefronts/team-access`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStorefrontTeamAccessResponseFromJSON(jsonValue));
  }

  /**
   * Every active per-store grant you have made to team members (storefrontId null = all stores).
   */
  async listStorefrontTeamAccess(initOverrides?: RequestInit): Promise<ListStorefrontTeamAccessResponse> {
    const response = await this.listStorefrontTeamAccessRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your stores (default first). includeArchived=true adds archived ones.
   */
  async listStorefrontsRaw(requestParameters: ListStorefrontsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStorefrontsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.includeArchived !== undefined) {
      queryParameters['includeArchived'] = requestParameters.includeArchived;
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
      path: `/v1/storefronts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStorefrontsResponseFromJSON(jsonValue));
  }

  /**
   * Your stores (default first). includeArchived=true adds archived ones.
   */
  async listStorefronts(requestParameters: ListStorefrontsRequest = {}, initOverrides?: RequestInit): Promise<ListStorefrontsResponse> {
    const response = await this.listStorefrontsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a store\'s brand kit (any subset; null clears a field; colors, fonts and voice merge). Colours are hex (#1a2b3c); fonts one of the curated list (inter, dm-sans, manrope, poppins, montserrat, space-grotesk, syne, playfair, cormorant, fraunces, dm-serif, libre-baskerville, bebas-neue, archivo-black, caveat, jetbrains-mono); voice.tone friendly | professional | playful | minimal; voice.use / voice.avoid up to 20 phrases each.
   */
  async updateStorefrontBrandKitRaw(requestParameters: UpdateStorefrontBrandKitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontBrandKitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontBrandKit.');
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
      path: `/v1/storefronts/{id}/brand-kit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontBrandKitResponseFromJSON(jsonValue));
  }

  /**
   * Change a store\'s brand kit (any subset; null clears a field; colors, fonts and voice merge). Colours are hex (#1a2b3c); fonts one of the curated list (inter, dm-sans, manrope, poppins, montserrat, space-grotesk, syne, playfair, cormorant, fraunces, dm-serif, libre-baskerville, bebas-neue, archivo-black, caveat, jetbrains-mono); voice.tone friendly | professional | playful | minimal; voice.use / voice.avoid up to 20 phrases each.
   */
  async updateStorefrontBrandKit(requestParameters: UpdateStorefrontBrandKitRequest, initOverrides?: RequestInit): Promise<GetStorefrontBrandKitResponse> {
    const response = await this.updateStorefrontBrandKitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename a store. Never changes the slug or your @handle.
   */
  async updateStorefrontByIdRaw(requestParameters: UpdateStorefrontByIdOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontById.');
    }

    if (requestParameters.updateStorefrontByIdRequest === null || requestParameters.updateStorefrontByIdRequest === undefined) {
      throw new runtime.RequiredError('updateStorefrontByIdRequest','Required parameter requestParameters.updateStorefrontByIdRequest was null or undefined when calling updateStorefrontById.');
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
      path: `/v1/storefronts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStorefrontByIdRequestToJSON(requestParameters.updateStorefrontByIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Rename a store. Never changes the slug or your @handle.
   */
  async updateStorefrontById(requestParameters: UpdateStorefrontByIdOperationRequest, initOverrides?: RequestInit): Promise<StorefrontResponse> {
    const response = await this.updateStorefrontByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a store\'s currency (ISO 4217, e.g. GBP): what its inventory values, totals and analytics show in, and what a price sent without a currency is stored in.
   */
  async updateStorefrontCurrencyRaw(requestParameters: UpdateStorefrontCurrencyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontCurrency.');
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
      path: `/v1/storefronts/{id}/currency`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Set a store\'s currency (ISO 4217, e.g. GBP): what its inventory values, totals and analytics show in, and what a price sent without a currency is stored in.
   */
  async updateStorefrontCurrency(requestParameters: UpdateStorefrontCurrencyRequest, initOverrides?: RequestInit): Promise<StorefrontResponse> {
    const response = await this.updateStorefrontCurrencyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make this store your default (where a Crossly publish with no storefrontId lands).
   */
  async updateStorefrontDefaultRaw(requestParameters: UpdateStorefrontDefaultRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontDefault.');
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
      path: `/v1/storefronts/{id}/default`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Make this store your default (where a Crossly publish with no storefrontId lands).
   */
  async updateStorefrontDefault(requestParameters: UpdateStorefrontDefaultRequest, initOverrides?: RequestInit): Promise<StorefrontResponse> {
    const response = await this.updateStorefrontDefaultRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a store\'s policies: shippingPresetId, returnPresetId, paymentPresetId (a policy preset of that kind you own, or null for your default). Omitted = unchanged. Listings in the store with no preset of their own follow these.
   */
  async updateStorefrontPolicyRaw(requestParameters: UpdateStorefrontPolicyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStorefrontPolicyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontPolicy.');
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
      path: `/v1/storefronts/{id}/policies`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStorefrontPolicyResponseFromJSON(jsonValue));
  }

  /**
   * Set a store\'s policies: shippingPresetId, returnPresetId, paymentPresetId (a policy preset of that kind you own, or null for your default). Omitted = unchanged. Listings in the store with no preset of their own follow these.
   */
  async updateStorefrontPolicy(requestParameters: UpdateStorefrontPolicyRequest, initOverrides?: RequestInit): Promise<GetStorefrontPolicyResponse> {
    const response = await this.updateStorefrontPolicyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename, show/hide, refill (listings shelves) or reconfigure one section of a store.
   */
  async updateStorefrontSectionBySectionIdRaw(requestParameters: UpdateStorefrontSectionBySectionIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontSectionResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontSectionBySectionId.');
    }

    if (requestParameters.sectionId === null || requestParameters.sectionId === undefined) {
      throw new runtime.RequiredError('sectionId','Required parameter requestParameters.sectionId was null or undefined when calling updateStorefrontSectionBySectionId.');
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
      path: `/v1/storefronts/{id}/sections/{sectionId}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))).replace(`{${"sectionId"}}`, encodeURIComponent(String(requestParameters.sectionId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontSectionResponseFromJSON(jsonValue));
  }

  /**
   * Rename, show/hide, refill (listings shelves) or reconfigure one section of a store.
   */
  async updateStorefrontSectionBySectionId(requestParameters: UpdateStorefrontSectionBySectionIdRequest, initOverrides?: RequestInit): Promise<StorefrontSectionResponse> {
    const response = await this.updateStorefrontSectionBySectionIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a store\'s section order in one atomic call: every section id, top to bottom.
   */
  async updateStorefrontSectionReorderByIdRaw(requestParameters: UpdateStorefrontSectionReorderByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse4>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontSectionReorderById.');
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
      path: `/v1/storefronts/{id}/sections/reorder`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponse4FromJSON(jsonValue));
  }

  /**
   * Set a store\'s section order in one atomic call: every section id, top to bottom.
   */
  async updateStorefrontSectionReorderById(requestParameters: UpdateStorefrontSectionReorderByIdRequest, initOverrides?: RequestInit): Promise<StorefrontResponse4> {
    const response = await this.updateStorefrontSectionReorderByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update a store\'s settings. Omitted fields are unchanged, null clears. Policies replace wholesale. shippingPresetId / returnPresetId / paymentPresetId pick the store\'s presets. The checkout-term fields (offersFreeShipping … arrivalConditionWindowHours) are DEPRECATED aliases: they are written into the store\'s preset.
   */
  async updateStorefrontSettingRaw(requestParameters: UpdateStorefrontSettingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateStorefrontSettingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontSetting.');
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
      path: `/v1/storefronts/{id}/settings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateStorefrontSettingResponseFromJSON(jsonValue));
  }

  /**
   * Update a store\'s settings. Omitted fields are unchanged, null clears. Policies replace wholesale. shippingPresetId / returnPresetId / paymentPresetId pick the store\'s presets. The checkout-term fields (offersFreeShipping … arrivalConditionWindowHours) are DEPRECATED aliases: they are written into the store\'s preset.
   */
  async updateStorefrontSetting(requestParameters: UpdateStorefrontSettingRequest, initOverrides?: RequestInit): Promise<UpdateStorefrontSettingResponse> {
    const response = await this.updateStorefrontSettingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a store\'s slug. The old slug keeps redirecting to the store.
   */
  async updateStorefrontSlugRaw(requestParameters: UpdateStorefrontSlugRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontSlug.');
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
      path: `/v1/storefronts/{id}/slug`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Change a store\'s slug. The old slug keeps redirecting to the store.
   */
  async updateStorefrontSlug(requestParameters: UpdateStorefrontSlugRequest, initOverrides?: RequestInit): Promise<StorefrontResponse> {
    const response = await this.updateStorefrontSlugRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a store\'s status: draft | live | paused | archived. A live store is public once it has a live listing.
   */
  async updateStorefrontStatusRaw(requestParameters: UpdateStorefrontStatusRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<StorefrontResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStorefrontStatus.');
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
      path: `/v1/storefronts/{id}/status`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => StorefrontResponseFromJSON(jsonValue));
  }

  /**
   * Set a store\'s status: draft | live | paused | archived. A live store is public once it has a live listing.
   */
  async updateStorefrontStatus(requestParameters: UpdateStorefrontStatusRequest, initOverrides?: RequestInit): Promise<StorefrontResponse> {
    const response = await this.updateStorefrontStatusRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Grant (or replace) a team member\'s access to one store, or to every store (storefrontId null), with scopes.
   */
  async updateStorefrontTeamAccessRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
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
      path: `/v1/storefronts/team-access`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Grant (or replace) a team member\'s access to one store, or to every store (storefrontId null), with scopes.
   */
  async updateStorefrontTeamAccess(initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.updateStorefrontTeamAccessRaw(initOverrides);
    return await response.value();
  }

}

export enum CreateSetupStoreDismissStepIdEnum {
  Marketplace = 'marketplace',
  ShipFrom = 'ship-from',
  Policies = 'policies',
  Plan = 'plan',
  Extension = 'extension',
  DetectedEvents = 'detected-events',
  Desktop = 'desktop',
  Email = 'email',
  Teammate = 'teammate'
}
export enum GetHubSetupSectionEnum {
  Storefront = 'storefront',
  Wholesale = 'wholesale',
  Ads = 'ads',
  Rentals = 'rentals',
  Funding = 'funding',
  World = 'world',
  Vault = 'vault',
  Discounts = 'discounts',
  Branding = 'branding',
  Drops = 'drops',
  Events = 'events',
  Market = 'market',
  Payouts = 'payouts',
  Live = 'live'
}
