import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketHistoryResponseNowMarks,
  GetBuyerVaultMarketHistoryResponseNowMarksFromJSON,
  GetBuyerVaultMarketHistoryResponseNowMarksFromJSONTyped,
  GetBuyerVaultMarketHistoryResponseNowMarksToJSON,
} from './GetBuyerVaultMarketHistoryResponseNowMarks.ts';

export interface GetBuyerVaultMarketHistoryResponseNow {
  at: string;
  marks: GetBuyerVaultMarketHistoryResponseNowMarks;
  vaultCents: number;
  onLoanCents: number;
  positionsCents: number;
  totalCents: number;
  units: number;
  unitsOnLoan: number;
}

export function GetBuyerVaultMarketHistoryResponseNowFromJSON(json: any): GetBuyerVaultMarketHistoryResponseNow {
  return GetBuyerVaultMarketHistoryResponseNowFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketHistoryResponseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketHistoryResponseNow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'marks': GetBuyerVaultMarketHistoryResponseNowMarksFromJSON(json['marks']),
    'vaultCents': json['vaultCents'],
    'onLoanCents': json['onLoanCents'],
    'positionsCents': json['positionsCents'],
    'totalCents': json['totalCents'],
    'units': json['units'],
    'unitsOnLoan': json['unitsOnLoan'],
  };
}

export function GetBuyerVaultMarketHistoryResponseNowToJSON(value?: GetBuyerVaultMarketHistoryResponseNow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'marks': GetBuyerVaultMarketHistoryResponseNowMarksToJSON(value.marks),
    'vaultCents': value.vaultCents,
    'onLoanCents': value.onLoanCents,
    'positionsCents': value.positionsCents,
    'totalCents': value.totalCents,
    'units': value.units,
    'unitsOnLoan': value.unitsOnLoan,
  };
}

