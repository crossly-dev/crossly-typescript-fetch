import { exists, mapValues } from '../../runtime.ts';
import {
  GetPublicCreatorRewardReconciliationResponseDataMonthsFormula,
  GetPublicCreatorRewardReconciliationResponseDataMonthsFormulaFromJSON,
  GetPublicCreatorRewardReconciliationResponseDataMonthsFormulaFromJSONTyped,
  GetPublicCreatorRewardReconciliationResponseDataMonthsFormulaToJSON,
} from './GetPublicCreatorRewardReconciliationResponseDataMonthsFormula.ts';

export interface GetPublicCreatorRewardReconciliationResponseDataMonths {
  month: string;
  termsVersion: number;
  formula: GetPublicCreatorRewardReconciliationResponseDataMonthsFormula;
  poolShareBps: number;
  crosslyTakeCents: number;
  fundedCents: number;
  carriedInCents: number;
  poolCents: number;
  distributedCents: number;
  paidCents: number;
  carriedOverCents: number;
  eligibleExperiences: number;
  countedMinutes: number;
  weightedMinutes: number;
  calculatedAt: string;
  reconciled: boolean;
  checks: Array<{ [key: string]: any; }>;
}

export function GetPublicCreatorRewardReconciliationResponseDataMonthsFromJSON(json: any): GetPublicCreatorRewardReconciliationResponseDataMonths {
  return GetPublicCreatorRewardReconciliationResponseDataMonthsFromJSONTyped(json, false);
}

export function GetPublicCreatorRewardReconciliationResponseDataMonthsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicCreatorRewardReconciliationResponseDataMonths {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'month': json['month'],
    'termsVersion': json['termsVersion'],
    'formula': GetPublicCreatorRewardReconciliationResponseDataMonthsFormulaFromJSON(json['formula']),
    'poolShareBps': json['poolShareBps'],
    'crosslyTakeCents': json['crosslyTakeCents'],
    'fundedCents': json['fundedCents'],
    'carriedInCents': json['carriedInCents'],
    'poolCents': json['poolCents'],
    'distributedCents': json['distributedCents'],
    'paidCents': json['paidCents'],
    'carriedOverCents': json['carriedOverCents'],
    'eligibleExperiences': json['eligibleExperiences'],
    'countedMinutes': json['countedMinutes'],
    'weightedMinutes': json['weightedMinutes'],
    'calculatedAt': json['calculatedAt'],
    'reconciled': json['reconciled'],
    'checks': json['checks'],
  };
}

export function GetPublicCreatorRewardReconciliationResponseDataMonthsToJSON(value?: GetPublicCreatorRewardReconciliationResponseDataMonths | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'month': value.month,
    'termsVersion': value.termsVersion,
    'formula': GetPublicCreatorRewardReconciliationResponseDataMonthsFormulaToJSON(value.formula),
    'poolShareBps': value.poolShareBps,
    'crosslyTakeCents': value.crosslyTakeCents,
    'fundedCents': value.fundedCents,
    'carriedInCents': value.carriedInCents,
    'poolCents': value.poolCents,
    'distributedCents': value.distributedCents,
    'paidCents': value.paidCents,
    'carriedOverCents': value.carriedOverCents,
    'eligibleExperiences': value.eligibleExperiences,
    'countedMinutes': value.countedMinutes,
    'weightedMinutes': value.weightedMinutes,
    'calculatedAt': value.calculatedAt,
    'reconciled': value.reconciled,
    'checks': value.checks,
  };
}

