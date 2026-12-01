import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPortfolioHistoryResponseNow,
  GetVaultMarketPortfolioHistoryResponseNowFromJSON,
  GetVaultMarketPortfolioHistoryResponseNowFromJSONTyped,
  GetVaultMarketPortfolioHistoryResponseNowToJSON,
} from './GetVaultMarketPortfolioHistoryResponseNow.ts';
import {
  GetVaultMarketPortfolioHistoryResponseSeries,
  GetVaultMarketPortfolioHistoryResponseSeriesFromJSON,
  GetVaultMarketPortfolioHistoryResponseSeriesFromJSONTyped,
  GetVaultMarketPortfolioHistoryResponseSeriesToJSON,
} from './GetVaultMarketPortfolioHistoryResponseSeries.ts';
import {
  GetVaultMarketPortfolioHistoryResponseToday,
  GetVaultMarketPortfolioHistoryResponseTodayFromJSON,
  GetVaultMarketPortfolioHistoryResponseTodayFromJSONTyped,
  GetVaultMarketPortfolioHistoryResponseTodayToJSON,
} from './GetVaultMarketPortfolioHistoryResponseToday.ts';

export interface GetVaultMarketPortfolioHistoryResponse {
  series: Array<GetVaultMarketPortfolioHistoryResponseSeries>;
  now: GetVaultMarketPortfolioHistoryResponseNow;
  today: GetVaultMarketPortfolioHistoryResponseToday;
}

export function GetVaultMarketPortfolioHistoryResponseFromJSON(json: any): GetVaultMarketPortfolioHistoryResponse {
  return GetVaultMarketPortfolioHistoryResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPortfolioHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'series': ((json['series'] as Array<any>).map(GetVaultMarketPortfolioHistoryResponseSeriesFromJSON)),
    'now': GetVaultMarketPortfolioHistoryResponseNowFromJSON(json['now']),
    'today': GetVaultMarketPortfolioHistoryResponseTodayFromJSON(json['today']),
  };
}

export function GetVaultMarketPortfolioHistoryResponseToJSON(value?: GetVaultMarketPortfolioHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'series': ((value.series as Array<any>).map(GetVaultMarketPortfolioHistoryResponseSeriesToJSON)),
    'now': GetVaultMarketPortfolioHistoryResponseNowToJSON(value.now),
    'today': GetVaultMarketPortfolioHistoryResponseTodayToJSON(value.today),
  };
}

