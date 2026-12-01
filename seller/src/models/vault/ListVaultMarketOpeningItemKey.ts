import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOpeningItemKey {
  variantId: string;
  condition: string;
  gradeKey?: string | null;
}

export function ListVaultMarketOpeningItemKeyFromJSON(json: any): ListVaultMarketOpeningItemKey {
  return ListVaultMarketOpeningItemKeyFromJSONTyped(json, false);
}

export function ListVaultMarketOpeningItemKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningItemKey {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'variantId': json['variantId'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
  };
}

export function ListVaultMarketOpeningItemKeyToJSON(value?: ListVaultMarketOpeningItemKey | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'variantId': value.variantId,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
  };
}

