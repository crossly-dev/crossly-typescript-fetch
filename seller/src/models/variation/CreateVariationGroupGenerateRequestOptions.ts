import { exists, mapValues } from '../../runtime.ts';
export interface CreateVariationGroupGenerateRequestOptions {
  value: string;
  price?: number | null;
  quantity?: number | null;
  sku?: string | null;
}

export function CreateVariationGroupGenerateRequestOptionsFromJSON(json: any): CreateVariationGroupGenerateRequestOptions {
  return CreateVariationGroupGenerateRequestOptionsFromJSONTyped(json, false);
}

export function CreateVariationGroupGenerateRequestOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateRequestOptions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
  };
}

export function CreateVariationGroupGenerateRequestOptionsToJSON(value?: CreateVariationGroupGenerateRequestOptions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'price': value.price,
    'quantity': value.quantity,
    'sku': value.sku,
  };
}

