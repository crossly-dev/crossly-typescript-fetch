import * as runtime from '../runtime.ts';
import {
  CreateMileageFromSourcingRequest,
  CreateMileageFromSourcingRequestFromJSON,
  CreateMileageFromSourcingRequestToJSON,
  CreateMileageFromSourcingResponse,
  CreateMileageFromSourcingResponseFromJSON,
  CreateMileageFromSourcingResponseToJSON,
  CreateMileagePlaceRequest,
  CreateMileagePlaceRequestFromJSON,
  CreateMileagePlaceRequestToJSON,
  CreateMileageRequest,
  CreateMileageRequestFromJSON,
  CreateMileageRequestToJSON,
  CreateMileageResponse,
  CreateMileageResponseFromJSON,
  CreateMileageResponseToJSON,
  GetMileagePlaceRouteResponse,
  GetMileagePlaceRouteResponseFromJSON,
  GetMileagePlaceRouteResponseToJSON,
  GetMileageSummaryResponse,
  GetMileageSummaryResponseFromJSON,
  GetMileageSummaryResponseToJSON,
  GetTaxSalesTaxResponse,
  GetTaxSalesTaxResponseFromJSON,
  GetTaxSalesTaxResponseToJSON,
  GetTaxScheduleCResponse,
  GetTaxScheduleCResponseFromJSON,
  GetTaxScheduleCResponseToJSON,
  ListMileagePlacesItem,
  ListMileagePlacesItemFromJSON,
  ListMileagePlacesItemToJSON,
  ListMileagePlacesResponse,
  ListMileagePlacesResponseFromJSON,
  ListMileagePlacesResponseToJSON,
  ListMileageResponse,
  ListMileageResponseFromJSON,
  ListMileageResponseToJSON,
  ListTaxCrosslyCollectsResponse,
  ListTaxCrosslyCollectsResponseFromJSON,
  ListTaxCrosslyCollectsResponseToJSON,
  ListTaxSalesTaxNotCollectedResponse,
  ListTaxSalesTaxNotCollectedResponseFromJSON,
  ListTaxSalesTaxNotCollectedResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  UpdateMileagePlaceRequest,
  UpdateMileagePlaceRequestFromJSON,
  UpdateMileagePlaceRequestToJSON,
  UpdateMileageRequest,
  UpdateMileageRequestFromJSON,
  UpdateMileageRequestToJSON,
  UpdateMileageResponse,
  UpdateMileageResponseFromJSON,
  UpdateMileageResponseToJSON,
} from '../models/index.ts';

export interface CreateMileageOperationRequest {
  createMileageRequest: CreateMileageRequest;
}

export interface CreateMileageFromSourcingOperationRequest {
  createMileageFromSourcingRequest?: CreateMileageFromSourcingRequest;
}

export interface CreateMileagePlaceOperationRequest {
  createMileagePlaceRequest: CreateMileagePlaceRequest;
}

export interface DeleteMileageRequest {
  id: string;
}

export interface DeleteMileagePlaceRequest {
  id: string;
}

export interface GetMileagePlaceRequest {
  id: string;
}

export interface GetMileagePlaceRouteRequest {
  fromPlaceId: string;
  toPlaceId: string;
}

export interface GetMileageSummaryRequest {
  year?: number;
}

export interface GetTaxSalesTaxRequest {
  from?: string;
  to?: string;
}

export interface GetTaxScheduleCRequest {
  year?: number;
}

export interface ListMileageRequest {
  year?: number;
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}

export interface ListTaxSalesTaxNotCollectedRequest {
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}

export interface UpdateMileageOperationRequest {
  id: string;
  updateMileageRequest: UpdateMileageRequest;
}

export interface UpdateMileagePlaceOperationRequest {
  id: string;
  updateMileagePlaceRequest: UpdateMileagePlaceRequest;
}

export class TaxApi extends runtime.BaseAPI {

