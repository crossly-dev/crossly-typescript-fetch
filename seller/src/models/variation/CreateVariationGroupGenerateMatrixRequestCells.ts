import { exists, mapValues } from '../../runtime.ts';
export interface CreateVariationGroupGenerateMatrixRequestCells {
  options: { [key: string]: any; };
  listingId?: string | null;
  price?: number | null;
  quantity?: number | null;
  sku?: string | null;
}

export function CreateVariationGroupGenerateMatrixRequestCellsFromJSON(json: any): CreateVariationGroupGenerateMatrixRequestCells {
  return CreateVariationGroupGenerateMatrixRequestCellsFromJSONTyped(json, false);
}

export function CreateVariationGroupGenerateMatrixRequestCellsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateMatrixRequestCells {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'options': json['options'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
  };
}

export function CreateVariationGroupGenerateMatrixRequestCellsToJSON(value?: CreateVariationGroupGenerateMatrixRequestCells | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'options': value.options,
    'listingId': value.listingId,
    'price': value.price,
    'quantity': value.quantity,
    'sku': value.sku,
  };
}

