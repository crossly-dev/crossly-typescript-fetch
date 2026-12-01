import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketBullionKeyResponseProducts {
  variantId: string;
  skuId: string;
  name: string;
  label?: string | null;
  imageUrl?: string | null;
  brand?: string | null;
  model?: string | null;
}

export function GetVaultMarketBullionKeyResponseProductsFromJSON(json: any): GetVaultMarketBullionKeyResponseProducts {
  return GetVaultMarketBullionKeyResponseProductsFromJSONTyped(json, false);
}

export function GetVaultMarketBullionKeyResponseProductsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionKeyResponseProducts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'variantId': json['variantId'],
    'skuId': json['skuId'],
    'name': json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'model': !exists(json, 'model') ? undefined : json['model'],
  };
}

export function GetVaultMarketBullionKeyResponseProductsToJSON(value?: GetVaultMarketBullionKeyResponseProducts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'variantId': value.variantId,
    'skuId': value.skuId,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'brand': value.brand,
    'model': value.model,
  };
}

