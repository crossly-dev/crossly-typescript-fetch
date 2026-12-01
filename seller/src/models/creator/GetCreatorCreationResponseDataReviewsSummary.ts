import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCreationResponseDataReviewsSummary {
  average?: number | null;
  count: number;
  /**
   * Count of 1..5 star reviews, index 0 = 1 star.
   */
  breakdown: Array<number>;
}

export function GetCreatorCreationResponseDataReviewsSummaryFromJSON(json: any): GetCreatorCreationResponseDataReviewsSummary {
  return GetCreatorCreationResponseDataReviewsSummaryFromJSONTyped(json, false);
}

export function GetCreatorCreationResponseDataReviewsSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataReviewsSummary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'average': !exists(json, 'average') ? undefined : json['average'],
    'count': json['count'],
    'breakdown': json['breakdown'],
  };
}

export function GetCreatorCreationResponseDataReviewsSummaryToJSON(value?: GetCreatorCreationResponseDataReviewsSummary | null): any {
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

