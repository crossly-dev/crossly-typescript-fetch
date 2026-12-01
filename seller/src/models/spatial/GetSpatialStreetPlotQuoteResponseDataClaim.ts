import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialStreetPlotQuoteResponseDataClaim {
  topN: number;
  windowDays: number;
}

export function GetSpatialStreetPlotQuoteResponseDataClaimFromJSON(json: any): GetSpatialStreetPlotQuoteResponseDataClaim {
  return GetSpatialStreetPlotQuoteResponseDataClaimFromJSONTyped(json, false);
}

export function GetSpatialStreetPlotQuoteResponseDataClaimFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetPlotQuoteResponseDataClaim {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'topN': json['topN'],
    'windowDays': json['windowDays'],
  };
}

export function GetSpatialStreetPlotQuoteResponseDataClaimToJSON(value?: GetSpatialStreetPlotQuoteResponseDataClaim | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'topN': value.topN,
    'windowDays': value.windowDays,
  };
}

