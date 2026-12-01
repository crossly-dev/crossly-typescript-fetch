import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldTransparencyResponseDataSecondReviews {
  approved: number;
  rejected: number;
}

export function GetWorldTransparencyResponseDataSecondReviewsFromJSON(json: any): GetWorldTransparencyResponseDataSecondReviews {
  return GetWorldTransparencyResponseDataSecondReviewsFromJSONTyped(json, false);
}

export function GetWorldTransparencyResponseDataSecondReviewsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponseDataSecondReviews {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'approved': json['approved'],
    'rejected': json['rejected'],
  };
}

export function GetWorldTransparencyResponseDataSecondReviewsToJSON(value?: GetWorldTransparencyResponseDataSecondReviews | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'approved': value.approved,
    'rejected': value.rejected,
  };
}

