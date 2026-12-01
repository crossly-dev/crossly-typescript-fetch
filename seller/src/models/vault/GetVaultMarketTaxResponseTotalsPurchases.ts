import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxResponseTotalsPurchases {
  count: number;
  costCents: number;
}

export function GetVaultMarketTaxResponseTotalsPurchasesFromJSON(json: any): GetVaultMarketTaxResponseTotalsPurchases {
  return GetVaultMarketTaxResponseTotalsPurchasesFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponseTotalsPurchasesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseTotalsPurchases {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'costCents': json['costCents'],
  };
}

export function GetVaultMarketTaxResponseTotalsPurchasesToJSON(value?: GetVaultMarketTaxResponseTotalsPurchases | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'costCents': value.costCents,
  };
}

