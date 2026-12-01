import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionAnalyticResponseIvHistory,
  GetVaultMarketOptionAnalyticResponseIvHistoryFromJSON,
  GetVaultMarketOptionAnalyticResponseIvHistoryFromJSONTyped,
  GetVaultMarketOptionAnalyticResponseIvHistoryToJSON,
} from './GetVaultMarketOptionAnalyticResponseIvHistory.ts';

export interface GetVaultMarketOptionAnalyticResponseIv {
  current?: number | null;
  frontExpiry?: string | null;
  rank?: number | null;
  percentile?: number | null;
  historyDays: number;
  low?: number | null;
  high?: number | null;
  history: Array<GetVaultMarketOptionAnalyticResponseIvHistory>;
}

export function GetVaultMarketOptionAnalyticResponseIvFromJSON(json: any): GetVaultMarketOptionAnalyticResponseIv {
  return GetVaultMarketOptionAnalyticResponseIvFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseIvFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseIv {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'current': !exists(json, 'current') ? undefined : json['current'],
    'frontExpiry': !exists(json, 'frontExpiry') ? undefined : json['frontExpiry'],
    'rank': !exists(json, 'rank') ? undefined : json['rank'],
    'percentile': !exists(json, 'percentile') ? undefined : json['percentile'],
    'historyDays': json['historyDays'],
    'low': !exists(json, 'low') ? undefined : json['low'],
    'high': !exists(json, 'high') ? undefined : json['high'],
    'history': ((json['history'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseIvHistoryFromJSON)),
  };
}

export function GetVaultMarketOptionAnalyticResponseIvToJSON(value?: GetVaultMarketOptionAnalyticResponseIv | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'current': value.current,
    'frontExpiry': value.frontExpiry,
    'rank': value.rank,
    'percentile': value.percentile,
    'historyDays': value.historyDays,
    'low': value.low,
    'high': value.high,
    'history': ((value.history as Array<any>).map(GetVaultMarketOptionAnalyticResponseIvHistoryToJSON)),
  };
}

