import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxOptionResponseTotalsSection1256 {
  longTermCents: number;
  shortTermCents: number;
}

export function GetVaultMarketTaxOptionResponseTotalsSection1256FromJSON(json: any): GetVaultMarketTaxOptionResponseTotalsSection1256 {
  return GetVaultMarketTaxOptionResponseTotalsSection1256FromJSONTyped(json, false);
}

export function GetVaultMarketTaxOptionResponseTotalsSection1256FromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxOptionResponseTotalsSection1256 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'longTermCents': json['longTermCents'],
    'shortTermCents': json['shortTermCents'],
  };
}

export function GetVaultMarketTaxOptionResponseTotalsSection1256ToJSON(value?: GetVaultMarketTaxOptionResponseTotalsSection1256 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'longTermCents': value.longTermCents,
    'shortTermCents': value.shortTermCents,
  };
}

