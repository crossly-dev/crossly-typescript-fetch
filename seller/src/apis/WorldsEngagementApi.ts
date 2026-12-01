import * as runtime from '../runtime.ts';
import {
  CreateGroupBuyMessageRequest,
  CreateGroupBuyMessageRequestFromJSON,
  CreateGroupBuyMessageRequestToJSON,
  CreateWorldExperienceExperienceEventRequest,
  CreateWorldExperienceExperienceEventRequestFromJSON,
  CreateWorldExperienceExperienceEventRequestToJSON,
  CreateWorldExperienceExperienceEventRsvpRequest,
  CreateWorldExperienceExperienceEventRsvpRequestFromJSON,
  CreateWorldExperienceExperienceEventRsvpRequestToJSON,
  CreateWorldExperienceNotificationRequest,
  CreateWorldExperienceNotificationRequestFromJSON,
  CreateWorldExperienceNotificationRequestToJSON,
  CreateWorldExperienceNotificationResponse,
  CreateWorldExperienceNotificationResponseFromJSON,
  CreateWorldExperienceNotificationResponseToJSON,
  GetWorldExperienceNotificationOptInResponse,
  GetWorldExperienceNotificationOptInResponseFromJSON,
  GetWorldExperienceNotificationOptInResponseToJSON,
  GetWorldExperienceNotificationReportResponse,
  GetWorldExperienceNotificationReportResponseFromJSON,
  GetWorldExperienceNotificationReportResponseToJSON,
  ListWorldExperienceEventUpcomingResponse,
  ListWorldExperienceEventUpcomingResponseFromJSON,
  ListWorldExperienceEventUpcomingResponseToJSON,
  ListWorldExperienceExperienceEventsResponse,
  ListWorldExperienceExperienceEventsResponseFromJSON,
  ListWorldExperienceExperienceEventsResponseToJSON,
  ListWorldExperienceNotificationTemplatesResponse,
  ListWorldExperienceNotificationTemplatesResponseFromJSON,
  ListWorldExperienceNotificationTemplatesResponseToJSON,
  ListWorldMeExperienceEventsResponse,
  ListWorldMeExperienceEventsResponseFromJSON,
  ListWorldMeExperienceEventsResponseToJSON,
  ListWorldMeNotificationOptInsResponse,
  ListWorldMeNotificationOptInsResponseFromJSON,
  ListWorldMeNotificationOptInsResponseToJSON,
  UpdateWorldExperienceExperienceEventRequest,
  UpdateWorldExperienceExperienceEventRequestFromJSON,
  UpdateWorldExperienceExperienceEventRequestToJSON,
  UpdateWorldExperienceNotificationOptInRequest,
  UpdateWorldExperienceNotificationOptInRequestFromJSON,
  UpdateWorldExperienceNotificationOptInRequestToJSON,
  UpdateWorldExperienceNotificationTemplateResponse,
  UpdateWorldExperienceNotificationTemplateResponseFromJSON,
  UpdateWorldExperienceNotificationTemplateResponseToJSON,
  WorldExperienceExperienceEventResponse,
  WorldExperienceExperienceEventResponseFromJSON,
  WorldExperienceExperienceEventResponseToJSON,
} from '../models/index.ts';

export interface CreateWorldExperienceExperienceEventOperationRequest {
  experienceId: string;
  createWorldExperienceExperienceEventRequest?: CreateWorldExperienceExperienceEventRequest;
}

export interface CreateWorldExperienceExperienceEventCancelRequest {
  experienceId: string;
  eventId: string;
}

export interface CreateWorldExperienceExperienceEventRsvpOperationRequest {
  experienceId: string;
  eventId: string;
  createWorldExperienceExperienceEventRsvpRequest?: CreateWorldExperienceExperienceEventRsvpRequest;
}

export interface CreateWorldExperienceNotificationOperationRequest {
  experienceId: string;
  createWorldExperienceNotificationRequest?: CreateWorldExperienceNotificationRequest;
}

export interface CreateWorldExperienceNotificationTemplateRetireRequest {
  experienceId: string;
  key: string;
}

export interface GetWorldExperienceNotificationOptInRequest {
  experienceId: string;
}

export interface GetWorldExperienceNotificationReportRequest {
  experienceId: string;
  days?: number;
}

export interface ListWorldExperienceEventUpcomingRequest {
  limit?: number;
}

export interface ListWorldExperienceExperienceEventUpcomingRequest {
  experienceId: string;
}

export interface ListWorldExperienceExperienceEventsRequest {
  experienceId: string;
}

export interface ListWorldExperienceNotificationTemplatesRequest {
  experienceId: string;
}

export interface UpdateWorldExperienceExperienceEventOperationRequest {
  experienceId: string;
  eventId: string;
  updateWorldExperienceExperienceEventRequest?: UpdateWorldExperienceExperienceEventRequest;
}