  /**
   * Create a mileage entry. roundTrip doubles miles (miles is then one way); fromPlaceId/toPlaceId name saved places (miles may be left out when the pair was driven before); repeatWeeklyUntil writes one trip per week up to that date (not past today); sourcingLogRef ties the trip to a sourcing receipt (one trip per receipt, else 409).
   */
  async createMileageRaw(requestParameters: CreateMileageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMileageResponse>> {
    if (requestParameters.createMileageRequest === null || requestParameters.createMileageRequest === undefined) {
      throw new runtime.RequiredError('createMileageRequest','Required parameter requestParameters.createMileageRequest was null or undefined when calling createMileage.');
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
      path: `/v1/mileage`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMileageRequestToJSON(requestParameters.createMileageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMileageResponseFromJSON(jsonValue));
  }

  /**
   * Create a mileage entry. roundTrip doubles miles (miles is then one way); fromPlaceId/toPlaceId name saved places (miles may be left out when the pair was driven before); repeatWeeklyUntil writes one trip per week up to that date (not past today); sourcingLogRef ties the trip to a sourcing receipt (one trip per receipt, else 409).
   */
  async createMileage(requestParameters: CreateMileageOperationRequest, initOverrides?: RequestInit): Promise<CreateMileageResponse> {
    const response = await this.createMileageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Suggested round trips for sourcing-log receipts that name a vendor: each with a ready POST /v1/mileage draft (from the home place to the saved place the vendor names) and the trip already logged for it, if any. Writes nothing.
   */
  async createMileageFromSourcingRaw(requestParameters: CreateMileageFromSourcingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateMileageFromSourcingResponse>> {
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
      path: `/v1/mileage/from-sourcing`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMileageFromSourcingRequestToJSON(requestParameters.createMileageFromSourcingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateMileageFromSourcingResponseFromJSON(jsonValue));
  }

  /**
   * Suggested round trips for sourcing-log receipts that name a vendor: each with a ready POST /v1/mileage draft (from the home place to the saved place the vendor names) and the trip already logged for it, if any. Writes nothing.
   */
  async createMileageFromSourcing(requestParameters: CreateMileageFromSourcingOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateMileageFromSourcingResponse> {
    const response = await this.createMileageFromSourcingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save a mileage place (name, address, optional lat/lng; isHome makes it the one home).
   */
  async createMileagePlaceRaw(requestParameters: CreateMileagePlaceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMileagePlacesItem>> {
    if (requestParameters.createMileagePlaceRequest === null || requestParameters.createMileagePlaceRequest === undefined) {
      throw new runtime.RequiredError('createMileagePlaceRequest','Required parameter requestParameters.createMileagePlaceRequest was null or undefined when calling createMileagePlace.');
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
      path: `/v1/mileage/places`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateMileagePlaceRequestToJSON(requestParameters.createMileagePlaceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMileagePlacesItemFromJSON(jsonValue));
  }

  /**
   * Save a mileage place (name, address, optional lat/lng; isHome makes it the one home).
   */
  async createMileagePlace(requestParameters: CreateMileagePlaceOperationRequest, initOverrides?: RequestInit): Promise<ListMileagePlacesItem> {
    const response = await this.createMileagePlaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a mileage entry.
   */
  async deleteMileageRaw(requestParameters: DeleteMileageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteMileage.');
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
      path: `/v1/mileage/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a mileage entry.
   */
  async deleteMileage(requestParameters: DeleteMileageRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteMileageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a saved mileage place.
   */
  async deleteMileagePlaceRaw(requestParameters: DeleteMileagePlaceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteMileagePlace.');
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
      path: `/v1/mileage/places/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a saved mileage place.
   */
  async deleteMileagePlace(requestParameters: DeleteMileagePlaceRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteMileagePlaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One saved mileage place.
   */
  async getMileagePlaceRaw(requestParameters: GetMileagePlaceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMileagePlacesItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getMileagePlace.');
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
      path: `/v1/mileage/places/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMileagePlacesItemFromJSON(jsonValue));
  }

  /**
   * One saved mileage place.
   */
  async getMileagePlace(requestParameters: GetMileagePlaceRequest, initOverrides?: RequestInit): Promise<ListMileagePlacesItem> {
    const response = await this.getMileagePlaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The one-way miles of the newest trip logged between two saved places (either direction); legMiles null when never driven.
   */
  async getMileagePlaceRouteRaw(requestParameters: GetMileagePlaceRouteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMileagePlaceRouteResponse>> {
    if (requestParameters.fromPlaceId === null || requestParameters.fromPlaceId === undefined) {
      throw new runtime.RequiredError('fromPlaceId','Required parameter requestParameters.fromPlaceId was null or undefined when calling getMileagePlaceRoute.');
    }

    if (requestParameters.toPlaceId === null || requestParameters.toPlaceId === undefined) {
      throw new runtime.RequiredError('toPlaceId','Required parameter requestParameters.toPlaceId was null or undefined when calling getMileagePlaceRoute.');
    }

    const queryParameters: any = {};

    if (requestParameters.fromPlaceId !== undefined) {
      queryParameters['fromPlaceId'] = requestParameters.fromPlaceId;
    }

    if (requestParameters.toPlaceId !== undefined) {
      queryParameters['toPlaceId'] = requestParameters.toPlaceId;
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
      path: `/v1/mileage/places/route`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMileagePlaceRouteResponseFromJSON(jsonValue));
  }

  /**
   * The one-way miles of the newest trip logged between two saved places (either direction); legMiles null when never driven.
   */
  async getMileagePlaceRoute(requestParameters: GetMileagePlaceRouteRequest, initOverrides?: RequestInit): Promise<GetMileagePlaceRouteResponse> {
    const response = await this.getMileagePlaceRouteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Annual mileage totals + IRS deduction. Each trip is priced at the IRS rate on its own date (2026 has two rates, listed in `rates`); `ratePerMile` is the January rate.
   */
  async getMileageSummaryRaw(requestParameters: GetMileageSummaryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMileageSummaryResponse>> {
    const queryParameters: any = {};

    if (requestParameters.year !== undefined) {
      queryParameters['year'] = requestParameters.year;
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
      path: `/v1/mileage/summary`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMileageSummaryResponseFromJSON(jsonValue));
  }

  /**
   * Annual mileage totals + IRS deduction. Each trip is priced at the IRS rate on its own date (2026 has two rates, listed in `rates`); `ratePerMile` is the January rate.
   */
  async getMileageSummary(requestParameters: GetMileageSummaryRequest = {}, initOverrides?: RequestInit): Promise<GetMileageSummaryResponse> {
    const response = await this.getMileageSummaryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Crossly marketplace sales Crossly did not collect sales tax on, by jurisdiction.
   */
  async getTaxSalesTaxRaw(requestParameters: GetTaxSalesTaxRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTaxSalesTaxResponse>> {
    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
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
      path: `/v1/tax/sales-tax`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTaxSalesTaxResponseFromJSON(jsonValue));
  }

  /**
   * Crossly marketplace sales Crossly did not collect sales tax on, by jurisdiction.
   */
  async getTaxSalesTax(requestParameters: GetTaxSalesTaxRequest = {}, initOverrides?: RequestInit): Promise<GetTaxSalesTaxResponse> {
    const response = await this.getTaxSalesTaxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Schedule C JSON for a tax year (default the current year), from the same P&L as GET /v1/books: line 1 gross receipts before refunds, line 2 refunds, COGS in Part III, completed sales only. GET /v1/books has the full P&L by period.
   */
  async getTaxScheduleCRaw(requestParameters: GetTaxScheduleCRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetTaxScheduleCResponse>> {
    const queryParameters: any = {};

    if (requestParameters.year !== undefined) {
      queryParameters['year'] = requestParameters.year;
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
      path: `/v1/tax/schedule-c`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetTaxScheduleCResponseFromJSON(jsonValue));
  }

  /**
   * Schedule C JSON for a tax year (default the current year), from the same P&L as GET /v1/books: line 1 gross receipts before refunds, line 2 refunds, COGS in Part III, completed sales only. GET /v1/books has the full P&L by period.
   */
  async getTaxScheduleC(requestParameters: GetTaxScheduleCRequest = {}, initOverrides?: RequestInit): Promise<GetTaxScheduleCResponse> {
    const response = await this.getTaxScheduleCRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List mileage entries, newest trip first, paged (limit up to 500). Narrow by year and/or an inclusive from/to date range.
   */
  async listMileageRaw(requestParameters: ListMileageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMileageResponse>> {
    const queryParameters: any = {};

    if (requestParameters.year !== undefined) {
      queryParameters['year'] = requestParameters.year;
    }

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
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
      path: `/v1/mileage`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMileageResponseFromJSON(jsonValue));
  }

  /**
   * List mileage entries, newest trip first, paged (limit up to 500). Narrow by year and/or an inclusive from/to date range.
   */
  async listMileage(requestParameters: ListMileageRequest = {}, initOverrides?: RequestInit): Promise<ListMileageResponse> {
    const response = await this.listMileageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List saved mileage places (home first).
   */
  async listMileagePlacesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMileagePlacesResponse>> {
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
      path: `/v1/mileage/places`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMileagePlacesResponseFromJSON(jsonValue));
  }

  /**
   * List saved mileage places (home first).
   */
  async listMileagePlaces(initOverrides?: RequestInit): Promise<ListMileagePlacesResponse> {
    const response = await this.listMileagePlacesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Where Crossly collects sales tax today (its active Stripe Tax registrations).
   */
  async listTaxCrosslyCollectsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTaxCrosslyCollectsResponse>> {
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
      path: `/v1/tax/crossly-collects`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTaxCrosslyCollectsResponseFromJSON(jsonValue));
  }

  /**
   * Where Crossly collects sales tax today (its active Stripe Tax registrations).
   */
  async listTaxCrosslyCollects(initOverrides?: RequestInit): Promise<ListTaxCrosslyCollectsResponse> {
    const response = await this.listTaxCrosslyCollectsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The individual Crossly sales Crossly did not collect sales tax on, newest first.
   */
  async listTaxSalesTaxNotCollectedRaw(requestParameters: ListTaxSalesTaxNotCollectedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListTaxSalesTaxNotCollectedResponse>> {
    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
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
      path: `/v1/tax/sales-tax/not-collected`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListTaxSalesTaxNotCollectedResponseFromJSON(jsonValue));
  }

  /**
   * The individual Crossly sales Crossly did not collect sales tax on, newest first.
   */
  async listTaxSalesTaxNotCollected(requestParameters: ListTaxSalesTaxNotCollectedRequest = {}, initOverrides?: RequestInit): Promise<ListTaxSalesTaxNotCollectedResponse> {
    const response = await this.listTaxSalesTaxNotCollectedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update a mileage entry. Toggling roundTrip without miles keeps the one-way leg and recomputes the total.
   */
  async updateMileageRaw(requestParameters: UpdateMileageOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateMileageResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateMileage.');
    }

    if (requestParameters.updateMileageRequest === null || requestParameters.updateMileageRequest === undefined) {
      throw new runtime.RequiredError('updateMileageRequest','Required parameter requestParameters.updateMileageRequest was null or undefined when calling updateMileage.');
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
      path: `/v1/mileage/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateMileageRequestToJSON(requestParameters.updateMileageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateMileageResponseFromJSON(jsonValue));
  }

  /**
   * Update a mileage entry. Toggling roundTrip without miles keeps the one-way leg and recomputes the total.
   */
  async updateMileage(requestParameters: UpdateMileageOperationRequest, initOverrides?: RequestInit): Promise<UpdateMileageResponse> {
    const response = await this.updateMileageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update a saved mileage place.
   */
  async updateMileagePlaceRaw(requestParameters: UpdateMileagePlaceOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMileagePlacesItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateMileagePlace.');
    }

    if (requestParameters.updateMileagePlaceRequest === null || requestParameters.updateMileagePlaceRequest === undefined) {
      throw new runtime.RequiredError('updateMileagePlaceRequest','Required parameter requestParameters.updateMileagePlaceRequest was null or undefined when calling updateMileagePlace.');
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
      path: `/v1/mileage/places/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateMileagePlaceRequestToJSON(requestParameters.updateMileagePlaceRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMileagePlacesItemFromJSON(jsonValue));
  }

  /**
   * Update a saved mileage place.
   */
  async updateMileagePlace(requestParameters: UpdateMileagePlaceOperationRequest, initOverrides?: RequestInit): Promise<ListMileagePlacesItem> {
    const response = await this.updateMileagePlaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
