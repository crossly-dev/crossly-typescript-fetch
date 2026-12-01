import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareResponseTotals {
  costCents: number;
  impliedValueCents: number;
}

export function GetBuyerVaultMarketShareResponseTotalsFromJSON(json: any): GetBuyerVaultMarketShareResponseTotals {
  return GetBuyerVaultMarketShareResponseTotalsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'costCents': json['costCents'],
    'impliedValueCents': json['impliedValueCents'],
  };
}

export function GetBuyerVaultMarketShareResponseTotalsToJSON(value?: GetBuyerVaultMarketShareResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'costCents': value.costCents,
    'impliedValueCents': value.impliedValueCents,
  };
}

