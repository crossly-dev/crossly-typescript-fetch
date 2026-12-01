import * as runtime from '../runtime.ts';
import {
  CreateWorldExperienceDatastoreEntryIncrementResponse,
  CreateWorldExperienceDatastoreEntryIncrementResponseFromJSON,
  CreateWorldExperienceDatastoreEntryIncrementResponseToJSON,
  CreateWorldExperienceMemoryQueueReadResponse,
  CreateWorldExperienceMemoryQueueReadResponseFromJSON,
  CreateWorldExperienceMemoryQueueReadResponseToJSON,
  CreateWorldExperienceMessagingResponse,
  CreateWorldExperienceMessagingResponseFromJSON,
  CreateWorldExperienceMessagingResponseToJSON,
  CreateWorldPartyInviteResponse,
  CreateWorldPartyInviteResponseFromJSON,
  CreateWorldPartyInviteResponseToJSON,
  DeleteSpatialSceneGrantResponse,
  DeleteSpatialSceneGrantResponseFromJSON,
  DeleteSpatialSceneGrantResponseToJSON,
  DeleteSpatialSceneNodeResponse,
  DeleteSpatialSceneNodeResponseFromJSON,
  DeleteSpatialSceneNodeResponseToJSON,
  DeleteWorldExperienceDatastoreEntryResponse,
  DeleteWorldExperienceDatastoreEntryResponseFromJSON,
  DeleteWorldExperienceDatastoreEntryResponseToJSON,
  DeleteWorldExperienceOrderedEntryResponse,
  DeleteWorldExperienceOrderedEntryResponseFromJSON,
  DeleteWorldExperienceOrderedEntryResponseToJSON,
  GetWorldExperienceDataUsageResponse,
  GetWorldExperienceDataUsageResponseFromJSON,
  GetWorldExperienceDataUsageResponseToJSON,
  GetWorldExperienceDatastoreEntryResponse,
  GetWorldExperienceDatastoreEntryResponseFromJSON,
  GetWorldExperienceDatastoreEntryResponseToJSON,
  GetWorldExperienceMemoryMapByKeyResponse,
  GetWorldExperienceMemoryMapByKeyResponseFromJSON,
  GetWorldExperienceMemoryMapByKeyResponseToJSON,
  GetWorldExperienceMemoryMapResponse,
  GetWorldExperienceMemoryMapResponseFromJSON,
  GetWorldExperienceMemoryMapResponseToJSON,
  GetWorldExperienceMemoryQueueResponse,
  GetWorldExperienceMemoryQueueResponseFromJSON,
  GetWorldExperienceMemoryQueueResponseToJSON,
  GetWorldExperienceOrderedResponse,
  GetWorldExperienceOrderedResponseFromJSON,
  GetWorldExperienceOrderedResponseToJSON,
  ListWorldExperienceDatastoreEntriesResponse,
  ListWorldExperienceDatastoreEntriesResponseFromJSON,
  ListWorldExperienceDatastoreEntriesResponseToJSON,
  ListWorldExperienceDatastoreEntryVersionsResponse,
  ListWorldExperienceDatastoreEntryVersionsResponseFromJSON,
  ListWorldExperienceDatastoreEntryVersionsResponseToJSON,
  ListWorldExperienceDatastoresResponse,
  ListWorldExperienceDatastoresResponseFromJSON,
  ListWorldExperienceDatastoresResponseToJSON,
  UpdateWorldExperienceDatastoreEntryResponse,
  UpdateWorldExperienceDatastoreEntryResponseFromJSON,
  UpdateWorldExperienceDatastoreEntryResponseToJSON,
  UpdateWorldExperienceMemoryMapResponse,
  UpdateWorldExperienceMemoryMapResponseFromJSON,
  UpdateWorldExperienceMemoryMapResponseToJSON,
  WorldExperienceOrderedEntryResponse,
  WorldExperienceOrderedEntryResponseFromJSON,
  WorldExperienceOrderedEntryResponseToJSON,
} from '../models/index.ts';

export interface CreateWorldExperienceDatastoreEntryIncrementRequest {
  experienceId: string;
  store: string;
  key: string;
}

