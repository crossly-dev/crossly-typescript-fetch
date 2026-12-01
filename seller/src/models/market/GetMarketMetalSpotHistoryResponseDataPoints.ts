import { exists, mapValues } from '../../runtime.ts';
export interface GetMarketMetalSpotHistoryResponseDataPoints {
  at: string;
  priceCents: number;
}

export function GetMarketMetalSpotHistoryResponseDataPointsFromJSON(json: any): GetMarketMetalSpotHistoryResponseDataPoints {
  return GetMarketMetalSpotHistoryResponseDataPointsFromJSONTyped(json, false);
}

export function GetMarketMetalSpotHistoryResponseDataPointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketMetalSpotHistoryResponseDataPoints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'priceCents': json['priceCents'],
  };
}

export function GetMarketMetalSpotHistoryResponseDataPointsToJSON(value?: GetMarketMetalSpotHistoryResponseDataPoints | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'priceCents': value.priceCents,
  };
}

