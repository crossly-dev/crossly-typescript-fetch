import { exists, mapValues } from '../../runtime.ts';
export interface GetProductFeedFetchResponseFetches {
  id: string;
  fetchedAt: string;
  fetcher: GetProductFeedFetchResponseFetchesFetcherEnum;
  fetcherLabel: string;
  userAgent?: string | null;
  /**
   * Short hash: the same value = the same address.
   */
  client?: string | null;
  format: string;
  status: number;
  servedFrom: string;
  tokenKind: string;
  itemCount?: number | null;
  bytes?: number | null;
  durationMs?: number | null;
}

export enum GetProductFeedFetchResponseFetchesFetcherEnum {
  Google = 'google',
  Other = 'other',
  Tiktok = 'tiktok',
  Meta = 'meta',
  Pinterest = 'pinterest',
  Bing = 'bing',
  Snapchat = 'snapchat',
  FeedReader = 'feed_reader',
  Browser = 'browser'
}

export function GetProductFeedFetchResponseFetchesFromJSON(json: any): GetProductFeedFetchResponseFetches {
  return GetProductFeedFetchResponseFetchesFromJSONTyped(json, false);
}

export function GetProductFeedFetchResponseFetchesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedFetchResponseFetches {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'fetchedAt': json['fetchedAt'],
    'fetcher': json['fetcher'],
    'fetcherLabel': json['fetcherLabel'],
    'userAgent': !exists(json, 'userAgent') ? undefined : json['userAgent'],
    'client': !exists(json, 'client') ? undefined : json['client'],
    'format': json['format'],
    'status': json['status'],
    'servedFrom': json['servedFrom'],
    'tokenKind': json['tokenKind'],
    'itemCount': !exists(json, 'itemCount') ? undefined : json['itemCount'],
    'bytes': !exists(json, 'bytes') ? undefined : json['bytes'],
    'durationMs': !exists(json, 'durationMs') ? undefined : json['durationMs'],
  };
}

export function GetProductFeedFetchResponseFetchesToJSON(value?: GetProductFeedFetchResponseFetches | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'fetchedAt': value.fetchedAt,
    'fetcher': value.fetcher,
    'fetcherLabel': value.fetcherLabel,
    'userAgent': value.userAgent,
    'client': value.client,
    'format': value.format,
    'status': value.status,
    'servedFrom': value.servedFrom,
    'tokenKind': value.tokenKind,
    'itemCount': value.itemCount,
    'bytes': value.bytes,
    'durationMs': value.durationMs,
  };
}

