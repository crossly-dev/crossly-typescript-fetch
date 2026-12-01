import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerFeedbackItem {
  id: string;
  rating: number;
  createdAt: string;
  body?: string | null;
  revisedAt?: string | null;
  sellerReply?: string | null;
  sellerRepliedAt?: string | null;
  sellerName?: string | null;
  itemTitle?: string | null;
  ratingAsDescribed?: number | null;
  ratingCommunication?: number | null;
  ratingShipSpeed?: number | null;
  ratingShipCost?: number | null;
}

export function ListBuyerFeedbackItemFromJSON(json: any): ListBuyerFeedbackItem {
  return ListBuyerFeedbackItemFromJSONTyped(json, false);
}

export function ListBuyerFeedbackItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerFeedbackItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'rating': json['rating'],
    'createdAt': json['createdAt'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'revisedAt': !exists(json, 'revisedAt') ? undefined : json['revisedAt'],
    'sellerReply': !exists(json, 'sellerReply') ? undefined : json['sellerReply'],
    'sellerRepliedAt': !exists(json, 'sellerRepliedAt') ? undefined : json['sellerRepliedAt'],
    'sellerName': !exists(json, 'sellerName') ? undefined : json['sellerName'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'ratingAsDescribed': !exists(json, 'ratingAsDescribed') ? undefined : json['ratingAsDescribed'],
    'ratingCommunication': !exists(json, 'ratingCommunication') ? undefined : json['ratingCommunication'],
    'ratingShipSpeed': !exists(json, 'ratingShipSpeed') ? undefined : json['ratingShipSpeed'],
    'ratingShipCost': !exists(json, 'ratingShipCost') ? undefined : json['ratingShipCost'],
  };
}

export function ListBuyerFeedbackItemToJSON(value?: ListBuyerFeedbackItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'rating': value.rating,
    'createdAt': value.createdAt,
    'body': value.body,
    'revisedAt': value.revisedAt,
    'sellerReply': value.sellerReply,
    'sellerRepliedAt': value.sellerRepliedAt,
    'sellerName': value.sellerName,
    'itemTitle': value.itemTitle,
    'ratingAsDescribed': value.ratingAsDescribed,
    'ratingCommunication': value.ratingCommunication,
    'ratingShipSpeed': value.ratingShipSpeed,
    'ratingShipCost': value.ratingShipCost,
  };
}

