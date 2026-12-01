import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionAnalyticResponseSurfaceRows,
  GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON,
  GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSONTyped,
  GetVaultMarketOptionAnalyticResponseSurfaceRowsToJSON,
} from './GetVaultMarketOptionAnalyticResponseSurfaceRows.ts';

export interface GetVaultMarketOptionAnalyticResponseSurface {
  moneyness: Array<number>;
  rows: Array<GetVaultMarketOptionAnalyticResponseSurfaceRows>;
}

export function GetVaultMarketOptionAnalyticResponseSurfaceFromJSON(json: any): GetVaultMarketOptionAnalyticResponseSurface {
  return GetVaultMarketOptionAnalyticResponseSurfaceFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseSurfaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseSurface {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'moneyness': json['moneyness'],
    'rows': ((json['rows'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON)),
  };
}

export function GetVaultMarketOptionAnalyticResponseSurfaceToJSON(value?: GetVaultMarketOptionAnalyticResponseSurface | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'moneyness': value.moneyness,
    'rows': ((value.rows as Array<any>).map(GetVaultMarketOptionAnalyticResponseSurfaceRowsToJSON)),
  };
}

