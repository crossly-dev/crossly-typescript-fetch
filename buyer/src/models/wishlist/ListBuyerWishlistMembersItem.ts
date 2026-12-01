import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerWishlistMembersItem {
  userId: string;
  name: string;
  joinedAt: string;
}

export function ListBuyerWishlistMembersItemFromJSON(json: any): ListBuyerWishlistMembersItem {
  return ListBuyerWishlistMembersItemFromJSONTyped(json, false);
}

export function ListBuyerWishlistMembersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWishlistMembersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'joinedAt': json['joinedAt'],
  };
}

export function ListBuyerWishlistMembersItemToJSON(value?: ListBuyerWishlistMembersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'joinedAt': value.joinedAt,
  };
}

