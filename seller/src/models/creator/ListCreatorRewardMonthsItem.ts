import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorRewardMonthsItem {
  month: string;
  formulaVersion: number;
  retentionBonusBps: number;
  newPlayerBonusBps: number;
  termsVersion: number;
  poolShareBps: number;
  worldsNetCents: number;
  crosslyTakeCents: number;
  fundedCents: number;
  carriedInCents: number;
  poolCents: number;
  distributedCents: number;
  carriedOutCents: number;
  countedMinutes: number;
  weightedMinutes: number;
  eligibleExperiences: number;
  exclusions: { [key: string]: any; };
  calculatedAt: string;
}

export function ListCreatorRewardMonthsItemFromJSON(json: any): ListCreatorRewardMonthsItem {
  return ListCreatorRewardMonthsItemFromJSONTyped(json, false);
}

export function ListCreatorRewardMonthsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorRewardMonthsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'month': json['month'],
    'formulaVersion': json['formulaVersion'],
    'retentionBonusBps': json['retentionBonusBps'],
    'newPlayerBonusBps': json['newPlayerBonusBps'],
    'termsVersion': json['termsVersion'],
    'poolShareBps': json['poolShareBps'],
    'worldsNetCents': json['worldsNetCents'],
    'crosslyTakeCents': json['crosslyTakeCents'],
    'fundedCents': json['fundedCents'],
    'carriedInCents': json['carriedInCents'],
    'poolCents': json['poolCents'],
    'distributedCents': json['distributedCents'],
    'carriedOutCents': json['carriedOutCents'],
    'countedMinutes': json['countedMinutes'],
    'weightedMinutes': json['weightedMinutes'],
    'eligibleExperiences': json['eligibleExperiences'],
    'exclusions': json['exclusions'],
    'calculatedAt': json['calculatedAt'],
  };
}

export function ListCreatorRewardMonthsItemToJSON(value?: ListCreatorRewardMonthsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'month': value.month,
    'formulaVersion': value.formulaVersion,
    'retentionBonusBps': value.retentionBonusBps,
    'newPlayerBonusBps': value.newPlayerBonusBps,
    'termsVersion': value.termsVersion,
    'poolShareBps': value.poolShareBps,
    'worldsNetCents': value.worldsNetCents,
    'crosslyTakeCents': value.crosslyTakeCents,
    'fundedCents': value.fundedCents,
    'carriedInCents': value.carriedInCents,
    'poolCents': value.poolCents,
    'distributedCents': value.distributedCents,
    'carriedOutCents': value.carriedOutCents,
    'countedMinutes': value.countedMinutes,
    'weightedMinutes': value.weightedMinutes,
    'eligibleExperiences': value.eligibleExperiences,
    'exclusions': value.exclusions,
    'calculatedAt': value.calculatedAt,
  };
}

