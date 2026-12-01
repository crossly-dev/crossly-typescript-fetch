import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionAnalyticResponsePutCallTotals,
  GetVaultMarketOptionAnalyticResponsePutCallTotalsFromJSON,
  GetVaultMarketOptionAnalyticResponsePutCallTotalsFromJSONTyped,
  GetVaultMarketOptionAnalyticResponsePutCallTotalsToJSON,
} from './GetVaultMarketOptionAnalyticResponsePutCallTotals.ts';

export interface GetVaultMarketOptionAnalyticResponsePutCall {
  volume30d?: number | null;
  openInterest?: number | null;
  totals: GetVaultMarketOptionAnalyticResponsePutCallTotals;
}

export function GetVaultMarketOptionAnalyticResponsePutCallFromJSON(json: any): GetVaultMarketOptionAnalyticResponsePutCall {
  return GetVaultMarketOptionAnalyticResponsePutCallFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponsePutCallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponsePutCall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'volume30d': !exists(json, 'volume30d') ? undefined : json['volume30d'],
    'openInterest': !exists(json, 'openInterest') ? undefined : json['openInterest'],
    'totals': GetVaultMarketOptionAnalyticResponsePutCallTotalsFromJSON(json['totals']),
  };
}

export function GetVaultMarketOptionAnalyticResponsePutCallToJSON(value?: GetVaultMarketOptionAnalyticResponsePutCall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'volume30d': value.volume30d,
    'openInterest': value.openInterest,
    'totals': GetVaultMarketOptionAnalyticResponsePutCallTotalsToJSON(value.totals),
  };
}

