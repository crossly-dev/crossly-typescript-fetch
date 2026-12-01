import { exists, mapValues } from '../../runtime.ts';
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

export interface GetVaultMarketLoanQuoteResponse {
  liquidationLtvBps: number;
  poolAprBps?: number | null;
  member: boolean;
  memberDiscountBps: number;
  aprBps?: number | null;
  poolRoomCents: number;
  minCents: number;
  gate: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  units: Array<GetVaultMarketAdvanceQuoteResponseUnit>;
  maxCents: number;
  availableCents: number;
}

export function GetVaultMarketLoanQuoteResponseFromJSON(json: any): GetVaultMarketLoanQuoteResponse {
  return GetVaultMarketLoanQuoteResponseFromJSONTyped(json, false);
}

export function GetVaultMarketLoanQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLoanQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'liquidationLtvBps': json['liquidationLtvBps'],
    'poolAprBps': !exists(json, 'poolAprBps') ? undefined : json['poolAprBps'],
    'member': json['member'],
    'memberDiscountBps': json['memberDiscountBps'],
    'aprBps': !exists(json, 'aprBps') ? undefined : json['aprBps'],
    'poolRoomCents': json['poolRoomCents'],
    'minCents': json['minCents'],
    'gate': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['gate']),
    'units': ((json['units'] as Array<any>).map(GetVaultMarketAdvanceQuoteResponseUnitFromJSON)),
    'maxCents': json['maxCents'],
    'availableCents': json['availableCents'],
  };
}

export function GetVaultMarketLoanQuoteResponseToJSON(value?: GetVaultMarketLoanQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'liquidationLtvBps': value.liquidationLtvBps,
    'poolAprBps': value.poolAprBps,
    'member': value.member,
    'memberDiscountBps': value.memberDiscountBps,
    'aprBps': value.aprBps,
    'poolRoomCents': value.poolRoomCents,
    'minCents': value.minCents,
    'gate': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.gate),
    'units': ((value.units as Array<any>).map(GetVaultMarketAdvanceQuoteResponseUnitToJSON)),
    'maxCents': value.maxCents,
    'availableCents': value.availableCents,
  };
}

