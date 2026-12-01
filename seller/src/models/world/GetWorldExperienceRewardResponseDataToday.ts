import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceRewardResponseDataToday {
  day: string;
  grants: number;
  grantedCents: number;
  players: number;
}

export function GetWorldExperienceRewardResponseDataTodayFromJSON(json: any): GetWorldExperienceRewardResponseDataToday {
  return GetWorldExperienceRewardResponseDataTodayFromJSONTyped(json, false);
}

export function GetWorldExperienceRewardResponseDataTodayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceRewardResponseDataToday {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'grants': json['grants'],
    'grantedCents': json['grantedCents'],
    'players': json['players'],
  };
}

export function GetWorldExperienceRewardResponseDataTodayToJSON(value?: GetWorldExperienceRewardResponseDataToday | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'grants': value.grants,
    'grantedCents': value.grantedCents,
    'players': value.players,
  };
}

