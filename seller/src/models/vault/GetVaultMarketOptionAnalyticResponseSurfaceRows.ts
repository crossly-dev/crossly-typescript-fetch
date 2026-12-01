import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAnalyticResponseSurfaceRows {
  day: string;
  years: number;
  atmIv?: number | null;
  ivs: Array<number>;
}

export function GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON(json: any): GetVaultMarketOptionAnalyticResponseSurfaceRows {
  return GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseSurfaceRows {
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

export function GetVaultMarketOptionAnalyticResponseSurfaceRowsToJSON(value?: GetVaultMarketOptionAnalyticResponseSurfaceRows | null): any {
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

