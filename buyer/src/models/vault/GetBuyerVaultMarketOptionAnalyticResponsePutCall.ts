import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponsePutCallTotals,
  GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponsePutCallTotals.ts';

export interface GetBuyerVaultMarketOptionAnalyticResponsePutCall {
  volume30d?: number | null;
  openInterest?: number | null;
  totals: GetBuyerVaultMarketOptionAnalyticResponsePutCallTotals;
}

export function GetBuyerVaultMarketOptionAnalyticResponsePutCallFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponsePutCall {
  return GetBuyerVaultMarketOptionAnalyticResponsePutCallFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponsePutCallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponsePutCall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'volume30d': !exists(json, 'volume30d') ? undefined : json['volume30d'],
    'openInterest': !exists(json, 'openInterest') ? undefined : json['openInterest'],
    'totals': GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsFromJSON(json['totals']),
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponsePutCallToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponsePutCall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'volume30d': value.volume30d,
    'openInterest': value.openInterest,
    'totals': GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsToJSON(value.totals),
  };
}

