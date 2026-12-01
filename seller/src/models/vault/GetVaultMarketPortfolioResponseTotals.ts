import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPortfolioHistoryResponseNowMarks,
  GetVaultMarketPortfolioHistoryResponseNowMarksFromJSON,
  GetVaultMarketPortfolioHistoryResponseNowMarksFromJSONTyped,
  GetVaultMarketPortfolioHistoryResponseNowMarksToJSON,
} from './GetVaultMarketPortfolioHistoryResponseNowMarks.ts';

export interface GetVaultMarketPortfolioResponseTotals {
  valueCents: number;
  costCents: number;
  pnlCents: number;
  units: number;
  unitsOnLoan: number;
  marks: GetVaultMarketPortfolioHistoryResponseNowMarks;
}

export function GetVaultMarketPortfolioResponseTotalsFromJSON(json: any): GetVaultMarketPortfolioResponseTotals {
  return GetVaultMarketPortfolioResponseTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketPortfolioResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'valueCents': json['valueCents'],
    'costCents': json['costCents'],
    'pnlCents': json['pnlCents'],
    'units': json['units'],
    'unitsOnLoan': json['unitsOnLoan'],
    'marks': GetVaultMarketPortfolioHistoryResponseNowMarksFromJSON(json['marks']),
  };
}

export function GetVaultMarketPortfolioResponseTotalsToJSON(value?: GetVaultMarketPortfolioResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'valueCents': value.valueCents,
    'costCents': value.costCents,
    'pnlCents': value.pnlCents,
    'units': value.units,
    'unitsOnLoan': value.unitsOnLoan,
    'marks': GetVaultMarketPortfolioHistoryResponseNowMarksToJSON(value.marks),
  };
}

