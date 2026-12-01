import * as runtime from '../runtime.ts';
import {
  CreateProductionCandidateAcceptRequest,
  CreateProductionCandidateAcceptRequestFromJSON,
  CreateProductionCandidateAcceptRequestToJSON,
  CreateProductionCandidateAcceptResponse,
  CreateProductionCandidateAcceptResponseFromJSON,
  CreateProductionCandidateAcceptResponseToJSON,
  CreateProductionCandidateVoteRequest,
  CreateProductionCandidateVoteRequestFromJSON,
  CreateProductionCandidateVoteRequestToJSON,
  CreateProductionCandidateVoteResponse,
  CreateProductionCandidateVoteResponseFromJSON,
  CreateProductionCandidateVoteResponseToJSON,
  CreateProductionDesignBriefRequest,
  CreateProductionDesignBriefRequestFromJSON,
  CreateProductionDesignBriefRequestToJSON,
  CreateProductionDesignConsentRequest,
  CreateProductionDesignConsentRequestFromJSON,
  CreateProductionDesignConsentRequestToJSON,
  CreateProductionDesignSpecRequest,
  CreateProductionDesignSpecRequestFromJSON,
  CreateProductionDesignSpecRequestToJSON,
  CreateProductionDesignSpecResponse,
  CreateProductionDesignSpecResponseFromJSON,
  CreateProductionDesignSpecResponseToJSON,
  CreateProductionEstimateRequest,
  CreateProductionEstimateRequestFromJSON,
  CreateProductionEstimateRequestToJSON,
  CreateProductionEstimateResponse,
  CreateProductionEstimateResponseFromJSON,
  CreateProductionEstimateResponseToJSON,
  CreateProductionRunPurchaseRequest,
  CreateProductionRunPurchaseRequestFromJSON,
  CreateProductionRunPurchaseRequestToJSON,
  CreateProductionRunPurchaseResponse,
  CreateProductionRunPurchaseResponseFromJSON,
  CreateProductionRunPurchaseResponseToJSON,
  CreateReceiptRelistResponse,
  CreateReceiptRelistResponseFromJSON,
  CreateReceiptRelistResponseToJSON,
  GetProductionBallotResponse,
  GetProductionBallotResponseFromJSON,
  GetProductionBallotResponseToJSON,
  GetProductionCandidateResponse,
  GetProductionCandidateResponseFromJSON,
  GetProductionCandidateResponseToJSON,
  GetProductionDesignPrefResponse,
  GetProductionDesignPrefResponseFromJSON,
  GetProductionDesignPrefResponseToJSON,
  GetProductionDropResponse,
  GetProductionDropResponseFromJSON,
  GetProductionDropResponseToJSON,
  GetProductionEarningResponse,
  GetProductionEarningResponseFromJSON,
  GetProductionEarningResponseToJSON,
  GetProductionLineResponse,
  GetProductionLineResponseFromJSON,
  GetProductionLineResponseToJSON,
  GetProductionPoReconcileResponse,
  GetProductionPoReconcileResponseFromJSON,
  GetProductionPoReconcileResponseToJSON,
  GetProductionPoResponse,
  GetProductionPoResponseFromJSON,
  GetProductionPoResponseToJSON,
  GetProductionRunResponse,
  GetProductionRunResponseFromJSON,
  GetProductionRunResponseToJSON,
  GetShopListingProvenanceResponse,
  GetShopListingProvenanceResponseFromJSON,
  GetShopListingProvenanceResponseToJSON,
  UpdateProductionPoRequest,
  UpdateProductionPoRequestFromJSON,
  UpdateProductionPoRequestToJSON,
  UpdateProductionPoResponse,
  UpdateProductionPoResponseFromJSON,
  UpdateProductionPoResponseToJSON,
} from '../models/index.ts';

export interface CreateProductionCandidateAcceptOperationRequest {
  id: string;
  createProductionCandidateAcceptRequest: CreateProductionCandidateAcceptRequest;
}

export interface CreateProductionCandidatePoRequest {
  id: string;
}

export interface CreateProductionCandidateVoteOperationRequest {
  id: string;
  createProductionCandidateVoteRequest?: CreateProductionCandidateVoteRequest;
}

export interface CreateProductionDesignBriefOperationRequest {
  cosmeticId: string;
  createProductionDesignBriefRequest: CreateProductionDesignBriefRequest;
}

export interface CreateProductionDesignConsentOperationRequest {
  cosmeticId: string;
  createProductionDesignConsentRequest: CreateProductionDesignConsentRequest;
}

