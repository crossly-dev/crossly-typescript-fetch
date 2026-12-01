import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows {
  day: string;
  years: number;
  atmIv?: number | null;
  ivs: Array<number>;
}

export function GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows {
  return GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'years': json['years'],
    'atmIv': !exists(json, 'atmIv') ? undefined : json['atmIv'],
    'ivs': json['ivs'],
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponseSurfaceRowsToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'years': value.years,
    'atmIv': value.atmIv,
    'ivs': value.ivs,
  };
}

