import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCreationResponseDataSummary {
  average?: number | null;
  count: number;
  breakdown: Array<number>;
}

export function GetBuyerCreationResponseDataSummaryFromJSON(json: any): GetBuyerCreationResponseDataSummary {
  return GetBuyerCreationResponseDataSummaryFromJSONTyped(json, false);
}

export function GetBuyerCreationResponseDataSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponseDataSummary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'average': !exists(json, 'average') ? undefined : json['average'],
    'count': json['count'],
    'breakdown': json['breakdown'],
  };
}

export function GetBuyerCreationResponseDataSummaryToJSON(value?: GetBuyerCreationResponseDataSummary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'average': value.average,
    'count': value.count,
    'breakdown': value.breakdown,
  };
}

