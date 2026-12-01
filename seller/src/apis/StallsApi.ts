import * as runtime from '../runtime.ts';
import {
  CreateStallBookResponse,
  CreateStallBookResponseFromJSON,
  CreateStallBookResponseToJSON,
  CreateStallBookingCancelResponse,
  CreateStallBookingCancelResponseFromJSON,
  CreateStallBookingCancelResponseToJSON,
  GetStallBookingCounterResponse,
  GetStallBookingCounterResponseFromJSON,
  GetStallBookingCounterResponseToJSON,
  GetStallQuoteResponse,
  GetStallQuoteResponseFromJSON,
  GetStallQuoteResponseToJSON,
  GetStallStreetAerialResponse,
  GetStallStreetAerialResponseFromJSON,
  GetStallStreetAerialResponseToJSON,
  ListStallListingSearchResponse,
  ListStallListingSearchResponseFromJSON,
  ListStallListingSearchResponseToJSON,
  ListStallMineResponse,
  ListStallMineResponseFromJSON,
  ListStallMineResponseToJSON,
  ListStreetEventsResponse,
  ListStreetEventsResponseFromJSON,
  ListStreetEventsResponseToJSON,
  ListStreetStallsResponse,
  ListStreetStallsResponseFromJSON,
  ListStreetStallsResponseToJSON,
  UpdateStallBookingRequest,
  UpdateStallBookingRequestFromJSON,
  UpdateStallBookingRequestToJSON,
} from '../models/index.ts';

export interface CreateStallBookingCancelRequest {
  id: string;
}

export interface GetStallBookingCounterRequest {
  id: string;
}

export interface GetStallQuoteRequest {
  street: string;
  spot: number;
  unit?: GetStallQuoteUnitEnum;
  start?: string;
  days?: number;
  events?: string;
}

export interface GetStallStreetAerialRequest {
  slug: string;
  from?: string;
  days?: number;
}

export interface ListStreetEventsRequest {
  slug: string;
}

export interface ListStreetStallsRequest {
  slug: string;
}

export interface UpdateStallBookingOperationRequest {
  id: string;
  updateStallBookingRequest?: UpdateStallBookingRequest;
}

export class StallsApi extends runtime.BaseAPI {

