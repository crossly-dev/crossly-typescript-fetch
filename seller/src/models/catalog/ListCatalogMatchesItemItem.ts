import { exists, mapValues } from '../../runtime.ts';
export interface ListCatalogMatchesItemItem {
  title: string;
  imageUrl?: string | null;
  brand?: string | null;
  size?: string | null;
}

export function ListCatalogMatchesItemItemFromJSON(json: any): ListCatalogMatchesItemItem {
  return ListCatalogMatchesItemItemFromJSONTyped(json, false);
}

export function ListCatalogMatchesItemItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCatalogMatchesItemItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'size': !exists(json, 'size') ? undefined : json['size'],
  };
}

export function ListCatalogMatchesItemItemToJSON(value?: ListCatalogMatchesItemItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'imageUrl': value.imageUrl,
    'brand': value.brand,
    'size': value.size,
  };
}

