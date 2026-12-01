import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerActivityResponseDataMatchCatalog {
  skuId: string;
  name: string;
  brand?: string | null;
}

export function CreateBuyerActivityResponseDataMatchCatalogFromJSON(json: any): CreateBuyerActivityResponseDataMatchCatalog {
  return CreateBuyerActivityResponseDataMatchCatalogFromJSONTyped(json, false);
}

export function CreateBuyerActivityResponseDataMatchCatalogFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerActivityResponseDataMatchCatalog {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': json['skuId'],
    'name': json['name'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
  };
}

export function CreateBuyerActivityResponseDataMatchCatalogToJSON(value?: CreateBuyerActivityResponseDataMatchCatalog | null): any {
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

