import { exists, mapValues } from '../../runtime.ts';
export interface GetCatalogLookupResponseDataOffersCatalog {
  skuId: string;
  name: string;
  brand?: string | null;
}

export function GetCatalogLookupResponseDataOffersCatalogFromJSON(json: any): GetCatalogLookupResponseDataOffersCatalog {
  return GetCatalogLookupResponseDataOffersCatalogFromJSONTyped(json, false);
}

export function GetCatalogLookupResponseDataOffersCatalogFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCatalogLookupResponseDataOffersCatalog {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': json['skuId'],
    'name': json['name'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
  };
}

export function GetCatalogLookupResponseDataOffersCatalogToJSON(value?: GetCatalogLookupResponseDataOffersCatalog | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'skuId': value.skuId,
    'name': value.name,
    'brand': value.brand,
  };
}

