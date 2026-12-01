import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxResponseSharesTotals {
  proceedsCents: number;
  knownGainCents: number;
  shortGainCents: number;
  longGainCents: number;
  unknownBasisCount: number;
}

export function GetVaultMarketTaxResponseSharesTotalsFromJSON(json: any): GetVaultMarketTaxResponseSharesTotals {
  return GetVaultMarketTaxResponseSharesTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponseSharesTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseSharesTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'proceedsCents': json['proceedsCents'],
    'knownGainCents': json['knownGainCents'],
    'shortGainCents': json['shortGainCents'],
    'longGainCents': json['longGainCents'],
    'unknownBasisCount': json['unknownBasisCount'],
  };
}

export function GetVaultMarketTaxResponseSharesTotalsToJSON(value?: GetVaultMarketTaxResponseSharesTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'proceedsCents': value.proceedsCents,
    'knownGainCents': value.knownGainCents,
    'shortGainCents': value.shortGainCents,
    'longGainCents': value.longGainCents,
    'unknownBasisCount': value.unknownBasisCount,
  };
}

