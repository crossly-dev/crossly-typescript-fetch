import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItem {
  key: string;
  sessions: any | null;
  players: any | null;
}

export function GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItemFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItem {
  return GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItemFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'sessions': json['sessions'],
    'players': json['players'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItemToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'sessions': value.sessions,
    'players': value.players,
  };
}

