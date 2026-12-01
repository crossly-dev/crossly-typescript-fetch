import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows,
  GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows.ts';

export interface GetBuyerVaultMarketOptionAnalyticResponseSurface {
  moneyness: Array<number>;
  rows: Array<GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows>;
}

export function GetBuyerVaultMarketOptionAnalyticResponseSurfaceFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseSurface {
  return GetBuyerVaultMarketOptionAnalyticResponseSurfaceFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponseSurfaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseSurface {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'moneyness': json['moneyness'],
    'rows': ((json['rows'] as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON)),
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponseSurfaceToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseSurface | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'moneyness': value.moneyness,
    'rows': ((value.rows as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsToJSON)),
  };
}

