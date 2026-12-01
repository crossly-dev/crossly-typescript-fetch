import { exists, mapValues } from '../../runtime.ts';
export interface ListDetectedEventEventsItemReports {
  id: string;
  channel: ListDetectedEventEventsItemReportsChannelEnum;
  receivedAt: string;
  correlation: ListDetectedEventEventsItemReportsCorrelationEnum;
  score?: number | null;
  enriched?: Array<string> | null;
  contradicts: boolean;
}

export enum ListDetectedEventEventsItemReportsChannelEnum {
  Email = 'email',
  Manual = 'manual',
  Extension = 'extension',
  PlatformWebhook = 'platform_webhook',
  PlatformPoll = 'platform_poll',
  CookiePoll = 'cookie_poll',
  HealthProbe = 'health_probe',
  ListingDiscovery = 'listing_discovery',
  AppPush = 'app_push'
}/**
*/
export enum ListDetectedEventEventsItemReportsCorrelationEnum {
  Exact = 'exact',
  Fuzzy = 'fuzzy',
  First = 'first'
}

export function ListDetectedEventEventsItemReportsFromJSON(json: any): ListDetectedEventEventsItemReports {
  return ListDetectedEventEventsItemReportsFromJSONTyped(json, false);
}

export function ListDetectedEventEventsItemReportsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventEventsItemReports {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'channel': json['channel'],
    'receivedAt': json['receivedAt'],
    'correlation': json['correlation'],
    'score': !exists(json, 'score') ? undefined : json['score'],
    'enriched': !exists(json, 'enriched') ? undefined : json['enriched'],
    'contradicts': json['contradicts'],
  };
}

export function ListDetectedEventEventsItemReportsToJSON(value?: ListDetectedEventEventsItemReports | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'channel': value.channel,
    'receivedAt': value.receivedAt,
    'correlation': value.correlation,
    'score': value.score,
    'enriched': value.enriched,
    'contradicts': value.contradicts,
  };
}