export interface UpdateWorldExperienceNotificationOptInOperationRequest {
  experienceId: string;
  updateWorldExperienceNotificationOptInRequest?: UpdateWorldExperienceNotificationOptInRequest;
}

export interface UpdateWorldExperienceNotificationTemplateRequest {
  experienceId: string;
  key: string;
  createGroupBuyMessageRequest?: CreateGroupBuyMessageRequest;
}

export class WorldsEngagementApi extends runtime.BaseAPI {

  /**
   * Schedule an Experience Event shown on the game\'s card: title, description, start/end (5 min–14 days, ≤ 180 days ahead), thumbnail, place. With liveEventId it follows that live-ops event\'s schedule.
   */
  async createWorldExperienceExperienceEventRaw(requestParameters: CreateWorldExperienceExperienceEventOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceExperienceEventResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceExperienceEvent.');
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
      path: `/v1/worlds/experiences/{experienceId}/experience-events`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceExperienceEventRequestToJSON(requestParameters.createWorldExperienceExperienceEventRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceExperienceEventResponseFromJSON(jsonValue));
  }

  /**
   * Schedule an Experience Event shown on the game\'s card: title, description, start/end (5 min–14 days, ≤ 180 days ahead), thumbnail, place. With liveEventId it follows that live-ops event\'s schedule.
   */
  async createWorldExperienceExperienceEvent(requestParameters: CreateWorldExperienceExperienceEventOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceExperienceEventResponse> {
    const response = await this.createWorldExperienceExperienceEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cancel an event (it disappears from the game\'s card; no reminder goes out).
   */
  async createWorldExperienceExperienceEventCancelRaw(requestParameters: CreateWorldExperienceExperienceEventCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceExperienceEventResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceExperienceEventCancel.');
    }

    if (requestParameters.eventId === null || requestParameters.eventId === undefined) {
      throw new runtime.RequiredError('eventId','Required parameter requestParameters.eventId was null or undefined when calling createWorldExperienceExperienceEventCancel.');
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
      path: `/v1/worlds/experiences/{experienceId}/experience-events/{eventId}/cancel`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"eventId"}}`, encodeURIComponent(String(requestParameters.eventId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceExperienceEventResponseFromJSON(jsonValue));
  }

  /**
   * Cancel an event (it disappears from the game\'s card; no reminder goes out).
   */
  async createWorldExperienceExperienceEventCancel(requestParameters: CreateWorldExperienceExperienceEventCancelRequest, initOverrides?: RequestInit): Promise<WorldExperienceExperienceEventResponse> {
    const response = await this.createWorldExperienceExperienceEventCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * RSVP (going: true) or take it back. remind: true also turns the experience\'s notifications on, so the 15-minute reminder can reach you.
   */
  async createWorldExperienceExperienceEventRsvpRaw(requestParameters: CreateWorldExperienceExperienceEventRsvpOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceExperienceEventResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceExperienceEventRsvp.');
    }

    if (requestParameters.eventId === null || requestParameters.eventId === undefined) {
      throw new runtime.RequiredError('eventId','Required parameter requestParameters.eventId was null or undefined when calling createWorldExperienceExperienceEventRsvp.');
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
      path: `/v1/worlds/experiences/{experienceId}/experience-events/{eventId}/rsvp`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"eventId"}}`, encodeURIComponent(String(requestParameters.eventId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceExperienceEventRsvpRequestToJSON(requestParameters.createWorldExperienceExperienceEventRsvpRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceExperienceEventResponseFromJSON(jsonValue));
  }

  /**
   * RSVP (going: true) or take it back. remind: true also turns the experience\'s notifications on, so the 15-minute reminder can reach you.
   */
  async createWorldExperienceExperienceEventRsvp(requestParameters: CreateWorldExperienceExperienceEventRsvpOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceExperienceEventResponse> {
    const response = await this.createWorldExperienceExperienceEventRsvpRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send an approved template to one player (sub) or up to 100 (subs). Only players who turned notifications on, 13+, not banned, at most 2 a day per player and outside their quiet hours receive it; every other send is logged as suppressed with its reason.
   */
  async createWorldExperienceNotificationRaw(requestParameters: CreateWorldExperienceNotificationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceNotificationResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceNotification.');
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
      path: `/v1/worlds/experiences/{experienceId}/notifications`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWorldExperienceNotificationRequestToJSON(requestParameters.createWorldExperienceNotificationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceNotificationResponseFromJSON(jsonValue));
  }

  /**
   * Send an approved template to one player (sub) or up to 100 (subs). Only players who turned notifications on, 13+, not banned, at most 2 a day per player and outside their quiet hours receive it; every other send is logged as suppressed with its reason.
   */
  async createWorldExperienceNotification(requestParameters: CreateWorldExperienceNotificationOperationRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceNotificationResponse> {
    const response = await this.createWorldExperienceNotificationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Retire a template: sends by its key stop.
   */
  async createWorldExperienceNotificationTemplateRetireRaw(requestParameters: CreateWorldExperienceNotificationTemplateRetireRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceNotificationTemplateResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceNotificationTemplateRetire.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling createWorldExperienceNotificationTemplateRetire.');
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
      path: `/v1/worlds/experiences/{experienceId}/notification-templates/{key}/retire`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceNotificationTemplateResponseFromJSON(jsonValue));
  }

  /**
   * Retire a template: sends by its key stop.
   */
  async createWorldExperienceNotificationTemplateRetire(requestParameters: CreateWorldExperienceNotificationTemplateRetireRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceNotificationTemplateResponse> {
    const response = await this.createWorldExperienceNotificationTemplateRetireRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Whether you turned this experience\'s notifications on.
   */
  async getWorldExperienceNotificationOptInRaw(requestParameters: GetWorldExperienceNotificationOptInRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceNotificationOptInResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceNotificationOptIn.');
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
      path: `/v1/worlds/experiences/{experienceId}/notifications/opt-in`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceNotificationOptInResponseFromJSON(jsonValue));
  }

  /**
   * Whether you turned this experience\'s notifications on.
   */
  async getWorldExperienceNotificationOptIn(requestParameters: GetWorldExperienceNotificationOptInRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceNotificationOptInResponse> {
    const response = await this.getWorldExperienceNotificationOptInRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sends over the last N days (default 7, max 90): delivered, suppressed by reason, per template, and how many players turned notifications on.
   */
  async getWorldExperienceNotificationReportRaw(requestParameters: GetWorldExperienceNotificationReportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceNotificationReportResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceNotificationReport.');
    }

    const queryParameters: any = {};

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
      path: `/v1/worlds/experiences/{experienceId}/notifications/report`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceNotificationReportResponseFromJSON(jsonValue));
  }

  /**
   * Sends over the last N days (default 7, max 90): delivered, suppressed by reason, per template, and how many players turned notifications on.
   */
  async getWorldExperienceNotificationReport(requestParameters: GetWorldExperienceNotificationReportRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceNotificationReportResponse> {
    const response = await this.getWorldExperienceNotificationReportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Events across public experiences in the next 7 days (and live now), soonest first — the Carnival Plaza\'s \"Coming up\" board.
   */
  async listWorldExperienceEventUpcomingRaw(requestParameters: ListWorldExperienceEventUpcomingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceEventUpcomingResponse>> {
    const queryParameters: any = {};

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
      path: `/v1/worlds/experience-events/upcoming`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceEventUpcomingResponseFromJSON(jsonValue));
  }

  /**
   * Events across public experiences in the next 7 days (and live now), soonest first — the Carnival Plaza\'s \"Coming up\" board.
   */
  async listWorldExperienceEventUpcoming(requestParameters: ListWorldExperienceEventUpcomingRequest = {}, initOverrides?: RequestInit): Promise<ListWorldExperienceEventUpcomingResponse> {
    const response = await this.listWorldExperienceEventUpcomingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * An experience\'s upcoming and live events as players see them, with whether you are going.
   */
  async listWorldExperienceExperienceEventUpcomingRaw(requestParameters: ListWorldExperienceExperienceEventUpcomingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceExperienceEventsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceExperienceEventUpcoming.');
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
      path: `/v1/worlds/experiences/{experienceId}/experience-events/upcoming`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceExperienceEventsResponseFromJSON(jsonValue));
  }

  /**
   * An experience\'s upcoming and live events as players see them, with whether you are going.
   */
  async listWorldExperienceExperienceEventUpcoming(requestParameters: ListWorldExperienceExperienceEventUpcomingRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceExperienceEventsResponse> {
    const response = await this.listWorldExperienceExperienceEventUpcomingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your scheduled Experience Events (upcoming, live and the last 30 days) with RSVP counts.
   */
  async listWorldExperienceExperienceEventsRaw(requestParameters: ListWorldExperienceExperienceEventsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceExperienceEventsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceExperienceEvents.');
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
      path: `/v1/worlds/experiences/{experienceId}/experience-events`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceExperienceEventsResponseFromJSON(jsonValue));
  }

  /**
   * Your scheduled Experience Events (upcoming, live and the last 30 days) with RSVP counts.
   */
  async listWorldExperienceExperienceEvents(requestParameters: ListWorldExperienceExperienceEventsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceExperienceEventsResponse> {
    const response = await this.listWorldExperienceExperienceEventsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Notification templates: key, title and body with {placeholders}, review status (approved ones can be sent).
   */
  async listWorldExperienceNotificationTemplatesRaw(requestParameters: ListWorldExperienceNotificationTemplatesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceNotificationTemplatesResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceNotificationTemplates.');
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
      path: `/v1/worlds/experiences/{experienceId}/notification-templates`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceNotificationTemplatesResponseFromJSON(jsonValue));
  }

  /**
   * Notification templates: key, title and body with {placeholders}, review status (approved ones can be sent).
   */
  async listWorldExperienceNotificationTemplates(requestParameters: ListWorldExperienceNotificationTemplatesRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceNotificationTemplatesResponse> {
    const response = await this.listWorldExperienceNotificationTemplatesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Events you are going to that have not ended.
   */
  async listWorldMeExperienceEventsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldMeExperienceEventsResponse>> {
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
      path: `/v1/worlds/me/experience-events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldMeExperienceEventsResponseFromJSON(jsonValue));
  }

  /**
   * Events you are going to that have not ended.
   */
  async listWorldMeExperienceEvents(initOverrides?: RequestInit): Promise<ListWorldMeExperienceEventsResponse> {
    const response = await this.listWorldMeExperienceEventsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Every experience whose notifications you turned on.
   */
  async listWorldMeNotificationOptInsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldMeNotificationOptInsResponse>> {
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
      path: `/v1/worlds/me/notification-opt-ins`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldMeNotificationOptInsResponseFromJSON(jsonValue));
  }

  /**
   * Every experience whose notifications you turned on.
   */
  async listWorldMeNotificationOptIns(initOverrides?: RequestInit): Promise<ListWorldMeNotificationOptInsResponse> {
    const response = await this.listWorldMeNotificationOptInsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Change an event. A started event keeps its start; a new start time earns RSVPs a new reminder.
   */
  async updateWorldExperienceExperienceEventRaw(requestParameters: UpdateWorldExperienceExperienceEventOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceExperienceEventResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceExperienceEvent.');
    }

    if (requestParameters.eventId === null || requestParameters.eventId === undefined) {
      throw new runtime.RequiredError('eventId','Required parameter requestParameters.eventId was null or undefined when calling updateWorldExperienceExperienceEvent.');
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
      path: `/v1/worlds/experiences/{experienceId}/experience-events/{eventId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"eventId"}}`, encodeURIComponent(String(requestParameters.eventId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceExperienceEventRequestToJSON(requestParameters.updateWorldExperienceExperienceEventRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceExperienceEventResponseFromJSON(jsonValue));
  }

  /**
   * Change an event. A started event keeps its start; a new start time earns RSVPs a new reminder.
   */
  async updateWorldExperienceExperienceEvent(requestParameters: UpdateWorldExperienceExperienceEventOperationRequest, initOverrides?: RequestInit): Promise<WorldExperienceExperienceEventResponse> {
    const response = await this.updateWorldExperienceExperienceEventRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn this experience\'s notifications on or off for you. timeZone (IANA) keeps them out of your night.
   */
  async updateWorldExperienceNotificationOptInRaw(requestParameters: UpdateWorldExperienceNotificationOptInOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceNotificationOptInResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceNotificationOptIn.');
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
      path: `/v1/worlds/experiences/{experienceId}/notifications/opt-in`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWorldExperienceNotificationOptInRequestToJSON(requestParameters.updateWorldExperienceNotificationOptInRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceNotificationOptInResponseFromJSON(jsonValue));
  }

  /**
   * Turn this experience\'s notifications on or off for you. timeZone (IANA) keeps them out of your night.
   */
  async updateWorldExperienceNotificationOptIn(requestParameters: UpdateWorldExperienceNotificationOptInOperationRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceNotificationOptInResponse> {
    const response = await this.updateWorldExperienceNotificationOptInRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create or reword a template. Clean words with no link are approved at once; anything the text filter flags, or any link, waits for Crossly review (24 h). Rewording re-reviews.
   */
  async updateWorldExperienceNotificationTemplateRaw(requestParameters: UpdateWorldExperienceNotificationTemplateRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceNotificationTemplateResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceNotificationTemplate.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling updateWorldExperienceNotificationTemplate.');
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
      path: `/v1/worlds/experiences/{experienceId}/notification-templates/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: CreateGroupBuyMessageRequestToJSON(requestParameters.createGroupBuyMessageRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceNotificationTemplateResponseFromJSON(jsonValue));
  }

  /**
   * Create or reword a template. Clean words with no link are approved at once; anything the text filter flags, or any link, waits for Crossly review (24 h). Rewording re-reviews.
   */
  async updateWorldExperienceNotificationTemplate(requestParameters: UpdateWorldExperienceNotificationTemplateRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceNotificationTemplateResponse> {
    const response = await this.updateWorldExperienceNotificationTemplateRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
