import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketMmLpResponseKey {
  variantId: string;
  condition: string;
  gradeKey?: string | null;
}

export function CreateVaultMarketMmLpResponseKeyFromJSON(json: any): CreateVaultMarketMmLpResponseKey {
  return CreateVaultMarketMmLpResponseKeyFromJSONTyped(json, false);
}

export function CreateVaultMarketMmLpResponseKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketMmLpResponseKey {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'variantId': json['variantId'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
  };
}

export function CreateVaultMarketMmLpResponseKeyToJSON(value?: CreateVaultMarketMmLpResponseKey | null): any {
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