  /**
   * Book and pay for a pop-up stall: { street, spotIndex, rail, unit: \"day\", startDate, days } or { ..., unit: \"event\", eventIds }, optional booth { canopy, pattern, lights, counter, piece } (premium values need holding; checked before paying). Paid up front; full-access token and Idempotency-Key required.
   */
  async createStallBookRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStallBookResponse>> {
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
      path: `/v1/stalls/book`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStallBookResponseFromJSON(jsonValue));
  }

  /**
   * Book and pay for a pop-up stall: { street, spotIndex, rail, unit: \"day\", startDate, days } or { ..., unit: \"event\", eventIds }, optional booth { canopy, pattern, lights, counter, piece } (premium values need holding; checked before paying). Paid up front; full-access token and Idempotency-Key required.
   */
  async createStallBook(initOverrides?: RequestInit): Promise<CreateStallBookResponse> {
    const response = await this.createStallBookRaw(initOverrides);
    return await response.value();
  }

  /**
   * Cancel a stall before it opens: a full refund on the rail it was paid on. Final once it has opened.
   */
  async createStallBookingCancelRaw(requestParameters: CreateStallBookingCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStallBookingCancelResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createStallBookingCancel.');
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
      path: `/v1/stalls/bookings/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStallBookingCancelResponseFromJSON(jsonValue));
  }

  /**
   * Cancel a stall before it opens: a full refund on the rail it was paid on. Final once it has opened.
   */
  async createStallBookingCancel(requestParameters: CreateStallBookingCancelRequest, initOverrides?: RequestInit): Promise<CreateStallBookingCancelResponse> {
    const response = await this.createStallBookingCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A stall counter: the listings you picked (in order), its booth kind and capacity.
   */
  async getStallBookingCounterRaw(requestParameters: GetStallBookingCounterRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStallBookingCounterResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getStallBookingCounter.');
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
      path: `/v1/stalls/bookings/{id}/counter`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStallBookingCounterResponseFromJSON(jsonValue));
  }

  /**
   * A stall counter: the listings you picked (in order), its booth kind and capacity.
   */
  async getStallBookingCounter(requestParameters: GetStallBookingCounterRequest, initOverrides?: RequestInit): Promise<GetStallBookingCounterResponse> {
    const response = await this.getStallBookingCounterRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Quote a stall: street, spot, and either unit=day with start (YYYY-MM-DD) and days, or unit=event with events (comma-separated event ids). Returns the line items in cents, the rails the spot accepts and whether it is bookable.
   */
  async getStallQuoteRaw(requestParameters: GetStallQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStallQuoteResponse>> {
    if (requestParameters.street === null || requestParameters.street === undefined) {
      throw new runtime.RequiredError('street','Required parameter requestParameters.street was null or undefined when calling getStallQuote.');
    }

    if (requestParameters.spot === null || requestParameters.spot === undefined) {
      throw new runtime.RequiredError('spot','Required parameter requestParameters.spot was null or undefined when calling getStallQuote.');
    }

    const queryParameters: any = {};

    if (requestParameters.street !== undefined) {
      queryParameters['street'] = requestParameters.street;
    }

    if (requestParameters.spot !== undefined) {
      queryParameters['spot'] = requestParameters.spot;
    }

    if (requestParameters.unit !== undefined) {
      queryParameters['unit'] = requestParameters.unit;
    }

    if (requestParameters.start !== undefined) {
      queryParameters['start'] = requestParameters.start;
    }

    if (requestParameters.days !== undefined) {
      queryParameters['days'] = requestParameters.days;
    }

    if (requestParameters.events !== undefined) {
      queryParameters['events'] = requestParameters.events;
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
      path: `/v1/stalls/quote`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStallQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Quote a stall: street, spot, and either unit=day with start (YYYY-MM-DD) and days, or unit=event with events (comma-separated event ids). Returns the line items in cents, the rails the spot accepts and whether it is bookable.
   */
  async getStallQuote(requestParameters: GetStallQuoteRequest, initOverrides?: RequestInit): Promise<GetStallQuoteResponse> {
    const response = await this.getStallQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A street from above for booking: every spot with its owner, booth size, counter capacity and price, the street events, and who is booked on each date.
   */
  async getStallStreetAerialRaw(requestParameters: GetStallStreetAerialRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetStallStreetAerialResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getStallStreetAerial.');
    }

    const queryParameters: any = {};

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.days !== undefined) {
      queryParameters['days'] = requestParameters.days;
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
      path: `/v1/stalls/streets/{slug}/aerial`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetStallStreetAerialResponseFromJSON(jsonValue));
  }

  /**
   * A street from above for booking: every spot with its owner, booth size, counter capacity and price, the street events, and who is booked on each date.
   */
  async getStallStreetAerial(requestParameters: GetStallStreetAerialRequest, initOverrides?: RequestInit): Promise<GetStallStreetAerialResponse> {
    const response = await this.getStallStreetAerialRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Search ANY of your live Crossly listings for a stall counter or convention booth: q, category, min, max (cents), street (marks what its terms allow), limit, offset.
   */
  async listStallListingSearchRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStallListingSearchResponse>> {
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
      path: `/v1/stalls/listing-search`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStallListingSearchResponseFromJSON(jsonValue));
  }

  /**
   * Search ANY of your live Crossly listings for a stall counter or convention booth: q, category, min, max (cents), street (marks what its terms allow), limit, offset.
   */
  async listStallListingSearch(initOverrides?: RequestInit): Promise<ListStallListingSearchResponse> {
    const response = await this.listStallListingSearchRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your stall bookings, newest first, with visits, offers and sales while the stall was up.
   */
  async listStallMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStallMineResponse>> {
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
      path: `/v1/stalls/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStallMineResponseFromJSON(jsonValue));
  }

  /**
   * Your stall bookings, newest first, with visits, offers and sales while the stall was up.
   */
  async listStallMine(initOverrides?: RequestInit): Promise<ListStallMineResponse> {
    const response = await this.listStallMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Current and upcoming street events (Night Market, Swap Meet) on a street, soonest first.
   */
  async listStreetEventsRaw(requestParameters: ListStreetEventsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStreetEventsResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listStreetEvents.');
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
      path: `/v1/streets/{slug}/events`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStreetEventsResponseFromJSON(jsonValue));
  }

  /**
   * Current and upcoming street events (Night Market, Swap Meet) on a street, soonest first.
   */
  async listStreetEvents(requestParameters: ListStreetEventsRequest, initOverrides?: RequestInit): Promise<ListStreetEventsResponse> {
    const response = await this.listStreetEventsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Today\'s pop-up stalls on a street (each with its live listings, awning, sign and seller), plus the spots still free today. meta carries the street, the phase (day / night_market / swap_meet) and the free spots.
   */
  async listStreetStallsRaw(requestParameters: ListStreetStallsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListStreetStallsResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listStreetStalls.');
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
      path: `/v1/streets/{slug}/stalls`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListStreetStallsResponseFromJSON(jsonValue));
  }

  /**
   * Today\'s pop-up stalls on a street (each with its live listings, awning, sign and seller), plus the spots still free today. meta carries the street, the phase (day / night_market / swap_meet) and the free spots.
   */
  async listStreetStalls(requestParameters: ListStreetStallsRequest, initOverrides?: RequestInit): Promise<ListStreetStallsResponse> {
    const response = await this.listStreetStallsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a booked stall before or while it is up: listingIds (up to 6 of your live listings), awning { colour, pattern }, booth { canopy, pattern, lights, counter, piece } (premium values need holding), sign, attendant.
   */
  async updateStallBookingRaw(requestParameters: UpdateStallBookingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateStallBookResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateStallBooking.');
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
      path: `/v1/stalls/bookings/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateStallBookingRequestToJSON(requestParameters.updateStallBookingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateStallBookResponseFromJSON(jsonValue));
  }

  /**
   * Change a booked stall before or while it is up: listingIds (up to 6 of your live listings), awning { colour, pattern }, booth { canopy, pattern, lights, counter, piece } (premium values need holding), sign, attendant.
   */
  async updateStallBooking(requestParameters: UpdateStallBookingOperationRequest, initOverrides?: RequestInit): Promise<CreateStallBookResponse> {
    const response = await this.updateStallBookingRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum GetStallQuoteUnitEnum {
  Day = 'day',
  Event = 'event'
}
