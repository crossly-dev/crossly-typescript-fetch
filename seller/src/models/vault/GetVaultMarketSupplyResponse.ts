import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketSupplyResponseChange,
  GetVaultMarketSupplyResponseChangeFromJSON,
  GetVaultMarketSupplyResponseChangeFromJSONTyped,
  GetVaultMarketSupplyResponseChangeToJSON,
} from './GetVaultMarketSupplyResponseChange.ts';
import {
  GetVaultMarketSupplyResponseNow,
  GetVaultMarketSupplyResponseNowFromJSON,
  GetVaultMarketSupplyResponseNowFromJSONTyped,
  GetVaultMarketSupplyResponseNowToJSON,
} from './GetVaultMarketSupplyResponseNow.ts';
import {
  GetVaultMarketSupplyResponseSeries,
  GetVaultMarketSupplyResponseSeriesFromJSON,
  GetVaultMarketSupplyResponseSeriesFromJSONTyped,
  GetVaultMarketSupplyResponseSeriesToJSON,
} from './GetVaultMarketSupplyResponseSeries.ts';

export interface GetVaultMarketSupplyResponse {
  bookKey: string;
  authenticatedUnitsLabel: string;
  now: GetVaultMarketSupplyResponseNow;
  series: Array<GetVaultMarketSupplyResponseSeries>;
  change: GetVaultMarketSupplyResponseChange;
}

export function GetVaultMarketSupplyResponseFromJSON(json: any): GetVaultMarketSupplyResponse {
  return GetVaultMarketSupplyResponseFromJSONTyped(json, false);
}

export function GetVaultMarketSupplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'authenticatedUnitsLabel': json['authenticatedUnitsLabel'],
    'now': GetVaultMarketSupplyResponseNowFromJSON(json['now']),
    'series': ((json['series'] as Array<any>).map(GetVaultMarketSupplyResponseSeriesFromJSON)),
    'change': GetVaultMarketSupplyResponseChangeFromJSON(json['change']),
  };
}

export function GetVaultMarketSupplyResponseToJSON(value?: GetVaultMarketSupplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'authenticatedUnitsLabel': value.authenticatedUnitsLabel,
    'now': GetVaultMarketSupplyResponseNowToJSON(value.now),
    'series': ((value.series as Array<any>).map(GetVaultMarketSupplyResponseSeriesToJSON)),
    'change': GetVaultMarketSupplyResponseChangeToJSON(value.change),
  };
}

