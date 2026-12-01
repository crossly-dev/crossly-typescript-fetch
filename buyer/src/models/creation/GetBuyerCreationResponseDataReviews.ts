import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCreationResponseDataReviews {
  id: string;
  rating: number;
  body?: string | null;
  buyerName?: string | null;
  creatorReply?: string | null;
  creatorRepliedAt?: string | null;
  createdAt: string;
  mine: boolean;
}

export function GetBuyerCreationResponseDataReviewsFromJSON(json: any): GetBuyerCreationResponseDataReviews {
  return GetBuyerCreationResponseDataReviewsFromJSONTyped(json, false);
}

export function GetBuyerCreationResponseDataReviewsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponseDataReviews {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'rating': json['rating'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'buyerName': !exists(json, 'buyerName') ? undefined : json['buyerName'],
    'creatorReply': !exists(json, 'creatorReply') ? undefined : json['creatorReply'],
    'creatorRepliedAt': !exists(json, 'creatorRepliedAt') ? undefined : json['creatorRepliedAt'],
    'createdAt': json['createdAt'],
    'mine': json['mine'],
  };
}

export function GetBuyerCreationResponseDataReviewsToJSON(value?: GetBuyerCreationResponseDataReviews | null): any {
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
    'buyerName': value.buyerName,
    'creatorReply': value.creatorReply,
    'creatorRepliedAt': value.creatorRepliedAt,
    'createdAt': value.createdAt,
    'mine': value.mine,
  };
}

