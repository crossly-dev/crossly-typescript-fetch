import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerFeedbackRequestReviews,
  CreateBuyerFeedbackRequestReviewsFromJSON,
  CreateBuyerFeedbackRequestReviewsFromJSONTyped,
  CreateBuyerFeedbackRequestReviewsToJSON,
} from './CreateBuyerFeedbackRequestReviews.ts';

export interface CreateBuyerFeedbackRequest {
  /**
   * One entry per order.
   */
  reviews: Array<CreateBuyerFeedbackRequestReviews>;
}

export function CreateBuyerFeedbackRequestFromJSON(json: any): CreateBuyerFeedbackRequest {
  return CreateBuyerFeedbackRequestFromJSONTyped(json, false);
}

export function CreateBuyerFeedbackRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFeedbackRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reviews': ((json['reviews'] as Array<any>).map(CreateBuyerFeedbackRequestReviewsFromJSON)),
  };
}

export function CreateBuyerFeedbackRequestToJSON(value?: CreateBuyerFeedbackRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reviews': ((value.reviews as Array<any>).map(CreateBuyerFeedbackRequestReviewsToJSON)),
  };
}

