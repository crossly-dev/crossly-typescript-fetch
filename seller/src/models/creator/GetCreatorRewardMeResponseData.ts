import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorRewardMeResponseDataOneOfExperiences,
  GetCreatorRewardMeResponseDataOneOfExperiencesFromJSON,
  GetCreatorRewardMeResponseDataOneOfExperiencesFromJSONTyped,
  GetCreatorRewardMeResponseDataOneOfExperiencesToJSON,
} from './GetCreatorRewardMeResponseDataOneOfExperiences.ts';

export interface GetCreatorRewardMeResponseData {
  experiences: Array<GetCreatorRewardMeResponseDataOneOfExperiences>;
  yourCents: number;
  month: string;
  formulaVersion?: number;
  retentionBonusBps?: number;
  newPlayerBonusBps?: number;
  termsVersion?: number;
  poolShareBps?: number;
  worldsNetCents?: number;
  crosslyTakeCents?: number;
  fundedCents?: number;
  carriedInCents?: number;
  poolCents?: number;
  distributedCents?: number;
  carriedOutCents?: number;
  countedMinutes?: number;
  weightedMinutes?: number;
  eligibleExperiences?: number;
  exclusions?: { [key: string]: any; };
  calculatedAt?: string;
}

export function GetCreatorRewardMeResponseDataFromJSON(json: any): GetCreatorRewardMeResponseData {
  return GetCreatorRewardMeResponseDataFromJSONTyped(json, false);
}

export function GetCreatorRewardMeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardMeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experiences': ((json['experiences'] as Array<any>).map(GetCreatorRewardMeResponseDataOneOfExperiencesFromJSON)),
    'yourCents': json['yourCents'],
    'month': json['month'],
    'formulaVersion': !exists(json, 'formulaVersion') ? undefined : json['formulaVersion'],
    'retentionBonusBps': !exists(json, 'retentionBonusBps') ? undefined : json['retentionBonusBps'],
    'newPlayerBonusBps': !exists(json, 'newPlayerBonusBps') ? undefined : json['newPlayerBonusBps'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'poolShareBps': !exists(json, 'poolShareBps') ? undefined : json['poolShareBps'],
    'worldsNetCents': !exists(json, 'worldsNetCents') ? undefined : json['worldsNetCents'],
    'crosslyTakeCents': !exists(json, 'crosslyTakeCents') ? undefined : json['crosslyTakeCents'],
    'fundedCents': !exists(json, 'fundedCents') ? undefined : json['fundedCents'],
    'carriedInCents': !exists(json, 'carriedInCents') ? undefined : json['carriedInCents'],
    'poolCents': !exists(json, 'poolCents') ? undefined : json['poolCents'],
    'distributedCents': !exists(json, 'distributedCents') ? undefined : json['distributedCents'],
    'carriedOutCents': !exists(json, 'carriedOutCents') ? undefined : json['carriedOutCents'],
    'countedMinutes': !exists(json, 'countedMinutes') ? undefined : json['countedMinutes'],
    'weightedMinutes': !exists(json, 'weightedMinutes') ? undefined : json['weightedMinutes'],
    'eligibleExperiences': !exists(json, 'eligibleExperiences') ? undefined : json['eligibleExperiences'],
    'exclusions': !exists(json, 'exclusions') ? undefined : json['exclusions'],
    'calculatedAt': !exists(json, 'calculatedAt') ? undefined : json['calculatedAt'],
  };
}

export function GetCreatorRewardMeResponseDataToJSON(value?: GetCreatorRewardMeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experiences': ((value.experiences as Array<any>).map(GetCreatorRewardMeResponseDataOneOfExperiencesToJSON)),
    'yourCents': value.yourCents,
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

