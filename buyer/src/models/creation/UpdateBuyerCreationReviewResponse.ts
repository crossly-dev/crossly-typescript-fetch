import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCreationResponseDataReviews,
  GetBuyerCreationResponseDataReviewsFromJSON,
  GetBuyerCreationResponseDataReviewsFromJSONTyped,
  GetBuyerCreationResponseDataReviewsToJSON,
} from './GetBuyerCreationResponseDataReviews.ts';

export interface UpdateBuyerCreationReviewResponse {
  data: GetBuyerCreationResponseDataReviews;
}

export function UpdateBuyerCreationReviewResponseFromJSON(json: any): UpdateBuyerCreationReviewResponse {
  return UpdateBuyerCreationReviewResponseFromJSONTyped(json, false);
}

export function UpdateBuyerCreationReviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerCreationReviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerCreationResponseDataReviewsFromJSON(json['data']),
  };
}

export function UpdateBuyerCreationReviewResponseToJSON(value?: UpdateBuyerCreationReviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerCreationResponseDataReviewsToJSON(value.data),
  };
}

