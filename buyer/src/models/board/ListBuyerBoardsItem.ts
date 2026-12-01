import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerBoardsItem {
  id: string;
  title: string;
  isPublic: boolean;
  shareToken: string;
  coverUrl?: string | null;
  itemCount: number;
  updatedAt: string;
}

export function ListBuyerBoardsItemFromJSON(json: any): ListBuyerBoardsItem {
  return ListBuyerBoardsItemFromJSONTyped(json, false);
}

export function ListBuyerBoardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerBoardsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'isPublic': json['isPublic'],
    'shareToken': json['shareToken'],
    'coverUrl': !exists(json, 'coverUrl') ? undefined : json['coverUrl'],
    'itemCount': json['itemCount'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListBuyerBoardsItemToJSON(value?: ListBuyerBoardsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'isPublic': value.isPublic,
    'shareToken': value.shareToken,
    'coverUrl': value.coverUrl,
    'itemCount': value.itemCount,
    'updatedAt': value.updatedAt,
  };
}