export interface CreateWorldExperienceMemoryQueueItemRequest {
  experienceId: string;
  queue: string;
}

export interface CreateWorldExperienceMemoryQueueReadRequest {
  experienceId: string;
  queue: string;
}

export interface CreateWorldExperienceMessagingRequest {
  experienceId: string;
  topic: string;
}

export interface CreateWorldExperienceOrderedEntryIncrementRequest {
  experienceId: string;
  store: string;
  key: string;
}

export interface DeleteWorldExperienceDatastoreEntryRequest {
  experienceId: string;
  store: string;
  key: string;
}

export interface DeleteWorldExperienceMemoryMapRequest {
  experienceId: string;
  map: string;
  key: string;
}

export interface DeleteWorldExperienceMemoryQueueReadRequest {
  experienceId: string;
  queue: string;
  readId: string;
}

export interface DeleteWorldExperienceMemorySortedRequest {
  experienceId: string;
  map: string;
  key: string;
}

export interface DeleteWorldExperienceOrderedEntryRequest {
  experienceId: string;
  store: string;
  key: string;
}

export interface GetWorldExperienceDataUsageRequest {
  experienceId: string;
}

export interface GetWorldExperienceDatastoreEntryRequest {
  experienceId: string;
  store: string;
  key: string;
}

export interface GetWorldExperienceDatastoreEntryVersionRequest {
  experienceId: string;
  store: string;
  key: string;
  version: string;
}

export interface GetWorldExperienceMemoryMapRequest {
  experienceId: string;
  map: string;
}

export interface GetWorldExperienceMemoryMapByKeyRequest {
  experienceId: string;
  map: string;
  key: string;
}

export interface GetWorldExperienceMemoryQueueRequest {
  experienceId: string;
  queue: string;
}

export interface GetWorldExperienceMemorySortedRequest {
  experienceId: string;
  map: string;
}

export interface GetWorldExperienceMemorySortedByKeyRequest {
  experienceId: string;
  map: string;
  key: string;
}

export interface GetWorldExperienceOrderedRequest {
  experienceId: string;
  store: string;
}

export interface GetWorldExperienceOrderedEntryRequest {
  experienceId: string;
  store: string;
  key: string;
}

export interface ListWorldExperienceDatastoreEntriesRequest {
  experienceId: string;
  store: string;
}

export interface ListWorldExperienceDatastoreEntryVersionsRequest {
  experienceId: string;
  store: string;
  key: string;
}

export interface ListWorldExperienceDatastoresRequest {
  experienceId: string;
}

export interface UpdateWorldExperienceDatastoreEntryRequest {
  experienceId: string;
  store: string;
  key: string;
}

export interface UpdateWorldExperienceMemoryMapRequest {
  experienceId: string;
  map: string;
  key: string;
}

export interface UpdateWorldExperienceMemorySortedRequest {
  experienceId: string;
  map: string;
  key: string;
}

export interface UpdateWorldExperienceOrderedEntryRequest {
  experienceId: string;
  store: string;
  key: string;
}

export class WorldsDataApi extends runtime.BaseAPI {

