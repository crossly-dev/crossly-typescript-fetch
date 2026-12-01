import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorRewardMeResponseDataOneOfExperiences {
  experienceId: string;
  name: string;
  owner: boolean;
  countedMinutes: number;
  countedPlayers: number;
  excluded: { [key: string]: any; };
  retainedPlayers: number;
  newPlayers: number;
  weightedMinutes: number;
  eligible: boolean;
  ineligibleReason?: string | null;
  amountCents: number;
  poolSharePct: number;
  yourCents: number;
}

export function GetCreatorRewardMeResponseDataOneOfExperiencesFromJSON(json: any): GetCreatorRewardMeResponseDataOneOfExperiences {
  return GetCreatorRewardMeResponseDataOneOfExperiencesFromJSONTyped(json, false);
}

export function GetCreatorRewardMeResponseDataOneOfExperiencesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardMeResponseDataOneOfExperiences {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'name': json['name'],
    'owner': json['owner'],
    'countedMinutes': json['countedMinutes'],
    'countedPlayers': json['countedPlayers'],
    'excluded': json['excluded'],
    'retainedPlayers': json['retainedPlayers'],
    'newPlayers': json['newPlayers'],
    'weightedMinutes': json['weightedMinutes'],
    'eligible': json['eligible'],
    'ineligibleReason': !exists(json, 'ineligibleReason') ? undefined : json['ineligibleReason'],
    'amountCents': json['amountCents'],
    'poolSharePct': json['poolSharePct'],
    'yourCents': json['yourCents'],
  };
}

export function GetCreatorRewardMeResponseDataOneOfExperiencesToJSON(value?: GetCreatorRewardMeResponseDataOneOfExperiences | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'name': value.name,
    'owner': value.owner,
    'countedMinutes': value.countedMinutes,
    'countedPlayers': value.countedPlayers,
    'excluded': value.excluded,
    'retainedPlayers': value.retainedPlayers,
    'newPlayers': value.newPlayers,
    'weightedMinutes': value.weightedMinutes,
    'eligible': value.eligible,
    'ineligibleReason': value.ineligibleReason,
    'amountCents': value.amountCents,
    'poolSharePct': value.poolSharePct,
    'yourCents': value.yourCents,
  };
}

