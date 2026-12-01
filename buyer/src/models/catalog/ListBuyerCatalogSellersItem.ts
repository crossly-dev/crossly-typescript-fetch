import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerCatalogSellersItem {
  username: string;
  displayName: string;
  isVerified: boolean;
  activeListings: number;
  totalItemsSold: number;
  avatarUrl?: string | null;
}

export function ListBuyerCatalogSellersItemFromJSON(json: any): ListBuyerCatalogSellersItem {
  return ListBuyerCatalogSellersItemFromJSONTyped(json, false);
}

export function ListBuyerCatalogSellersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogSellersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': json['username'],
    'displayName': json['displayName'],
    'isVerified': json['isVerified'],
    'activeListings': json['activeListings'],
    'totalItemsSold': json['totalItemsSold'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
  };
}

export function ListBuyerCatalogSellersItemToJSON(value?: ListBuyerCatalogSellersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'username': value.username,
    'displayName': value.displayName,
    'isVerified': value.isVerified,
    'activeListings': value.activeListings,
    'totalItemsSold': value.totalItemsSold,
    'avatarUrl': value.avatarUrl,
  };
}

