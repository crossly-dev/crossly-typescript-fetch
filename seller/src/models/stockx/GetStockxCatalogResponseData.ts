import { exists, mapValues } from '../../runtime.ts';
export interface GetStockxCatalogResponseData {
  productId: string;
  title: string;
  brand?: string | null;
  styleId?: string | null;
  productType?: string | null;
  urlKey?: string | null;
  imageUrl?: string | null;
}

export function GetStockxCatalogResponseDataFromJSON(json: any): GetStockxCatalogResponseData {
  return GetStockxCatalogResponseDataFromJSONTyped(json, false);
}

export function GetStockxCatalogResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStockxCatalogResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'productId': json['productId'],
    'title': json['title'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'styleId': !exists(json, 'styleId') ? undefined : json['styleId'],
    'productType': !exists(json, 'productType') ? undefined : json['productType'],
    'urlKey': !exists(json, 'urlKey') ? undefined : json['urlKey'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function GetStockxCatalogResponseDataToJSON(value?: GetStockxCatalogResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'productId': value.productId,
    'title': value.title,
    'brand': value.brand,
    'styleId': value.styleId,
    'productType': value.productType,
    'urlKey': value.urlKey,
    'imageUrl': value.imageUrl,
  };
}

