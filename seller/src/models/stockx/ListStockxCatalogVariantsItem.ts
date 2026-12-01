import { exists, mapValues } from '../../runtime.ts';
export interface ListStockxCatalogVariantsItem {
  variantId: string;
  /**
   * The size as StockX names it ("10", "M", "One Size").
   */
  size: string;
  gtins: Array<string>;
}

export function ListStockxCatalogVariantsItemFromJSON(json: any): ListStockxCatalogVariantsItem {
  return ListStockxCatalogVariantsItemFromJSONTyped(json, false);
}

export function ListStockxCatalogVariantsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStockxCatalogVariantsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'variantId': json['variantId'],
    'size': json['size'],
    'gtins': json['gtins'],
  };
}

export function ListStockxCatalogVariantsItemToJSON(value?: ListStockxCatalogVariantsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'variantId': value.variantId,
    'size': value.size,
    'gtins': value.gtins,
  };
}

