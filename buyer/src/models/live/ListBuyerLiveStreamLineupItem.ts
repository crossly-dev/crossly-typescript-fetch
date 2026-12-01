import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerLiveStreamLineupItem {
  platformListingId: string;
  position: number;
  slug?: string | null;
  title?: string | null;
  priceCents: number;
  imageUrl?: string | null;
  available: boolean;
  pinned: boolean;
  fromVault: boolean;
}

export function ListBuyerLiveStreamLineupItemFromJSON(json: any): ListBuyerLiveStreamLineupItem {
  return ListBuyerLiveStreamLineupItemFromJSONTyped(json, false);
}

export function ListBuyerLiveStreamLineupItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLiveStreamLineupItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'position': json['position'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'priceCents': json['priceCents'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'available': json['available'],
    'pinned': json['pinned'],
    'fromVault': json['fromVault'],
  };
}

export function ListBuyerLiveStreamLineupItemToJSON(value?: ListBuyerLiveStreamLineupItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'position': value.position,
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'imageUrl': value.imageUrl,
    'available': value.available,
    'pinned': value.pinned,
    'fromVault': value.fromVault,
  };
}

