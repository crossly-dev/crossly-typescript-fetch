import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticSegmentByKeyResponseDataPriceBands {
  band: string;
  unitsSold: number;
  sellThroughRate?: number | null;
  n: number;
}

export function GetAnalyticSegmentByKeyResponseDataPriceBandsFromJSON(json: any): GetAnalyticSegmentByKeyResponseDataPriceBands {
  return GetAnalyticSegmentByKeyResponseDataPriceBandsFromJSONTyped(json, false);
}

export function GetAnalyticSegmentByKeyResponseDataPriceBandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentByKeyResponseDataPriceBands {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'band': json['band'],
    'unitsSold': json['unitsSold'],
    'sellThroughRate': !exists(json, 'sellThroughRate') ? undefined : json['sellThroughRate'],
    'n': json['n'],
  };
}

export function GetAnalyticSegmentByKeyResponseDataPriceBandsToJSON(value?: GetAnalyticSegmentByKeyResponseDataPriceBands | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'band': value.band,
    'unitsSold': value.unitsSold,
    'sellThroughRate': value.sellThroughRate,
    'n': value.n,
  };
}

