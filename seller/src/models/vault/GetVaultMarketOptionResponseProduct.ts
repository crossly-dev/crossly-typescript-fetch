import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionResponseProduct {
  style: string;
  multiplier: number;
  quantity: string;
  minimumPremiumCents: number;
  quoting: string;
}

export function GetVaultMarketOptionResponseProductFromJSON(json: any): GetVaultMarketOptionResponseProduct {
  return GetVaultMarketOptionResponseProductFromJSONTyped(json, false);
}

export function GetVaultMarketOptionResponseProductFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionResponseProduct {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'style': json['style'],
    'multiplier': json['multiplier'],
    'quantity': json['quantity'],
    'minimumPremiumCents': json['minimumPremiumCents'],
    'quoting': json['quoting'],
  };
}

export function GetVaultMarketOptionResponseProductToJSON(value?: GetVaultMarketOptionResponseProduct | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'style': value.style,
    'multiplier': value.multiplier,
    'quantity': value.quantity,
    'minimumPremiumCents': value.minimumPremiumCents,
    'quoting': value.quoting,
  };
}

