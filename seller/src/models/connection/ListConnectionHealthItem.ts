import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionHealthItemForecast,
  ListConnectionHealthItemForecastFromJSON,
  ListConnectionHealthItemForecastFromJSONTyped,
  ListConnectionHealthItemForecastToJSON,
} from './ListConnectionHealthItemForecast.ts';
import {
  ListConnectionHealthItemWorkflows,
  ListConnectionHealthItemWorkflowsFromJSON,
  ListConnectionHealthItemWorkflowsFromJSONTyped,
  ListConnectionHealthItemWorkflowsToJSON,
} from './ListConnectionHealthItemWorkflows.ts';
import {
  ListIntegrationQuickbookTaxCodesItem,
  ListIntegrationQuickbookTaxCodesItemFromJSON,
  ListIntegrationQuickbookTaxCodesItemFromJSONTyped,
  ListIntegrationQuickbookTaxCodesItemToJSON,
} from '../integration/ListIntegrationQuickbookTaxCodesItem.ts';

export interface ListConnectionHealthItem {
  id: string;
  track: ListConnectionHealthItemTrackEnum;
  platform: string;
  slot?: number | null;
  handle?: string | null;
  /**
   * How the account is signed in: an OAuth / API key grant, or a browser session (cookies).
   */
  authKind: ListConnectionHealthItemAuthKindEnum;
  status: ListConnectionHealthItemStatusEnum;
  /**
   * The last time Crossly saw the account work (a successful call or health check). ISO.
   */
  lastVerifiedAt?: string | null;
  forecast: ListConnectionHealthItemForecast;
  /**
   * Why it ends (CONNECTION_LIFETIMES note), when the platform has a typical lifetime.
   */
  lifetimeNote?: string | null;
  workflows: Array<ListConnectionHealthItemWorkflows>;
  rules: Array<ListIntegrationQuickbookTaxCodesItem>;
  /**
   * Live listings here whose item is also live elsewhere: a sale elsewhere needs this account to delist them.
   */
  listingsAtRisk: number;
}

export enum ListConnectionHealthItemTrackEnum {
  Cookie = 'cookie',
  Oauth = 'oauth'
}/**
*/
export enum ListConnectionHealthItemAuthKindEnum {
  Oauth = 'oauth',
  BrowserSession = 'browser_session'
}/**
*/
export enum ListConnectionHealthItemStatusEnum {
  Active = 'active',
  Dead = 'dead'
}

export function ListConnectionHealthItemFromJSON(json: any): ListConnectionHealthItem {
  return ListConnectionHealthItemFromJSONTyped(json, false);
}

export function ListConnectionHealthItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionHealthItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'track': json['track'],
    'platform': json['platform'],
    'slot': !exists(json, 'slot') ? undefined : json['slot'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'authKind': json['authKind'],
    'status': json['status'],
    'lastVerifiedAt': !exists(json, 'lastVerifiedAt') ? undefined : json['lastVerifiedAt'],
    'forecast': ListConnectionHealthItemForecastFromJSON(json['forecast']),
    'lifetimeNote': !exists(json, 'lifetimeNote') ? undefined : json['lifetimeNote'],
    'workflows': ((json['workflows'] as Array<any>).map(ListConnectionHealthItemWorkflowsFromJSON)),
    'rules': ((json['rules'] as Array<any>).map(ListIntegrationQuickbookTaxCodesItemFromJSON)),
    'listingsAtRisk': json['listingsAtRisk'],
  };
}

export function ListConnectionHealthItemToJSON(value?: ListConnectionHealthItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'track': value.track,
    'platform': value.platform,
    'slot': value.slot,
    'handle': value.handle,
    'authKind': value.authKind,
    'status': value.status,
    'lastVerifiedAt': value.lastVerifiedAt,
    'forecast': ListConnectionHealthItemForecastToJSON(value.forecast),
    'lifetimeNote': value.lifetimeNote,
    'workflows': ((value.workflows as Array<any>).map(ListConnectionHealthItemWorkflowsToJSON)),
    'rules': ((value.rules as Array<any>).map(ListIntegrationQuickbookTaxCodesItemToJSON)),
    'listingsAtRisk': value.listingsAtRisk,
  };
}

