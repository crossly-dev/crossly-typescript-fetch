import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTaxOptionResponseTotalsSection1256,
  GetVaultMarketTaxOptionResponseTotalsSection1256FromJSON,
  GetVaultMarketTaxOptionResponseTotalsSection1256FromJSONTyped,
  GetVaultMarketTaxOptionResponseTotalsSection1256ToJSON,
} from './GetVaultMarketTaxOptionResponseTotalsSection1256.ts';

export interface GetVaultMarketTaxOptionResponseTotals {
  gainCents: number;
  shortTermCents: number;
  longTermCents: number;
  section1256: GetVaultMarketTaxOptionResponseTotalsSection1256;
}

export function GetVaultMarketTaxOptionResponseTotalsFromJSON(json: any): GetVaultMarketTaxOptionResponseTotals {
  return GetVaultMarketTaxOptionResponseTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxOptionResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxOptionResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gainCents': json['gainCents'],
    'shortTermCents': json['shortTermCents'],
    'longTermCents': json['longTermCents'],
    'section1256': GetVaultMarketTaxOptionResponseTotalsSection1256FromJSON(json['section1256']),
  };
}

export function GetVaultMarketTaxOptionResponseTotalsToJSON(value?: GetVaultMarketTaxOptionResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gainCents': value.gainCents,
    'shortTermCents': value.shortTermCents,
    'longTermCents': value.longTermCents,
    'section1256': GetVaultMarketTaxOptionResponseTotalsSection1256ToJSON(value.section1256),
  };
}

