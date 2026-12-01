import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerFeedbackRequest {
  /**
   * Overall stars, 1-5.
   */
  rating: number;
  /**
   * The new comment. Omit to clear it.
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

export function UpdateBuyerFeedbackRequestFromJSON(json: any): UpdateBuyerFeedbackRequest {
  return UpdateBuyerFeedbackRequestFromJSONTyped(json, false);
}

export function UpdateBuyerFeedbackRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerFeedbackRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rating': json['rating'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'ratingAsDescribed': !exists(json, 'ratingAsDescribed') ? undefined : json['ratingAsDescribed'],
    'ratingCommunication': !exists(json, 'ratingCommunication') ? undefined : json['ratingCommunication'],
    'ratingShipSpeed': !exists(json, 'ratingShipSpeed') ? undefined : json['ratingShipSpeed'],
    'ratingShipCost': !exists(json, 'ratingShipCost') ? undefined : json['ratingShipCost'],
  };
}

export function UpdateBuyerFeedbackRequestToJSON(value?: UpdateBuyerFeedbackRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rating': value.rating,
    'body': value.body,
    'ratingAsDescribed': value.ratingAsDescribed,
    'ratingCommunication': value.ratingCommunication,
    'ratingShipSpeed': value.ratingShipSpeed,
    'ratingShipCost': value.ratingShipCost,
  };
}

