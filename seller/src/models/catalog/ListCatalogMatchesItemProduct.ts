import { exists, mapValues } from '../../runtime.ts';
export interface ListCatalogMatchesItemProduct {
  id: string;
  name: string;
  brand?: string | null;
  imageUrl?: string | null;
  categorySlug?: string | null;
  styleCode?: string | null;
}

export function ListCatalogMatchesItemProductFromJSON(json: any): ListCatalogMatchesItemProduct {
  return ListCatalogMatchesItemProductFromJSONTyped(json, false);
}

export function ListCatalogMatchesItemProductFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCatalogMatchesItemProduct {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'styleCode': !exists(json, 'styleCode') ? undefined : json['styleCode'],
  };
}

export function ListCatalogMatchesItemProductToJSON(value?: ListCatalogMatchesItemProduct | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'brand': value.brand,
    'imageUrl': value.imageUrl,
    'categorySlug': value.categorySlug,
    'styleCode': value.styleCode,
  };
}

