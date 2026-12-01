import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPartnerMeResponsePartnershipTotals {
  unitsBroughtIn: number;
  firstSales: number;
  accruedCents: number;
  paidCents: number;
}

export function GetVaultMarketPartnerMeResponsePartnershipTotalsFromJSON(json: any): GetVaultMarketPartnerMeResponsePartnershipTotals {
  return GetVaultMarketPartnerMeResponsePartnershipTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketPartnerMeResponsePartnershipTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPartnerMeResponsePartnershipTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unitsBroughtIn': json['unitsBroughtIn'],
    'firstSales': json['firstSales'],
    'accruedCents': json['accruedCents'],
    'paidCents': json['paidCents'],
  };
}

export function GetVaultMarketPartnerMeResponsePartnershipTotalsToJSON(value?: GetVaultMarketPartnerMeResponsePartnershipTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unitsBroughtIn': value.unitsBroughtIn,
    'firstSales': value.firstSales,
    'accruedCents': value.accruedCents,
    'paidCents': value.paidCents,
  };
}