export interface CreateProductionDesignSpecOperationRequest {
  cosmeticId: string;
  createProductionDesignSpecRequest: CreateProductionDesignSpecRequest;
}

export interface CreateProductionEstimateOperationRequest {
  createProductionEstimateRequest: CreateProductionEstimateRequest;
}

export interface CreateProductionRunPurchaseOperationRequest {
  id: string;
  createProductionRunPurchaseRequest?: CreateProductionRunPurchaseRequest;
}

export interface CreateReceiptRelistRequest {
  id: string;
}

export interface GetProductionDesignPrefRequest {
  cosmeticId: string;
}

export interface GetProductionPoRequest {
  candidateId?: string;
}

export interface GetProductionPoReconcileRequest {
  poId: string;
}

export interface GetShopListingProvenanceRequest {
  slug: string;
}

export interface UpdateProductionPoOperationRequest {
  poId: string;
  updateProductionPoRequest: UpdateProductionPoRequest;
}

export class ProductionApi extends runtime.BaseAPI {

  /**
   * Accept a graduated design\'s production terms (edition size, cost, holder access).
   */
  async createProductionCandidateAcceptRaw(requestParameters: CreateProductionCandidateAcceptOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateProductionCandidateAcceptResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createProductionCandidateAccept.');
    }

    if (requestParameters.createProductionCandidateAcceptRequest === null || requestParameters.createProductionCandidateAcceptRequest === undefined) {
      throw new runtime.RequiredError('createProductionCandidateAcceptRequest','Required parameter requestParameters.createProductionCandidateAcceptRequest was null or undefined when calling createProductionCandidateAccept.');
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
      path: `/v1/production/candidates/{id}/accept`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateProductionCandidateAcceptRequestToJSON(requestParameters.createProductionCandidateAcceptRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateProductionCandidateAcceptResponseFromJSON(jsonValue));
  }

  /**
   * Accept a graduated design\'s production terms (edition size, cost, holder access).
   */
  async createProductionCandidateAccept(requestParameters: CreateProductionCandidateAcceptOperationRequest, initOverrides?: RequestInit): Promise<CreateProductionCandidateAcceptResponse> {
    const response = await this.createProductionCandidateAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ops: open a purchase order for a candidate. Admin PAT only.
   */
  async createProductionCandidatePoRaw(requestParameters: CreateProductionCandidatePoRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateProductionPoResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createProductionCandidatePo.');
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
      path: `/v1/production/candidates/{id}/po`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateProductionPoResponseFromJSON(jsonValue));
  }

