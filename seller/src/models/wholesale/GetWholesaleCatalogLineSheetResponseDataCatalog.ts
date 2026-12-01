import { exists, mapValues } from '../../runtime.ts';
export interface GetWholesaleCatalogLineSheetResponseDataCatalog {
  id: string;
  name: string;
  description?: string | null;
  coverImageUrl?: string | null;
  minOrderCents?: number | null;
}

export function GetWholesaleCatalogLineSheetResponseDataCatalogFromJSON(json: any): GetWholesaleCatalogLineSheetResponseDataCatalog {
  return GetWholesaleCatalogLineSheetResponseDataCatalogFromJSONTyped(json, false);
}

export function GetWholesaleCatalogLineSheetResponseDataCatalogFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogLineSheetResponseDataCatalog {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'minOrderCents': !exists(json, 'minOrderCents') ? undefined : json['minOrderCents'],
  };
}

export function GetWholesaleCatalogLineSheetResponseDataCatalogToJSON(value?: GetWholesaleCatalogLineSheetResponseDataCatalog | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'minOrderCents': value.minOrderCents,
  };
}

