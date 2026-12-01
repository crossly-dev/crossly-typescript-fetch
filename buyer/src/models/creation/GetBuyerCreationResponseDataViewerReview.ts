import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCreationResponseDataViewerReview {
  id: string;
  rating: number;
  body?: string | null;
  buyerName?: string | null;
  creatorReply?: string | null;
  creatorRepliedAt?: string | null;
  createdAt: string;
  mine: boolean;
}

export function GetBuyerCreationResponseDataViewerReviewFromJSON(json: any): GetBuyerCreationResponseDataViewerReview {
  return GetBuyerCreationResponseDataViewerReviewFromJSONTyped(json, false);
}

export function GetBuyerCreationResponseDataViewerReviewFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponseDataViewerReview {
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

export function GetBuyerCreationResponseDataViewerReviewToJSON(value?: GetBuyerCreationResponseDataViewerReview | null): any {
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

