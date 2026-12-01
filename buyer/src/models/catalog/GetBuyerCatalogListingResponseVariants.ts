import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingResponseVariants {
  id: string;
  name: string;
  attributes: { [key: string]: any; };
  sku?: string | null;
  /**
   * What one unit costs now (the sale price when one runs).
   */
  priceCents: number;
  /**
   * The option's list price, for a struck-through "was".
   */
  listPriceCents: number;
  imageUrl?: string | null;
  quantityAvailable: number;
  available: boolean;
}

export function GetBuyerCatalogListingResponseVariantsFromJSON(json: any): GetBuyerCatalogListingResponseVariants {
  return GetBuyerCatalogListingResponseVariantsFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingResponseVariantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingResponseVariants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'attributes': json['attributes'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'priceCents': json['priceCents'],
    'listPriceCents': json['listPriceCents'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'quantityAvailable': json['quantityAvailable'],
    'available': json['available'],
  };
}

export function GetBuyerCatalogListingResponseVariantsToJSON(value?: GetBuyerCatalogListingResponseVariants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'attributes': value.attributes,
    'sku': value.sku,
    'priceCents': value.priceCents,
    'listPriceCents': value.listPriceCents,
    'imageUrl': value.imageUrl,
    'quantityAvailable': value.quantityAvailable,
    'available': value.available,
  };
}

