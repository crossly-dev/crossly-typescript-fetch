import { exists, mapValues } from '../../runtime.ts';
export interface UpdateLiveStreamLineupItem {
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

export function UpdateLiveStreamLineupItemFromJSON(json: any): UpdateLiveStreamLineupItem {
  return UpdateLiveStreamLineupItemFromJSONTyped(json, false);
}

export function UpdateLiveStreamLineupItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamLineupItem {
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

export function UpdateLiveStreamLineupItemToJSON(value?: UpdateLiveStreamLineupItem | null): any {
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

