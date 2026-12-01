import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerWishlistItemsItem {
  id: string;
  platformListingId: string;
  addedAt: Date;
  slug?: string | null;
  title?: string | null;
}

export function ListBuyerWishlistItemsItemFromJSON(json: any): ListBuyerWishlistItemsItem {
  return ListBuyerWishlistItemsItemFromJSONTyped(json, false);
}

export function ListBuyerWishlistItemsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWishlistItemsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platformListingId': json['platformListingId'],
    'addedAt': (new Date(json['addedAt'])),
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
  };
}

export function ListBuyerWishlistItemsItemToJSON(value?: ListBuyerWishlistItemsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platformListingId': value.platformListingId,
    'addedAt': (value.addedAt.toISOString()),
    'slug': value.slug,
    'title': value.title,
  };
}