  /**
   * Atomically add `by` to a numeric key (absent counts as 0).
   */
  async createWorldExperienceDatastoreEntryIncrementRaw(requestParameters: CreateWorldExperienceDatastoreEntryIncrementRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceDatastoreEntryIncrementResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceDatastoreEntryIncrement.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling createWorldExperienceDatastoreEntryIncrement.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling createWorldExperienceDatastoreEntryIncrement.');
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
      path: `/v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}/increment`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceDatastoreEntryIncrementResponseFromJSON(jsonValue));
  }

  /**
   * Atomically add `by` to a numeric key (absent counts as 0).
   */
  async createWorldExperienceDatastoreEntryIncrement(requestParameters: CreateWorldExperienceDatastoreEntryIncrementRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceDatastoreEntryIncrementResponse> {
    const response = await this.createWorldExperienceDatastoreEntryIncrementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add an item to a MemoryStore queue (ttlSeconds ≤ 45 days, priority 0-1000).
   */
  async createWorldExperienceMemoryQueueItemRaw(requestParameters: CreateWorldExperienceMemoryQueueItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyInviteResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceMemoryQueueItem.');
    }

    if (requestParameters.queue === null || requestParameters.queue === undefined) {
      throw new runtime.RequiredError('queue','Required parameter requestParameters.queue was null or undefined when calling createWorldExperienceMemoryQueueItem.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/queues/{queue}/items`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"queue"}}`, encodeURIComponent(String(requestParameters.queue))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyInviteResponseFromJSON(jsonValue));
  }

  /**
   * Add an item to a MemoryStore queue (ttlSeconds ≤ 45 days, priority 0-1000).
   */
  async createWorldExperienceMemoryQueueItem(requestParameters: CreateWorldExperienceMemoryQueueItemRequest, initOverrides?: RequestInit): Promise<CreateWorldPartyInviteResponse> {
    const response = await this.createWorldExperienceMemoryQueueItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Read and hide up to `count` queue items for invisibilitySeconds; remove them with the readId.
   */
  async createWorldExperienceMemoryQueueReadRaw(requestParameters: CreateWorldExperienceMemoryQueueReadRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceMemoryQueueReadResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceMemoryQueueRead.');
    }

    if (requestParameters.queue === null || requestParameters.queue === undefined) {
      throw new runtime.RequiredError('queue','Required parameter requestParameters.queue was null or undefined when calling createWorldExperienceMemoryQueueRead.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/queues/{queue}/read`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"queue"}}`, encodeURIComponent(String(requestParameters.queue))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceMemoryQueueReadResponseFromJSON(jsonValue));
  }

  /**
   * Read and hide up to `count` queue items for invisibilitySeconds; remove them with the readId.
   */
  async createWorldExperienceMemoryQueueRead(requestParameters: CreateWorldExperienceMemoryQueueReadRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceMemoryQueueReadResponse> {
    const response = await this.createWorldExperienceMemoryQueueReadRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Publish a message (≤ 1 KB) to every live server of the experience subscribed to the topic.
   */
  async createWorldExperienceMessagingRaw(requestParameters: CreateWorldExperienceMessagingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldExperienceMessagingResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceMessaging.');
    }

    if (requestParameters.topic === null || requestParameters.topic === undefined) {
      throw new runtime.RequiredError('topic','Required parameter requestParameters.topic was null or undefined when calling createWorldExperienceMessaging.');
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
      path: `/v1/worlds/experiences/{experienceId}/messaging/{topic}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"topic"}}`, encodeURIComponent(String(requestParameters.topic))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldExperienceMessagingResponseFromJSON(jsonValue));
  }

  /**
   * Publish a message (≤ 1 KB) to every live server of the experience subscribed to the topic.
   */
  async createWorldExperienceMessaging(requestParameters: CreateWorldExperienceMessagingRequest, initOverrides?: RequestInit): Promise<CreateWorldExperienceMessagingResponse> {
    const response = await this.createWorldExperienceMessagingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Atomically add `by` to an OrderedStore entry.
   */
  async createWorldExperienceOrderedEntryIncrementRaw(requestParameters: CreateWorldExperienceOrderedEntryIncrementRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceOrderedEntryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling createWorldExperienceOrderedEntryIncrement.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling createWorldExperienceOrderedEntryIncrement.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling createWorldExperienceOrderedEntryIncrement.');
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
      path: `/v1/worlds/experiences/{experienceId}/ordered/{store}/entries/{key}/increment`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceOrderedEntryResponseFromJSON(jsonValue));
  }

  /**
   * Atomically add `by` to an OrderedStore entry.
   */
  async createWorldExperienceOrderedEntryIncrement(requestParameters: CreateWorldExperienceOrderedEntryIncrementRequest, initOverrides?: RequestInit): Promise<WorldExperienceOrderedEntryResponse> {
    const response = await this.createWorldExperienceOrderedEntryIncrementRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a key (a tombstone version; history stays readable for 30 days). Honours If-Match.
   */
  async deleteWorldExperienceDatastoreEntryRaw(requestParameters: DeleteWorldExperienceDatastoreEntryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldExperienceDatastoreEntryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceDatastoreEntry.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling deleteWorldExperienceDatastoreEntry.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling deleteWorldExperienceDatastoreEntry.');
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
      path: `/v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldExperienceDatastoreEntryResponseFromJSON(jsonValue));
  }

  /**
   * Remove a key (a tombstone version; history stays readable for 30 days). Honours If-Match.
   */
  async deleteWorldExperienceDatastoreEntry(requestParameters: DeleteWorldExperienceDatastoreEntryRequest, initOverrides?: RequestInit): Promise<DeleteWorldExperienceDatastoreEntryResponse> {
    const response = await this.deleteWorldExperienceDatastoreEntryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a hash map item.
   */
  async deleteWorldExperienceMemoryMapRaw(requestParameters: DeleteWorldExperienceMemoryMapRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceMemoryMap.');
    }

    if (requestParameters.map === null || requestParameters.map === undefined) {
      throw new runtime.RequiredError('map','Required parameter requestParameters.map was null or undefined when calling deleteWorldExperienceMemoryMap.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling deleteWorldExperienceMemoryMap.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/maps/{map}/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"map"}}`, encodeURIComponent(String(requestParameters.map))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Remove a hash map item.
   */
  async deleteWorldExperienceMemoryMap(requestParameters: DeleteWorldExperienceMemoryMapRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteWorldExperienceMemoryMapRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove the items of one read (409 if the read lapsed).
   */
  async deleteWorldExperienceMemoryQueueReadRaw(requestParameters: DeleteWorldExperienceMemoryQueueReadRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneNodeResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceMemoryQueueRead.');
    }

    if (requestParameters.queue === null || requestParameters.queue === undefined) {
      throw new runtime.RequiredError('queue','Required parameter requestParameters.queue was null or undefined when calling deleteWorldExperienceMemoryQueueRead.');
    }

    if (requestParameters.readId === null || requestParameters.readId === undefined) {
      throw new runtime.RequiredError('readId','Required parameter requestParameters.readId was null or undefined when calling deleteWorldExperienceMemoryQueueRead.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/queues/{queue}/reads/{readId}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"queue"}}`, encodeURIComponent(String(requestParameters.queue))).replace(`{${"readId"}}`, encodeURIComponent(String(requestParameters.readId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneNodeResponseFromJSON(jsonValue));
  }

  /**
   * Remove the items of one read (409 if the read lapsed).
   */
  async deleteWorldExperienceMemoryQueueRead(requestParameters: DeleteWorldExperienceMemoryQueueReadRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneNodeResponse> {
    const response = await this.deleteWorldExperienceMemoryQueueReadRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove a sorted map item.
   */
  async deleteWorldExperienceMemorySortedRaw(requestParameters: DeleteWorldExperienceMemorySortedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteSpatialSceneGrantResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceMemorySorted.');
    }

    if (requestParameters.map === null || requestParameters.map === undefined) {
      throw new runtime.RequiredError('map','Required parameter requestParameters.map was null or undefined when calling deleteWorldExperienceMemorySorted.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling deleteWorldExperienceMemorySorted.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/sorted/{map}/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"map"}}`, encodeURIComponent(String(requestParameters.map))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteSpatialSceneGrantResponseFromJSON(jsonValue));
  }

  /**
   * Remove a sorted map item.
   */
  async deleteWorldExperienceMemorySorted(requestParameters: DeleteWorldExperienceMemorySortedRequest, initOverrides?: RequestInit): Promise<DeleteSpatialSceneGrantResponse> {
    const response = await this.deleteWorldExperienceMemorySortedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove an OrderedStore entry.
   */
  async deleteWorldExperienceOrderedEntryRaw(requestParameters: DeleteWorldExperienceOrderedEntryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldExperienceOrderedEntryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling deleteWorldExperienceOrderedEntry.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling deleteWorldExperienceOrderedEntry.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling deleteWorldExperienceOrderedEntry.');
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
      path: `/v1/worlds/experiences/{experienceId}/ordered/{store}/entries/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldExperienceOrderedEntryResponseFromJSON(jsonValue));
  }

  /**
   * Remove an OrderedStore entry.
   */
  async deleteWorldExperienceOrderedEntry(requestParameters: DeleteWorldExperienceOrderedEntryRequest, initOverrides?: RequestInit): Promise<DeleteWorldExperienceOrderedEntryResponse> {
    const response = await this.deleteWorldExperienceOrderedEntryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Live quotas and usage: CCU, request budgets per minute, DataStore storage, MemoryStore memory.
   */
  async getWorldExperienceDataUsageRaw(requestParameters: GetWorldExperienceDataUsageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceDataUsageResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceDataUsage.');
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
      path: `/v1/worlds/experiences/{experienceId}/data/usage`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceDataUsageResponseFromJSON(jsonValue));
  }

  /**
   * Live quotas and usage: CCU, request budgets per minute, DataStore storage, MemoryStore memory.
   */
  async getWorldExperienceDataUsage(requestParameters: GetWorldExperienceDataUsageRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceDataUsageResponse> {
    const response = await this.getWorldExperienceDataUsageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The current value of a key: version (ETag \"v<n>\"), userIds and attributes.
   */
  async getWorldExperienceDatastoreEntryRaw(requestParameters: GetWorldExperienceDatastoreEntryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceDatastoreEntryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceDatastoreEntry.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling getWorldExperienceDatastoreEntry.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling getWorldExperienceDatastoreEntry.');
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
      path: `/v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceDatastoreEntryResponseFromJSON(jsonValue));
  }

  /**
   * The current value of a key: version (ETag \"v<n>\"), userIds and attributes.
   */
  async getWorldExperienceDatastoreEntry(requestParameters: GetWorldExperienceDatastoreEntryRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceDatastoreEntryResponse> {
    const response = await this.getWorldExperienceDatastoreEntryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One version of a key, including a removed one.
   */
  async getWorldExperienceDatastoreEntryVersionRaw(requestParameters: GetWorldExperienceDatastoreEntryVersionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceDatastoreEntryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceDatastoreEntryVersion.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling getWorldExperienceDatastoreEntryVersion.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling getWorldExperienceDatastoreEntryVersion.');
    }

    if (requestParameters.version === null || requestParameters.version === undefined) {
      throw new runtime.RequiredError('version','Required parameter requestParameters.version was null or undefined when calling getWorldExperienceDatastoreEntryVersion.');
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
      path: `/v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}/versions/{version}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))).replace(`{${"version"}}`, encodeURIComponent(String(requestParameters.version))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceDatastoreEntryResponseFromJSON(jsonValue));
  }

  /**
   * One version of a key, including a removed one.
   */
  async getWorldExperienceDatastoreEntryVersion(requestParameters: GetWorldExperienceDatastoreEntryVersionRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceDatastoreEntryResponse> {
    const response = await this.getWorldExperienceDatastoreEntryVersionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Items of a MemoryStore hash map (cursor-paged, unordered).
   */
  async getWorldExperienceMemoryMapRaw(requestParameters: GetWorldExperienceMemoryMapRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceMemoryMapResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceMemoryMap.');
    }

    if (requestParameters.map === null || requestParameters.map === undefined) {
      throw new runtime.RequiredError('map','Required parameter requestParameters.map was null or undefined when calling getWorldExperienceMemoryMap.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/maps/{map}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"map"}}`, encodeURIComponent(String(requestParameters.map))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceMemoryMapResponseFromJSON(jsonValue));
  }

  /**
   * Items of a MemoryStore hash map (cursor-paged, unordered).
   */
  async getWorldExperienceMemoryMap(requestParameters: GetWorldExperienceMemoryMapRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceMemoryMapResponse> {
    const response = await this.getWorldExperienceMemoryMapRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One MemoryStore hash map item with its version and expiry.
   */
  async getWorldExperienceMemoryMapByKeyRaw(requestParameters: GetWorldExperienceMemoryMapByKeyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceMemoryMapByKeyResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceMemoryMapByKey.');
    }

    if (requestParameters.map === null || requestParameters.map === undefined) {
      throw new runtime.RequiredError('map','Required parameter requestParameters.map was null or undefined when calling getWorldExperienceMemoryMapByKey.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling getWorldExperienceMemoryMapByKey.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/maps/{map}/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"map"}}`, encodeURIComponent(String(requestParameters.map))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceMemoryMapByKeyResponseFromJSON(jsonValue));
  }

  /**
   * One MemoryStore hash map item with its version and expiry.
   */
  async getWorldExperienceMemoryMapByKey(requestParameters: GetWorldExperienceMemoryMapByKeyRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceMemoryMapByKeyResponse> {
    const response = await this.getWorldExperienceMemoryMapByKeyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Queue length (visible, in flight) and the head, without hiding anything.
   */
  async getWorldExperienceMemoryQueueRaw(requestParameters: GetWorldExperienceMemoryQueueRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceMemoryQueueResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceMemoryQueue.');
    }

    if (requestParameters.queue === null || requestParameters.queue === undefined) {
      throw new runtime.RequiredError('queue','Required parameter requestParameters.queue was null or undefined when calling getWorldExperienceMemoryQueue.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/queues/{queue}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"queue"}}`, encodeURIComponent(String(requestParameters.queue))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceMemoryQueueResponseFromJSON(jsonValue));
  }

  /**
   * Queue length (visible, in flight) and the head, without hiding anything.
   */
  async getWorldExperienceMemoryQueue(requestParameters: GetWorldExperienceMemoryQueueRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceMemoryQueueResponse> {
    const response = await this.getWorldExperienceMemoryQueueRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A MemoryStore sorted map in order (sortKey, then key); ?order=&cursor=&limit=.
   */
  async getWorldExperienceMemorySortedRaw(requestParameters: GetWorldExperienceMemorySortedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceMemoryMapResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceMemorySorted.');
    }

    if (requestParameters.map === null || requestParameters.map === undefined) {
      throw new runtime.RequiredError('map','Required parameter requestParameters.map was null or undefined when calling getWorldExperienceMemorySorted.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/sorted/{map}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"map"}}`, encodeURIComponent(String(requestParameters.map))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceMemoryMapResponseFromJSON(jsonValue));
  }

  /**
   * A MemoryStore sorted map in order (sortKey, then key); ?order=&cursor=&limit=.
   */
  async getWorldExperienceMemorySorted(requestParameters: GetWorldExperienceMemorySortedRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceMemoryMapResponse> {
    const response = await this.getWorldExperienceMemorySortedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One sorted map item.
   */
  async getWorldExperienceMemorySortedByKeyRaw(requestParameters: GetWorldExperienceMemorySortedByKeyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceMemoryMapByKeyResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceMemorySortedByKey.');
    }

    if (requestParameters.map === null || requestParameters.map === undefined) {
      throw new runtime.RequiredError('map','Required parameter requestParameters.map was null or undefined when calling getWorldExperienceMemorySortedByKey.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling getWorldExperienceMemorySortedByKey.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/sorted/{map}/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"map"}}`, encodeURIComponent(String(requestParameters.map))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceMemoryMapByKeyResponseFromJSON(jsonValue));
  }

  /**
   * One sorted map item.
   */
  async getWorldExperienceMemorySortedByKey(requestParameters: GetWorldExperienceMemorySortedByKeyRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceMemoryMapByKeyResponse> {
    const response = await this.getWorldExperienceMemorySortedByKeyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * An OrderedStore page ranked by value; ?order=desc|asc&min=&max=&cursor=&limit=.
   */
  async getWorldExperienceOrderedRaw(requestParameters: GetWorldExperienceOrderedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldExperienceOrderedResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceOrdered.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling getWorldExperienceOrdered.');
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
      path: `/v1/worlds/experiences/{experienceId}/ordered/{store}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldExperienceOrderedResponseFromJSON(jsonValue));
  }

  /**
   * An OrderedStore page ranked by value; ?order=desc|asc&min=&max=&cursor=&limit=.
   */
  async getWorldExperienceOrdered(requestParameters: GetWorldExperienceOrderedRequest, initOverrides?: RequestInit): Promise<GetWorldExperienceOrderedResponse> {
    const response = await this.getWorldExperienceOrderedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One OrderedStore entry.
   */
  async getWorldExperienceOrderedEntryRaw(requestParameters: GetWorldExperienceOrderedEntryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceOrderedEntryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling getWorldExperienceOrderedEntry.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling getWorldExperienceOrderedEntry.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling getWorldExperienceOrderedEntry.');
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
      path: `/v1/worlds/experiences/{experienceId}/ordered/{store}/entries/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceOrderedEntryResponseFromJSON(jsonValue));
  }

  /**
   * One OrderedStore entry.
   */
  async getWorldExperienceOrderedEntry(requestParameters: GetWorldExperienceOrderedEntryRequest, initOverrides?: RequestInit): Promise<WorldExperienceOrderedEntryResponse> {
    const response = await this.getWorldExperienceOrderedEntryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Keys of a DataStore in key order; ?prefix=&scope=&cursor=&limit=.
   */
  async listWorldExperienceDatastoreEntriesRaw(requestParameters: ListWorldExperienceDatastoreEntriesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceDatastoreEntriesResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceDatastoreEntries.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling listWorldExperienceDatastoreEntries.');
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
      path: `/v1/worlds/experiences/{experienceId}/datastores/{store}/entries`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceDatastoreEntriesResponseFromJSON(jsonValue));
  }

  /**
   * Keys of a DataStore in key order; ?prefix=&scope=&cursor=&limit=.
   */
  async listWorldExperienceDatastoreEntries(requestParameters: ListWorldExperienceDatastoreEntriesRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceDatastoreEntriesResponse> {
    const response = await this.listWorldExperienceDatastoreEntriesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Versions of a key, newest first (30-day history; the current version is kept).
   */
  async listWorldExperienceDatastoreEntryVersionsRaw(requestParameters: ListWorldExperienceDatastoreEntryVersionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceDatastoreEntryVersionsResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceDatastoreEntryVersions.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling listWorldExperienceDatastoreEntryVersions.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling listWorldExperienceDatastoreEntryVersions.');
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
      path: `/v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}/versions`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceDatastoreEntryVersionsResponseFromJSON(jsonValue));
  }

  /**
   * Versions of a key, newest first (30-day history; the current version is kept).
   */
  async listWorldExperienceDatastoreEntryVersions(requestParameters: ListWorldExperienceDatastoreEntryVersionsRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceDatastoreEntryVersionsResponse> {
    const response = await this.listWorldExperienceDatastoreEntryVersionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The DataStores of an experience, with key counts and bytes.
   */
  async listWorldExperienceDatastoresRaw(requestParameters: ListWorldExperienceDatastoresRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldExperienceDatastoresResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling listWorldExperienceDatastores.');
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
      path: `/v1/worlds/experiences/{experienceId}/datastores`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldExperienceDatastoresResponseFromJSON(jsonValue));
  }

  /**
   * The DataStores of an experience, with key counts and bytes.
   */
  async listWorldExperienceDatastores(requestParameters: ListWorldExperienceDatastoresRequest, initOverrides?: RequestInit): Promise<ListWorldExperienceDatastoresResponse> {
    const response = await this.listWorldExperienceDatastoresRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Write a new version. If-Match \"v<n>\" (or ifVersion) writes only at that version; If-None-Match: * only if absent. 412 on a mismatch.
   */
  async updateWorldExperienceDatastoreEntryRaw(requestParameters: UpdateWorldExperienceDatastoreEntryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceDatastoreEntryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceDatastoreEntry.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling updateWorldExperienceDatastoreEntry.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling updateWorldExperienceDatastoreEntry.');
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
      path: `/v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceDatastoreEntryResponseFromJSON(jsonValue));
  }

  /**
   * Write a new version. If-Match \"v<n>\" (or ifVersion) writes only at that version; If-None-Match: * only if absent. 412 on a mismatch.
   */
  async updateWorldExperienceDatastoreEntry(requestParameters: UpdateWorldExperienceDatastoreEntryRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceDatastoreEntryResponse> {
    const response = await this.updateWorldExperienceDatastoreEntryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a hash map item (ttlSeconds required; ifVersion for compare-and-set).
   */
  async updateWorldExperienceMemoryMapRaw(requestParameters: UpdateWorldExperienceMemoryMapRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceMemoryMapResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceMemoryMap.');
    }

    if (requestParameters.map === null || requestParameters.map === undefined) {
      throw new runtime.RequiredError('map','Required parameter requestParameters.map was null or undefined when calling updateWorldExperienceMemoryMap.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling updateWorldExperienceMemoryMap.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/maps/{map}/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"map"}}`, encodeURIComponent(String(requestParameters.map))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceMemoryMapResponseFromJSON(jsonValue));
  }

  /**
   * Set a hash map item (ttlSeconds required; ifVersion for compare-and-set).
   */
  async updateWorldExperienceMemoryMap(requestParameters: UpdateWorldExperienceMemoryMapRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceMemoryMapResponse> {
    const response = await this.updateWorldExperienceMemoryMapRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set a sorted map item (ttlSeconds, optional sortKey and ifVersion).
   */
  async updateWorldExperienceMemorySortedRaw(requestParameters: UpdateWorldExperienceMemorySortedRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWorldExperienceMemoryMapResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceMemorySorted.');
    }

    if (requestParameters.map === null || requestParameters.map === undefined) {
      throw new runtime.RequiredError('map','Required parameter requestParameters.map was null or undefined when calling updateWorldExperienceMemorySorted.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling updateWorldExperienceMemorySorted.');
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
      path: `/v1/worlds/experiences/{experienceId}/memory/sorted/{map}/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"map"}}`, encodeURIComponent(String(requestParameters.map))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWorldExperienceMemoryMapResponseFromJSON(jsonValue));
  }

  /**
   * Set a sorted map item (ttlSeconds, optional sortKey and ifVersion).
   */
  async updateWorldExperienceMemorySorted(requestParameters: UpdateWorldExperienceMemorySortedRequest, initOverrides?: RequestInit): Promise<UpdateWorldExperienceMemoryMapResponse> {
    const response = await this.updateWorldExperienceMemorySortedRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Set an OrderedStore entry to a whole number.
   */
  async updateWorldExperienceOrderedEntryRaw(requestParameters: UpdateWorldExperienceOrderedEntryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<WorldExperienceOrderedEntryResponse>> {
    if (requestParameters.experienceId === null || requestParameters.experienceId === undefined) {
      throw new runtime.RequiredError('experienceId','Required parameter requestParameters.experienceId was null or undefined when calling updateWorldExperienceOrderedEntry.');
    }

    if (requestParameters.store === null || requestParameters.store === undefined) {
      throw new runtime.RequiredError('store','Required parameter requestParameters.store was null or undefined when calling updateWorldExperienceOrderedEntry.');
    }

    if (requestParameters.key === null || requestParameters.key === undefined) {
      throw new runtime.RequiredError('key','Required parameter requestParameters.key was null or undefined when calling updateWorldExperienceOrderedEntry.');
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
      path: `/v1/worlds/experiences/{experienceId}/ordered/{store}/entries/{key}`.replace(`{${"experienceId"}}`, encodeURIComponent(String(requestParameters.experienceId))).replace(`{${"store"}}`, encodeURIComponent(String(requestParameters.store))).replace(`{${"key"}}`, encodeURIComponent(String(requestParameters.key))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => WorldExperienceOrderedEntryResponseFromJSON(jsonValue));
  }

  /**
   * Set an OrderedStore entry to a whole number.
   */
  async updateWorldExperienceOrderedEntry(requestParameters: UpdateWorldExperienceOrderedEntryRequest, initOverrides?: RequestInit): Promise<WorldExperienceOrderedEntryResponse> {
    const response = await this.updateWorldExperienceOrderedEntryRaw(requestParameters, initOverrides);
    return await response.value();
  }

}
