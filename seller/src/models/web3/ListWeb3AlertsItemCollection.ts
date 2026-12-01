import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3AlertsItemCollection {
  name?: string | null;
  slug?: string | null;
  imageUrl?: string | null;
}

export function ListWeb3AlertsItemCollectionFromJSON(json: any): ListWeb3AlertsItemCollection {
  return ListWeb3AlertsItemCollectionFromJSONTyped(json, false);
}

export function ListWeb3AlertsItemCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3AlertsItemCollection {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function ListWeb3AlertsItemCollectionToJSON(value?: ListWeb3AlertsItemCollection | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'slug': value.slug,
    'imageUrl': value.imageUrl,
  };
}

