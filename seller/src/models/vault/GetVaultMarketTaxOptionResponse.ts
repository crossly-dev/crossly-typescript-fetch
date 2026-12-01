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

export interface GetVaultMarketTaxOptionResponse {
  disposals: Array<GetVaultMarketTaxOptionResponseDisposals>;
  totals: GetVaultMarketTaxOptionResponseTotals;
  openAtYearEnd: Array<GetVaultMarketTaxOptionResponseOpenAtYearEnd>;
  note: string;
  year: number;
  product: string;
}

export function GetVaultMarketTaxOptionResponseFromJSON(json: any): GetVaultMarketTaxOptionResponse {
  return GetVaultMarketTaxOptionResponseFromJSONTyped(json, false);
}

export function GetVaultMarketTaxOptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxOptionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'disposals': ((json['disposals'] as Array<any>).map(GetVaultMarketTaxOptionResponseDisposalsFromJSON)),
    'totals': GetVaultMarketTaxOptionResponseTotalsFromJSON(json['totals']),
    'openAtYearEnd': ((json['openAtYearEnd'] as Array<any>).map(GetVaultMarketTaxOptionResponseOpenAtYearEndFromJSON)),
    'note': json['note'],
    'year': json['year'],
    'product': json['product'],
  };
}

export function GetVaultMarketTaxOptionResponseToJSON(value?: GetVaultMarketTaxOptionResponse | null): any {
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
    'year': value.year,
    'product': value.product,
  };
}

