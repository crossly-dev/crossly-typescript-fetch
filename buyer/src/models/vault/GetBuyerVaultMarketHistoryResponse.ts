import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketHistoryResponseNow,
  GetBuyerVaultMarketHistoryResponseNowFromJSON,
  GetBuyerVaultMarketHistoryResponseNowFromJSONTyped,
  GetBuyerVaultMarketHistoryResponseNowToJSON,
} from './GetBuyerVaultMarketHistoryResponseNow.ts';
import {
  GetBuyerVaultMarketHistoryResponseSeries,
  GetBuyerVaultMarketHistoryResponseSeriesFromJSON,
  GetBuyerVaultMarketHistoryResponseSeriesFromJSONTyped,
  GetBuyerVaultMarketHistoryResponseSeriesToJSON,
} from './GetBuyerVaultMarketHistoryResponseSeries.ts';
import {
  GetBuyerVaultMarketHistoryResponseToday,
  GetBuyerVaultMarketHistoryResponseTodayFromJSON,
  GetBuyerVaultMarketHistoryResponseTodayFromJSONTyped,
  GetBuyerVaultMarketHistoryResponseTodayToJSON,
} from './GetBuyerVaultMarketHistoryResponseToday.ts';

export interface GetBuyerVaultMarketHistoryResponse {
  series: Array<GetBuyerVaultMarketHistoryResponseSeries>;
  now: GetBuyerVaultMarketHistoryResponseNow;
  today: GetBuyerVaultMarketHistoryResponseToday;
}

export function GetBuyerVaultMarketHistoryResponseFromJSON(json: any): GetBuyerVaultMarketHistoryResponse {
  return GetBuyerVaultMarketHistoryResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'series': ((json['series'] as Array<any>).map(GetBuyerVaultMarketHistoryResponseSeriesFromJSON)),
    'now': GetBuyerVaultMarketHistoryResponseNowFromJSON(json['now']),
    'today': GetBuyerVaultMarketHistoryResponseTodayFromJSON(json['today']),
  };
}

export function GetBuyerVaultMarketHistoryResponseToJSON(value?: GetBuyerVaultMarketHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'series': ((value.series as Array<any>).map(GetBuyerVaultMarketHistoryResponseSeriesToJSON)),
    'now': GetBuyerVaultMarketHistoryResponseNowToJSON(value.now),
    'today': GetBuyerVaultMarketHistoryResponseTodayToJSON(value.today),
  };
}

