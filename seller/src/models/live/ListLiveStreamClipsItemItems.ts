import { exists, mapValues } from '../../runtime.ts';
export interface ListLiveStreamClipsItemItems {
  platformListingId: string;
  slug?: string | null;
  title?: string | null;
  imageUrl?: string | null;
}

export function ListLiveStreamClipsItemItemsFromJSON(json: any): ListLiveStreamClipsItemItems {
  return ListLiveStreamClipsItemItemsFromJSONTyped(json, false);
}

export function ListLiveStreamClipsItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveStreamClipsItemItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function ListLiveStreamClipsItemItemsToJSON(value?: ListLiveStreamClipsItemItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'slug': value.slug,
    'title': value.title,
    'imageUrl': value.imageUrl,
  };
}

