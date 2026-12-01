import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareMeResponseTotals {
  costCents: number;
  impliedValueCents: number;
}

export function GetVaultMarketShareMeResponseTotalsFromJSON(json: any): GetVaultMarketShareMeResponseTotals {
  return GetVaultMarketShareMeResponseTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketShareMeResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareMeResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'costCents': json['costCents'],
    'impliedValueCents': json['impliedValueCents'],
  };
}

export function GetVaultMarketShareMeResponseTotalsToJSON(value?: GetVaultMarketShareMeResponseTotals | null): any {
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

