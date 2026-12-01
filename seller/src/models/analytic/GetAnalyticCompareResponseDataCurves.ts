import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticCompareResponseDataCurves {
  listingId: string;
  points: Array<{ [key: string]: any; }>;
}

export function GetAnalyticCompareResponseDataCurvesFromJSON(json: any): GetAnalyticCompareResponseDataCurves {
  return GetAnalyticCompareResponseDataCurvesFromJSONTyped(json, false);
}

export function GetAnalyticCompareResponseDataCurvesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticCompareResponseDataCurves {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'points': json['points'],
  };
}

export function GetAnalyticCompareResponseDataCurvesToJSON(value?: GetAnalyticCompareResponseDataCurves | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'points': value.points,
  };
}

