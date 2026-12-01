import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTaxOptionResponseDisposals,
  GetVaultMarketTaxOptionResponseDisposalsFromJSON,
  GetVaultMarketTaxOptionResponseDisposalsFromJSONTyped,
  GetVaultMarketTaxOptionResponseDisposalsToJSON,
} from './GetVaultMarketTaxOptionResponseDisposals.ts';
import {
  GetVaultMarketTaxOptionResponseOpenAtYearEnd,
  GetVaultMarketTaxOptionResponseOpenAtYearEndFromJSON,
  GetVaultMarketTaxOptionResponseOpenAtYearEndFromJSONTyped,
  GetVaultMarketTaxOptionResponseOpenAtYearEndToJSON,
} from './GetVaultMarketTaxOptionResponseOpenAtYearEnd.ts';
import {
  GetVaultMarketTaxOptionResponseTotals,
  GetVaultMarketTaxOptionResponseTotalsFromJSON,
  GetVaultMarketTaxOptionResponseTotalsFromJSONTyped,
  GetVaultMarketTaxOptionResponseTotalsToJSON,
} from './GetVaultMarketTaxOptionResponseTotals.ts';

/**
 * Round 13 fractional options: FIFO disposals, each flagged as a possible Section 1256 contract (options-syn-tax.ts).
 */
export interface GetVaultMarketTaxResponseOptions {
  disposals: Array<GetVaultMarketTaxOptionResponseDisposals>;
  totals: GetVaultMarketTaxOptionResponseTotals;
  openAtYearEnd: Array<GetVaultMarketTaxOptionResponseOpenAtYearEnd>;
  note: string;
}

export function GetVaultMarketTaxResponseOptionsFromJSON(json: any): GetVaultMarketTaxResponseOptions {
  return GetVaultMarketTaxResponseOptionsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponseOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseOptions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'disposals': ((json['disposals'] as Array<any>).map(GetVaultMarketTaxOptionResponseDisposalsFromJSON)),
    'totals': GetVaultMarketTaxOptionResponseTotalsFromJSON(json['totals']),
    'openAtYearEnd': ((json['openAtYearEnd'] as Array<any>).map(GetVaultMarketTaxOptionResponseOpenAtYearEndFromJSON)),
    'note': json['note'],
  };
}

export function GetVaultMarketTaxResponseOptionsToJSON(value?: GetVaultMarketTaxResponseOptions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'disposals': ((value.disposals as Array<any>).map(GetVaultMarketTaxOptionResponseDisposalsToJSON)),
    'totals': GetVaultMarketTaxOptionResponseTotalsToJSON(value.totals),
    'openAtYearEnd': ((value.openAtYearEnd as Array<any>).map(GetVaultMarketTaxOptionResponseOpenAtYearEndToJSON)),
    'note': value.note,
  };
}

