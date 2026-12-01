import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorCreationReviewsItem {
  id: string;
  rating: number;
  body?: string | null;
  buyerName?: string | null;
  creatorReply?: string | null;
  creatorRepliedAt?: string | null;
  hidden: boolean;
  reported: boolean;
  createdAt: string;
}

export function ListCreatorCreationReviewsItemFromJSON(json: any): ListCreatorCreationReviewsItem {
  return ListCreatorCreationReviewsItemFromJSONTyped(json, false);
}

export function ListCreatorCreationReviewsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCreationReviewsItem {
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
    'hidden': json['hidden'],
    'reported': json['reported'],
    'createdAt': json['createdAt'],
  };
}

export function ListCreatorCreationReviewsItemToJSON(value?: ListCreatorCreationReviewsItem | null): any {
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
    'hidden': value.hidden,
    'reported': value.reported,
    'createdAt': value.createdAt,
  };
}