  /**
   * Ops: open a purchase order for a candidate. Admin PAT only.
   */
  async createProductionCandidatePo(requestParameters: CreateProductionCandidatePoRequest, initOverrides?: RequestInit): Promise<UpdateProductionPoResponse> {
    const response = await this.createProductionCandidatePoRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Back (support: true) or un-back a design on the production ballot. One vote per person per design; voters must have bought on Crossly.
   */
  async createProductionCandidateVoteRaw(requestParameters: CreateProductionCandidateVoteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateProductionCandidateVoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createProductionCandidateVote.');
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
      path: `/v1/production/candidates/{id}/vote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateProductionCandidateVoteRequestToJSON(requestParameters.createProductionCandidateVoteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateProductionCandidateVoteResponseFromJSON(jsonValue));
  }

  /**
   * Back (support: true) or un-back a design on the production ballot. One vote per person per design; voters must have bought on Crossly.
   */
  async createProductionCandidateVote(requestParameters: CreateProductionCandidateVoteOperationRequest, initOverrides?: RequestInit): Promise<CreateProductionCandidateVoteResponse> {
    const response = await this.createProductionCandidateVoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a design\'s production brief (materials, finish, box, reference images).
   */
  async createProductionDesignBriefRaw(requestParameters: CreateProductionDesignBriefOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateProductionDesignSpecResponse>> {
    if (requestParameters.cosmeticId === null || requestParameters.cosmeticId === undefined) {
      throw new runtime.RequiredError('cosmeticId','Required parameter requestParameters.cosmeticId was null or undefined when calling createProductionDesignBrief.');
    }

    if (requestParameters.createProductionDesignBriefRequest === null || requestParameters.createProductionDesignBriefRequest === undefined) {
      throw new runtime.RequiredError('createProductionDesignBriefRequest','Required parameter requestParameters.createProductionDesignBriefRequest was null or undefined when calling createProductionDesignBrief.');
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
      path: `/v1/production/designs/{cosmeticId}/brief`.replace(`{${"cosmeticId"}}`, encodeURIComponent(String(requestParameters.cosmeticId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateProductionDesignBriefRequestToJSON(requestParameters.createProductionDesignBriefRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateProductionDesignSpecResponseFromJSON(jsonValue));
  }

  /**
   * Set a design\'s production brief (materials, finish, box, reference images).
   */
  async createProductionDesignBrief(requestParameters: CreateProductionDesignBriefOperationRequest, initOverrides?: RequestInit): Promise<CreateProductionDesignSpecResponse> {
    const response = await this.createProductionDesignBriefRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Opt a design in or out of physical production.
   */
  async createProductionDesignConsentRaw(requestParameters: CreateProductionDesignConsentOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateProductionDesignSpecResponse>> {
    if (requestParameters.cosmeticId === null || requestParameters.cosmeticId === undefined) {
      throw new runtime.RequiredError('cosmeticId','Required parameter requestParameters.cosmeticId was null or undefined when calling createProductionDesignConsent.');
    }

    if (requestParameters.createProductionDesignConsentRequest === null || requestParameters.createProductionDesignConsentRequest === undefined) {
      throw new runtime.RequiredError('createProductionDesignConsentRequest','Required parameter requestParameters.createProductionDesignConsentRequest was null or undefined when calling createProductionDesignConsent.');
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
      path: `/v1/production/designs/{cosmeticId}/consent`.replace(`{${"cosmeticId"}}`, encodeURIComponent(String(requestParameters.cosmeticId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateProductionDesignConsentRequestToJSON(requestParameters.createProductionDesignConsentRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateProductionDesignSpecResponseFromJSON(jsonValue));
  }

  /**
   * Opt a design in or out of physical production.
   */
  async createProductionDesignConsent(requestParameters: CreateProductionDesignConsentOperationRequest, initOverrides?: RequestInit): Promise<CreateProductionDesignSpecResponse> {
    const response = await this.createProductionDesignConsentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a design\'s production spec (category, materials, complexity, packaging).
   */
  async createProductionDesignSpecRaw(requestParameters: CreateProductionDesignSpecOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateProductionDesignSpecResponse>> {
    if (requestParameters.cosmeticId === null || requestParameters.cosmeticId === undefined) {
      throw new runtime.RequiredError('cosmeticId','Required parameter requestParameters.cosmeticId was null or undefined when calling createProductionDesignSpec.');
    }

    if (requestParameters.createProductionDesignSpecRequest === null || requestParameters.createProductionDesignSpecRequest === undefined) {
      throw new runtime.RequiredError('createProductionDesignSpecRequest','Required parameter requestParameters.createProductionDesignSpecRequest was null or undefined when calling createProductionDesignSpec.');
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
      path: `/v1/production/designs/{cosmeticId}/spec`.replace(`{${"cosmeticId"}}`, encodeURIComponent(String(requestParameters.cosmeticId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateProductionDesignSpecRequestToJSON(requestParameters.createProductionDesignSpecRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateProductionDesignSpecResponseFromJSON(jsonValue));
  }

  /**
   * Set a design\'s production spec (category, materials, complexity, packaging).
   */
  async createProductionDesignSpec(requestParameters: CreateProductionDesignSpecOperationRequest, initOverrides?: RequestInit): Promise<CreateProductionDesignSpecResponse> {
    const response = await this.createProductionDesignSpecRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Estimate a run\'s landed cost from a spec + edition size (overshoots for safety).
   */
  async createProductionEstimateRaw(requestParameters: CreateProductionEstimateOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateProductionEstimateResponse>> {
    if (requestParameters.createProductionEstimateRequest === null || requestParameters.createProductionEstimateRequest === undefined) {
      throw new runtime.RequiredError('createProductionEstimateRequest','Required parameter requestParameters.createProductionEstimateRequest was null or undefined when calling createProductionEstimate.');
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
      path: `/v1/production/estimate`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateProductionEstimateRequestToJSON(requestParameters.createProductionEstimateRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateProductionEstimateResponseFromJSON(jsonValue));
  }

  /**
   * Estimate a run\'s landed cost from a spec + edition size (overshoots for safety).
   */
  async createProductionEstimate(requestParameters: CreateProductionEstimateOperationRequest, initOverrides?: RequestInit): Promise<CreateProductionEstimateResponse> {
    const response = await this.createProductionEstimateRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Buy a limited-edition unit of a physical run (holder pricing applies).
   */
  async createProductionRunPurchaseRaw(requestParameters: CreateProductionRunPurchaseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateProductionRunPurchaseResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createProductionRunPurchase.');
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
      path: `/v1/production/runs/{id}/purchase`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateProductionRunPurchaseRequestToJSON(requestParameters.createProductionRunPurchaseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateProductionRunPurchaseResponseFromJSON(jsonValue));
  }

  /**
   * Buy a limited-edition unit of a physical run (holder pricing applies).
   */
  async createProductionRunPurchase(requestParameters: CreateProductionRunPurchaseOperationRequest, initOverrides?: RequestInit): Promise<CreateProductionRunPurchaseResponse> {
    const response = await this.createProductionRunPurchaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sell it again: a draft listing of something you bought on Crossly, carrying its purchase receipt so the next buyer inherits its provenance.
   */
  async createReceiptRelistRaw(requestParameters: CreateReceiptRelistRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateReceiptRelistResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createReceiptRelist.');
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
      path: `/v1/receipts/{id}/relist`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateReceiptRelistResponseFromJSON(jsonValue));
  }

  /**
   * Sell it again: a draft listing of something you bought on Crossly, carrying its purchase receipt so the next buyer inherits its provenance.
   */
  async createReceiptRelist(requestParameters: CreateReceiptRelistRequest, initOverrides?: RequestInit): Promise<CreateReceiptRelistResponse> {
    const response = await this.createReceiptRelistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The ballot: designs waiting for a physical run, most backed first, and whether you may vote.
   */
  async getProductionBallotRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetProductionBallotResponse>> {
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
      path: `/v1/production/ballot`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetProductionBallotResponseFromJSON(jsonValue));
  }

  /**
   * The ballot: designs waiting for a physical run, most backed first, and whether you may vote.
   */
  async getProductionBallot(initOverrides?: RequestInit): Promise<GetProductionBallotResponse> {
    const response = await this.getProductionBallotRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your designs that have graduated toward a physical run.
   */
  async getProductionCandidateRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetProductionCandidateResponse>> {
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
      path: `/v1/production/candidates`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetProductionCandidateResponseFromJSON(jsonValue));
  }

  /**
   * Your designs that have graduated toward a physical run.
   */
  async getProductionCandidate(initOverrides?: RequestInit): Promise<GetProductionCandidateResponse> {
    const response = await this.getProductionCandidateRaw(initOverrides);
    return await response.value();
  }

  /**
   * Read a design\'s production preferences (spec, brief, opt-out).
   */
  async getProductionDesignPrefRaw(requestParameters: GetProductionDesignPrefRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetProductionDesignPrefResponse>> {
    if (requestParameters.cosmeticId === null || requestParameters.cosmeticId === undefined) {
      throw new runtime.RequiredError('cosmeticId','Required parameter requestParameters.cosmeticId was null or undefined when calling getProductionDesignPref.');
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
      path: `/v1/production/designs/{cosmeticId}/prefs`.replace(`{${"cosmeticId"}}`, encodeURIComponent(String(requestParameters.cosmeticId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetProductionDesignPrefResponseFromJSON(jsonValue));
  }

  /**
   * Read a design\'s production preferences (spec, brief, opt-out).
   */
  async getProductionDesignPref(requestParameters: GetProductionDesignPrefRequest, initOverrides?: RequestInit): Promise<GetProductionDesignPrefResponse> {
    const response = await this.getProductionDesignPrefRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Limited-edition units you own, with fulfillment status.
   */
  async getProductionDropRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetProductionDropResponse>> {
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
      path: `/v1/production/drops`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetProductionDropResponseFromJSON(jsonValue));
  }

  /**
   * Limited-edition units you own, with fulfillment status.
   */
  async getProductionDrop(initOverrides?: RequestInit): Promise<GetProductionDropResponse> {
    const response = await this.getProductionDropRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your CBX earnings from physical production (royalties + balance + lines).
   */
  async getProductionEarningRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetProductionEarningResponse>> {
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
      path: `/v1/production/earnings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetProductionEarningResponseFromJSON(jsonValue));
  }

