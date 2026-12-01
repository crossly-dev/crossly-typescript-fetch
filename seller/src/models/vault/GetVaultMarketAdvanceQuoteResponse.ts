import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketAdvanceQuoteResponseSale,
  GetVaultMarketAdvanceQuoteResponseSaleFromJSON,
  GetVaultMarketAdvanceQuoteResponseSaleFromJSONTyped,
  GetVaultMarketAdvanceQuoteResponseSaleToJSON,
} from './GetVaultMarketAdvanceQuoteResponseSale.ts';
import {
  GetVaultMarketAdvanceQuoteResponseUnit,
  GetVaultMarketAdvanceQuoteResponseUnitFromJSON,
  GetVaultMarketAdvanceQuoteResponseUnitFromJSONTyped,
  GetVaultMarketAdvanceQuoteResponseUnitToJSON,
} from './GetVaultMarketAdvanceQuoteResponseUnit.ts';
import {
  ListVaultMarketGradeToVaultItemGatesGradingRuns,
  ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON,
  ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSONTyped,
  ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON,
} from './ListVaultMarketGradeToVaultItemGatesGradingRuns.ts';

export interface GetVaultMarketAdvanceQuoteResponse {
  poolAprBps?: number | null;
  member: boolean;
  memberDiscountBps: number;
  aprBps?: number | null;
  poolRoomCents: number;
  minCents: number;
  gate: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  unit: GetVaultMarketAdvanceQuoteResponseUnit;
  sale?: GetVaultMarketAdvanceQuoteResponseSale | null;
  maxCents: number;
  availableCents: number;
  freeDays: number;
}

export function GetVaultMarketAdvanceQuoteResponseFromJSON(json: any): GetVaultMarketAdvanceQuoteResponse {
  return GetVaultMarketAdvanceQuoteResponseFromJSONTyped(json, false);
}

export function GetVaultMarketAdvanceQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAdvanceQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'poolAprBps': !exists(json, 'poolAprBps') ? undefined : json['poolAprBps'],
    'member': json['member'],
    'memberDiscountBps': json['memberDiscountBps'],
    'aprBps': !exists(json, 'aprBps') ? undefined : json['aprBps'],
    'poolRoomCents': json['poolRoomCents'],
    'minCents': json['minCents'],
    'gate': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['gate']),
    'unit': GetVaultMarketAdvanceQuoteResponseUnitFromJSON(json['unit']),
    'sale': !exists(json, 'sale') ? undefined : GetVaultMarketAdvanceQuoteResponseSaleFromJSON(json['sale']),
    'maxCents': json['maxCents'],
    'availableCents': json['availableCents'],
    'freeDays': json['freeDays'],
  };
}

export function GetVaultMarketAdvanceQuoteResponseToJSON(value?: GetVaultMarketAdvanceQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'poolAprBps': value.poolAprBps,
    'member': value.member,
    'memberDiscountBps': value.memberDiscountBps,
    'aprBps': value.aprBps,
    'poolRoomCents': value.poolRoomCents,
    'minCents': value.minCents,
    'gate': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.gate),
    'unit': GetVaultMarketAdvanceQuoteResponseUnitToJSON(value.unit),
    'sale': GetVaultMarketAdvanceQuoteResponseSaleToJSON(value.sale),
    'maxCents': value.maxCents,
    'availableCents': value.availableCents,
    'freeDays': value.freeDays,
  };
}

