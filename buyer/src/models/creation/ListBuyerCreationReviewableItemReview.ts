import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerCreationReviewableItemReview {
  id: string;
  rating: number;
  body?: string | null;
}

export function ListBuyerCreationReviewableItemReviewFromJSON(json: any): ListBuyerCreationReviewableItemReview {
  return ListBuyerCreationReviewableItemReviewFromJSONTyped(json, false);
}

export function ListBuyerCreationReviewableItemReviewFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCreationReviewableItemReview {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'rating': json['rating'],
    'body': !exists(json, 'body') ? undefined : json['body'],
  };
}

export function ListBuyerCreationReviewableItemReviewToJSON(value?: ListBuyerCreationReviewableItemReview | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'rating': value.rating,
    'body': value.body,
  };
}

