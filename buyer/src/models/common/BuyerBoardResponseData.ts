import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerBoardResponseDataItems,
  BuyerBoardResponseDataItemsFromJSON,
  BuyerBoardResponseDataItemsFromJSONTyped,
  BuyerBoardResponseDataItemsToJSON,
} from './BuyerBoardResponseDataItems.ts';

export interface BuyerBoardResponseData {
  id: string;
  title: string;
  description?: string | null;
  isPublic: boolean;
  shareToken?: string | null;
  coverUrl?: string | null;
  ownerName: string;
  mine: boolean;
  items: Array<BuyerBoardResponseDataItems>;
  updatedAt: string;
}

export function BuyerBoardResponseDataFromJSON(json: any): BuyerBoardResponseData {
  return BuyerBoardResponseDataFromJSONTyped(json, false);
}

export function BuyerBoardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerBoardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'isPublic': json['isPublic'],
    'shareToken': !exists(json, 'shareToken') ? undefined : json['shareToken'],
    'coverUrl': !exists(json, 'coverUrl') ? undefined : json['coverUrl'],
    'ownerName': json['ownerName'],
    'mine': json['mine'],
    'items': ((json['items'] as Array<any>).map(BuyerBoardResponseDataItemsFromJSON)),
    'updatedAt': json['updatedAt'],
  };
}

export function BuyerBoardResponseDataToJSON(value?: BuyerBoardResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'description': value.description,
    'isPublic': value.isPublic,
    'shareToken': value.shareToken,
    'coverUrl': value.coverUrl,
    'ownerName': value.ownerName,
    'mine': value.mine,
    'items': ((value.items as Array<any>).map(BuyerBoardResponseDataItemsToJSON)),
    'updatedAt': value.updatedAt,
  };
}

