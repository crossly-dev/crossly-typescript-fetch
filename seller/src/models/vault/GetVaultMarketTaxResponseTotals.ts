import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTaxResponseTotalsPurchases,
  GetVaultMarketTaxResponseTotalsPurchasesFromJSON,
  GetVaultMarketTaxResponseTotalsPurchasesFromJSONTyped,
  GetVaultMarketTaxResponseTotalsPurchasesToJSON,
} from './GetVaultMarketTaxResponseTotalsPurchases.ts';
import {
  GetVaultMarketTaxResponseTotalsSales,
  GetVaultMarketTaxResponseTotalsSalesFromJSON,
  GetVaultMarketTaxResponseTotalsSalesFromJSONTyped,
  GetVaultMarketTaxResponseTotalsSalesToJSON,
} from './GetVaultMarketTaxResponseTotalsSales.ts';

export interface GetVaultMarketTaxResponseTotals {
  purchases: GetVaultMarketTaxResponseTotalsPurchases;
  sales: GetVaultMarketTaxResponseTotalsSales;
  shortTermGainCents: number;
  longTermGainCents: number;
  incomeCents: number;
  positionsPnlCents: number;
}

export function GetVaultMarketTaxResponseTotalsFromJSON(json: any): GetVaultMarketTaxResponseTotals {
  return GetVaultMarketTaxResponseTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'purchases': GetVaultMarketTaxResponseTotalsPurchasesFromJSON(json['purchases']),
    'sales': GetVaultMarketTaxResponseTotalsSalesFromJSON(json['sales']),
    'shortTermGainCents': json['shortTermGainCents'],
    'longTermGainCents': json['longTermGainCents'],
    'incomeCents': json['incomeCents'],
    'positionsPnlCents': json['positionsPnlCents'],
  };
}

export function GetVaultMarketTaxResponseTotalsToJSON(value?: GetVaultMarketTaxResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'purchases': GetVaultMarketTaxResponseTotalsPurchasesToJSON(value.purchases),
    'sales': GetVaultMarketTaxResponseTotalsSalesToJSON(value.sales),
    'shortTermGainCents': value.shortTermGainCents,
    'longTermGainCents': value.longTermGainCents,
    'incomeCents': value.incomeCents,
    'positionsPnlCents': value.positionsPnlCents,
  };
}

