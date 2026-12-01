import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductFeedFetchResponseByFetcher,
  GetProductFeedFetchResponseByFetcherFromJSON,
  GetProductFeedFetchResponseByFetcherFromJSONTyped,
  GetProductFeedFetchResponseByFetcherToJSON,
} from './GetProductFeedFetchResponseByFetcher.ts';
import {
  GetProductFeedFetchResponseFetches,
  GetProductFeedFetchResponseFetchesFromJSON,
  GetProductFeedFetchResponseFetchesFromJSONTyped,
  GetProductFeedFetchResponseFetchesToJSON,
} from './GetProductFeedFetchResponseFetches.ts';

export interface GetProductFeedFetchResponse {
  fetches: Array<GetProductFeedFetchResponseFetches>;
  nextCursor?: string | null;
  byFetcher: Array<GetProductFeedFetchResponseByFetcher>;
}

export function GetProductFeedFetchResponseFromJSON(json: any): GetProductFeedFetchResponse {
  return GetProductFeedFetchResponseFromJSONTyped(json, false);
}

export function GetProductFeedFetchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedFetchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fetches': ((json['fetches'] as Array<any>).map(GetProductFeedFetchResponseFetchesFromJSON)),
    'nextCursor': !exists(json, 'nextCursor') ? undefined : json['nextCursor'],
    'byFetcher': ((json['byFetcher'] as Array<any>).map(GetProductFeedFetchResponseByFetcherFromJSON)),
  };
}

export function GetProductFeedFetchResponseToJSON(value?: GetProductFeedFetchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fetches': ((value.fetches as Array<any>).map(GetProductFeedFetchResponseFetchesToJSON)),
    'nextCursor': value.nextCursor,
    'byFetcher': ((value.byFetcher as Array<any>).map(GetProductFeedFetchResponseByFetcherToJSON)),
  };
}

