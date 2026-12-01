import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerSellerTrustResponseDataRating {
  average: number;
  count: number;
}

export function GetBuyerSellerTrustResponseDataRatingFromJSON(json: any): GetBuyerSellerTrustResponseDataRating {
  return GetBuyerSellerTrustResponseDataRatingFromJSONTyped(json, false);
}

export function GetBuyerSellerTrustResponseDataRatingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerTrustResponseDataRating {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'average': json['average'],
    'count': json['count'],
  };
}

export function GetBuyerSellerTrustResponseDataRatingToJSON(value?: GetBuyerSellerTrustResponseDataRating | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'average': value.average,
    'count': value.count,
  };
}

