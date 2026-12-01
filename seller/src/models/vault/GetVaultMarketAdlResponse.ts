import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketAdlResponseRecentEvents,
  GetVaultMarketAdlResponseRecentEventsFromJSON,
  GetVaultMarketAdlResponseRecentEventsFromJSONTyped,
  GetVaultMarketAdlResponseRecentEventsToJSON,
} from './GetVaultMarketAdlResponseRecentEvents.ts';

export interface GetVaultMarketAdlResponse {
  /**
   * The insurance fund as booked (its share of fees in, draws out).
   */
  insuranceFundCents: number;
  /**
   * Free to draw now: booked, less every draw already promised.
   */
  insuranceFreeCents: number;
  /**
   * The most one event may draw before ADL starts.
   */
  perEventCapBps: number;
  perEventCapCents: number;
  adlEvents30d: number;
  lastAdlAt?: string | null;
  recentEvents: Array<GetVaultMarketAdlResponseRecentEvents>;
  waterfall: Array<string>;
  asOf: string;
}

export function GetVaultMarketAdlResponseFromJSON(json: any): GetVaultMarketAdlResponse {
  return GetVaultMarketAdlResponseFromJSONTyped(json, false);
}

export function GetVaultMarketAdlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAdlResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'insuranceFundCents': json['insuranceFundCents'],
    'insuranceFreeCents': json['insuranceFreeCents'],
    'perEventCapBps': json['perEventCapBps'],
    'perEventCapCents': json['perEventCapCents'],
    'adlEvents30d': json['adlEvents30d'],
    'lastAdlAt': !exists(json, 'lastAdlAt') ? undefined : json['lastAdlAt'],
    'recentEvents': ((json['recentEvents'] as Array<any>).map(GetVaultMarketAdlResponseRecentEventsFromJSON)),
    'waterfall': json['waterfall'],
    'asOf': json['asOf'],
  };
}

export function GetVaultMarketAdlResponseToJSON(value?: GetVaultMarketAdlResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'insuranceFundCents': value.insuranceFundCents,
    'insuranceFreeCents': value.insuranceFreeCents,
    'perEventCapBps': value.perEventCapBps,
    'perEventCapCents': value.perEventCapCents,
    'adlEvents30d': value.adlEvents30d,
    'lastAdlAt': value.lastAdlAt,
    'recentEvents': ((value.recentEvents as Array<any>).map(GetVaultMarketAdlResponseRecentEventsToJSON)),
    'waterfall': value.waterfall,
    'asOf': value.asOf,
  };
}

