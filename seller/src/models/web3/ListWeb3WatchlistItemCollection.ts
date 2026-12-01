import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3WatchlistItemCollection {
  name?: string | null;
  slug?: string | null;
}

export function ListWeb3WatchlistItemCollectionFromJSON(json: any): ListWeb3WatchlistItemCollection {
  return ListWeb3WatchlistItemCollectionFromJSONTyped(json, false);
}

export function ListWeb3WatchlistItemCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3WatchlistItemCollection {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
  };
}

export function ListWeb3WatchlistItemCollectionToJSON(value?: ListWeb3WatchlistItemCollection | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'slug': value.slug,
  };
}

