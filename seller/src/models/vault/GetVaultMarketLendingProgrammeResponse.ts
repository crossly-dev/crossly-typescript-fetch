import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketLendingProgrammeResponseRateVsCurve,
  GetVaultMarketLendingProgrammeResponseRateVsCurveFromJSON,
  GetVaultMarketLendingProgrammeResponseRateVsCurveFromJSONTyped,
  GetVaultMarketLendingProgrammeResponseRateVsCurveToJSON,
} from './GetVaultMarketLendingProgrammeResponseRateVsCurve.ts';
import {
  GetVaultMarketLendingProgrammeResponseRevenue,
  GetVaultMarketLendingProgrammeResponseRevenueFromJSON,
  GetVaultMarketLendingProgrammeResponseRevenueFromJSONTyped,
  GetVaultMarketLendingProgrammeResponseRevenueToJSON,
} from './GetVaultMarketLendingProgrammeResponseRevenue.ts';
import {
  GetVaultMarketLendingProgrammeResponseTerms,
  GetVaultMarketLendingProgrammeResponseTermsFromJSON,
  GetVaultMarketLendingProgrammeResponseTermsFromJSONTyped,
  GetVaultMarketLendingProgrammeResponseTermsToJSON,
} from './GetVaultMarketLendingProgrammeResponseTerms.ts';

export interface GetVaultMarketLendingProgrammeResponse {
  lendableUnits: number;
  unitsOut: number;
  utilisationBps: number;
  loansAllTime: number;
  revenue: GetVaultMarketLendingProgrammeResponseRevenue;
  latePenalty: GetVaultMarketLendingProgrammeResponseRevenue;
  terms: GetVaultMarketLendingProgrammeResponseTerms;
  rateVsCurve: Array<GetVaultMarketLendingProgrammeResponseRateVsCurve>;
  curveFloorBps: number;
}

export function GetVaultMarketLendingProgrammeResponseFromJSON(json: any): GetVaultMarketLendingProgrammeResponse {
  return GetVaultMarketLendingProgrammeResponseFromJSONTyped(json, false);
}

export function GetVaultMarketLendingProgrammeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLendingProgrammeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lendableUnits': json['lendableUnits'],
    'unitsOut': json['unitsOut'],
    'utilisationBps': json['utilisationBps'],
    'loansAllTime': json['loansAllTime'],
    'revenue': GetVaultMarketLendingProgrammeResponseRevenueFromJSON(json['revenue']),
    'latePenalty': GetVaultMarketLendingProgrammeResponseRevenueFromJSON(json['latePenalty']),
    'terms': GetVaultMarketLendingProgrammeResponseTermsFromJSON(json['terms']),
    'rateVsCurve': ((json['rateVsCurve'] as Array<any>).map(GetVaultMarketLendingProgrammeResponseRateVsCurveFromJSON)),
    'curveFloorBps': json['curveFloorBps'],
  };
}

export function GetVaultMarketLendingProgrammeResponseToJSON(value?: GetVaultMarketLendingProgrammeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lendableUnits': value.lendableUnits,
    'unitsOut': value.unitsOut,
    'utilisationBps': value.utilisationBps,
    'loansAllTime': value.loansAllTime,
    'revenue': GetVaultMarketLendingProgrammeResponseRevenueToJSON(value.revenue),
    'latePenalty': GetVaultMarketLendingProgrammeResponseRevenueToJSON(value.latePenalty),
    'terms': GetVaultMarketLendingProgrammeResponseTermsToJSON(value.terms),
    'rateVsCurve': ((value.rateVsCurve as Array<any>).map(GetVaultMarketLendingProgrammeResponseRateVsCurveToJSON)),
    'curveFloorBps': value.curveFloorBps,
  };
}

