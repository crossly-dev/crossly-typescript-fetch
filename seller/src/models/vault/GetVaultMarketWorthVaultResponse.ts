import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPortfolioHistoryResponseNowMarks,
  GetVaultMarketPortfolioHistoryResponseNowMarksFromJSON,
  GetVaultMarketPortfolioHistoryResponseNowMarksFromJSONTyped,
  GetVaultMarketPortfolioHistoryResponseNowMarksToJSON,
} from './GetVaultMarketPortfolioHistoryResponseNowMarks.ts';
import {
  GetVaultMarketWorthVaultResponseSellNow,
  GetVaultMarketWorthVaultResponseSellNowFromJSON,
  GetVaultMarketWorthVaultResponseSellNowFromJSONTyped,
  GetVaultMarketWorthVaultResponseSellNowToJSON,
} from './GetVaultMarketWorthVaultResponseSellNow.ts';
import {
  GetVaultMarketWorthVaultResponseToday,
  GetVaultMarketWorthVaultResponseTodayFromJSON,
  GetVaultMarketWorthVaultResponseTodayFromJSONTyped,
  GetVaultMarketWorthVaultResponseTodayToJSON,
} from './GetVaultMarketWorthVaultResponseToday.ts';

export interface GetVaultMarketWorthVaultResponse {
  asOf: string;
  valueCents: number;
  vaultCents: number;
  onLoanCents: number;
  positionsCents: number;
  units: number;
  unitsOnLoan: number;
  marks: GetVaultMarketPortfolioHistoryResponseNowMarks;
  costCents: number;
  pnlCents: number;
  today: GetVaultMarketWorthVaultResponseToday;
  sellNow: GetVaultMarketWorthVaultResponseSellNow;
  note: string;
}

export function GetVaultMarketWorthVaultResponseFromJSON(json: any): GetVaultMarketWorthVaultResponse {
  return GetVaultMarketWorthVaultResponseFromJSONTyped(json, false);
}

export function GetVaultMarketWorthVaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthVaultResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'asOf': json['asOf'],
    'valueCents': json['valueCents'],
    'vaultCents': json['vaultCents'],
    'onLoanCents': json['onLoanCents'],
    'positionsCents': json['positionsCents'],
    'units': json['units'],
    'unitsOnLoan': json['unitsOnLoan'],
    'marks': GetVaultMarketPortfolioHistoryResponseNowMarksFromJSON(json['marks']),
    'costCents': json['costCents'],
    'pnlCents': json['pnlCents'],
    'today': GetVaultMarketWorthVaultResponseTodayFromJSON(json['today']),
    'sellNow': GetVaultMarketWorthVaultResponseSellNowFromJSON(json['sellNow']),
    'note': json['note'],
  };
}

export function GetVaultMarketWorthVaultResponseToJSON(value?: GetVaultMarketWorthVaultResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'asOf': value.asOf,
    'valueCents': value.valueCents,
    'vaultCents': value.vaultCents,
    'onLoanCents': value.onLoanCents,
    'positionsCents': value.positionsCents,
    'units': value.units,
    'unitsOnLoan': value.unitsOnLoan,
    'marks': GetVaultMarketPortfolioHistoryResponseNowMarksToJSON(value.marks),
    'costCents': value.costCents,
    'pnlCents': value.pnlCents,
    'today': GetVaultMarketWorthVaultResponseTodayToJSON(value.today),
    'sellNow': GetVaultMarketWorthVaultResponseSellNowToJSON(value.sellNow),
    'note': value.note,
  };
}