  /**
   * Your CBX earnings from physical production (royalties + balance + lines).
   */
  async getProductionEarning(initOverrides?: RequestInit): Promise<GetProductionEarningResponse> {
    const response = await this.getProductionEarningRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your production lines dashboard (candidate + run + inventory).
   */
  async getProductionLineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetProductionLineResponse>> {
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
      path: `/v1/production/lines`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetProductionLineResponseFromJSON(jsonValue));
  }

  /**
   * Your production lines dashboard (candidate + run + inventory).
   */
  async getProductionLine(initOverrides?: RequestInit): Promise<GetProductionLineResponse> {
    const response = await this.getProductionLineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Ops: list purchase orders (optionally for one candidate). Admin PAT only.
   */
  async getProductionPoRaw(requestParameters: GetProductionPoRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetProductionPoResponse>> {
    const queryParameters: any = {};

    if (requestParameters.candidateId !== undefined) {
      queryParameters['candidateId'] = requestParameters.candidateId;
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
      path: `/v1/production/pos`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetProductionPoResponseFromJSON(jsonValue));
  }

  /**
   * Ops: list purchase orders (optionally for one candidate). Admin PAT only.
   */
  async getProductionPo(requestParameters: GetProductionPoRequest = {}, initOverrides?: RequestInit): Promise<GetProductionPoResponse> {
    const response = await this.getProductionPoRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ops: reconcile a PO\'s actuals against the estimate. Admin PAT only.
   */
  async getProductionPoReconcileRaw(requestParameters: GetProductionPoReconcileRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetProductionPoReconcileResponse>> {
    if (requestParameters.poId === null || requestParameters.poId === undefined) {
      throw new runtime.RequiredError('poId','Required parameter requestParameters.poId was null or undefined when calling getProductionPoReconcile.');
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
      path: `/v1/production/pos/{poId}/reconcile`.replace(`{${"poId"}}`, encodeURIComponent(String(requestParameters.poId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetProductionPoReconcileResponseFromJSON(jsonValue));
  }

  /**
   * Ops: reconcile a PO\'s actuals against the estimate. Admin PAT only.
   */
  async getProductionPoReconcile(requestParameters: GetProductionPoReconcileRequest, initOverrides?: RequestInit): Promise<GetProductionPoReconcileResponse> {
    const response = await this.getProductionPoReconcileRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Browse open limited-edition physical runs (graduated designs).
   */
  async getProductionRunRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetProductionRunResponse>> {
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
      path: `/v1/production/runs`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetProductionRunResponseFromJSON(jsonValue));
  }

  /**
   * Browse open limited-edition physical runs (graduated designs).
   */
  async getProductionRun(initOverrides?: RequestInit): Promise<GetProductionRunResponse> {
    const response = await this.getProductionRunRaw(initOverrides);
    return await response.value();
  }

  /**
   * Crossly provenance behind a shop listing: owners on Crossly and since when (never who or for how much). Null when not bought here.
   */
  async getShopListingProvenanceRaw(requestParameters: GetShopListingProvenanceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetShopListingProvenanceResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getShopListingProvenance.');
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
      path: `/v1/shop/listings/{slug}/provenance`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetShopListingProvenanceResponseFromJSON(jsonValue));
  }

  /**
   * Crossly provenance behind a shop listing: owners on Crossly and since when (never who or for how much). Null when not bought here.
   */
  async getShopListingProvenance(requestParameters: GetShopListingProvenanceRequest, initOverrides?: RequestInit): Promise<GetShopListingProvenanceResponse> {
    const response = await this.getShopListingProvenanceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ops: update a PO (supplier, freight, actuals, QC, status). Admin PAT only.
   */
  async updateProductionPoRaw(requestParameters: UpdateProductionPoOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateProductionPoResponse>> {
    if (requestParameters.poId === null || requestParameters.poId === undefined) {
      throw new runtime.RequiredError('poId','Required parameter requestParameters.poId was null or undefined when calling updateProductionPo.');
    }

    if (requestParameters.updateProductionPoRequest === null || requestParameters.updateProductionPoRequest === undefined) {
      throw new runtime.RequiredError('updateProductionPoRequest','Required parameter requestParameters.updateProductionPoRequest was null or undefined when calling updateProductionPo.');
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
      path: `/v1/production/pos/{poId}`.replace(`{${"poId"}}`, encodeURIComponent(String(requestParameters.poId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateProductionPoRequestToJSON(requestParameters.updateProductionPoRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateProductionPoResponseFromJSON(jsonValue));
  }

  /**
   * Ops: update a PO (supplier, freight, actuals, QC, status). Admin PAT only.
   */
  async updateProductionPo(requestParameters: UpdateProductionPoOperationRequest, initOverrides?: RequestInit): Promise<UpdateProductionPoResponse> {
    const response = await this.updateProductionPoRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
