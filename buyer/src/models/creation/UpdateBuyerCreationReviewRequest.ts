import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerCreationReviewRequest {
  /**
   * Stars, 1-5.
   */
  rating: number;
  /**
   * Optional public comment.
   */
  body?: string;
}

export function UpdateBuyerCreationReviewRequestFromJSON(json: any): UpdateBuyerCreationReviewRequest {
  return UpdateBuyerCreationReviewRequestFromJSONTyped(json, false);
}

export function UpdateBuyerCreationReviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerCreationReviewRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rating': json['rating'],
    'body': !exists(json, 'body') ? undefined : json['body'],
  };
}

export function UpdateBuyerCreationReviewRequestToJSON(value?: UpdateBuyerCreationReviewRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rating': value.rating,
    'body': value.body,
  };
}

