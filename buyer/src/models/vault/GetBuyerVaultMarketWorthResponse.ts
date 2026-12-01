import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketHistoryResponseNowMarks,
  GetBuyerVaultMarketHistoryResponseNowMarksFromJSON,
  GetBuyerVaultMarketHistoryResponseNowMarksFromJSONTyped,
  GetBuyerVaultMarketHistoryResponseNowMarksToJSON,
} from './GetBuyerVaultMarketHistoryResponseNowMarks.ts';
import {
  GetBuyerVaultMarketWorthResponseSellNow,
  GetBuyerVaultMarketWorthResponseSellNowFromJSON,
  GetBuyerVaultMarketWorthResponseSellNowFromJSONTyped,
  GetBuyerVaultMarketWorthResponseSellNowToJSON,
} from './GetBuyerVaultMarketWorthResponseSellNow.ts';
import {
  GetBuyerVaultMarketWorthResponseToday,
  GetBuyerVaultMarketWorthResponseTodayFromJSON,
  GetBuyerVaultMarketWorthResponseTodayFromJSONTyped,
  GetBuyerVaultMarketWorthResponseTodayToJSON,
} from './GetBuyerVaultMarketWorthResponseToday.ts';

export interface GetBuyerVaultMarketWorthResponse {
  asOf: string;
  valueCents: number;
  vaultCents: number;
  onLoanCents: number;
  positionsCents: number;
  units: number;
  unitsOnLoan: number;
  marks: GetBuyerVaultMarketHistoryResponseNowMarks;
  costCents: number;
  pnlCents: number;
  today: GetBuyerVaultMarketWorthResponseToday;
  sellNow: GetBuyerVaultMarketWorthResponseSellNow;
  note: string;
}

export function GetBuyerVaultMarketWorthResponseFromJSON(json: any): GetBuyerVaultMarketWorthResponse {
  return GetBuyerVaultMarketWorthResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketWorthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketWorthResponse {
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
    'marks': GetBuyerVaultMarketHistoryResponseNowMarksFromJSON(json['marks']),
    'costCents': json['costCents'],
    'pnlCents': json['pnlCents'],
    'today': GetBuyerVaultMarketWorthResponseTodayFromJSON(json['today']),
    'sellNow': GetBuyerVaultMarketWorthResponseSellNowFromJSON(json['sellNow']),
    'note': json['note'],
  };
}

export function GetBuyerVaultMarketWorthResponseToJSON(value?: GetBuyerVaultMarketWorthResponse | null): any {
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
    'marks': GetBuyerVaultMarketHistoryResponseNowMarksToJSON(value.marks),
    'costCents': value.costCents,
    'pnlCents': value.pnlCents,
    'today': GetBuyerVaultMarketWorthResponseTodayToJSON(value.today),
    'sellNow': GetBuyerVaultMarketWorthResponseSellNowToJSON(value.sellNow),
    'note': value.note,
  };
}

