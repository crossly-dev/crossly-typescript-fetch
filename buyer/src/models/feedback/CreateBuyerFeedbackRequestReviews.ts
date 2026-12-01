import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerFeedbackRequestReviews {
  /**
   * The order.
   */
  purchaseId: string;
  /**
   * Overall stars, 1-5.
   */
  rating: number;
  /**
   * Optional comment.
   */
  body?: string;
  /**
   * Item as described, 1-5.
   */
  ratingAsDescribed?: number;
  /**
   * Communication, 1-5.
   */
  ratingCommunication?: number;
  /**
   * Shipping speed, 1-5.
   */
  ratingShipSpeed?: number;
  /**
   * Shipping cost, 1-5.
   */
  ratingShipCost?: number;
}

export function CreateBuyerFeedbackRequestReviewsFromJSON(json: any): CreateBuyerFeedbackRequestReviews {
  return CreateBuyerFeedbackRequestReviewsFromJSONTyped(json, false);
}

export function CreateBuyerFeedbackRequestReviewsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFeedbackRequestReviews {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'purchaseId': json['purchaseId'],
    'rating': json['rating'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'ratingAsDescribed': !exists(json, 'ratingAsDescribed') ? undefined : json['ratingAsDescribed'],
    'ratingCommunication': !exists(json, 'ratingCommunication') ? undefined : json['ratingCommunication'],
    'ratingShipSpeed': !exists(json, 'ratingShipSpeed') ? undefined : json['ratingShipSpeed'],
    'ratingShipCost': !exists(json, 'ratingShipCost') ? undefined : json['ratingShipCost'],
  };
}

export function CreateBuyerFeedbackRequestReviewsToJSON(value?: CreateBuyerFeedbackRequestReviews | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'purchaseId': value.purchaseId,
    'rating': value.rating,
    'body': value.body,
    'ratingAsDescribed': value.ratingAsDescribed,
    'ratingCommunication': value.ratingCommunication,
    'ratingShipSpeed': value.ratingShipSpeed,
    'ratingShipCost': value.ratingShipCost,
  };
}

