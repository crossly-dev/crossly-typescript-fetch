import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf1BySourceItem {
  key: string;
  sessions: any | null;
  players: any | null;
}

export function GetWorldExperienceAnalyticResponseDataOneOf1BySourceItemFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf1BySourceItem {
  return GetWorldExperienceAnalyticResponseDataOneOf1BySourceItemFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf1BySourceItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf1BySourceItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'sessions': json['sessions'],
    'players': json['players'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf1BySourceItemToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf1BySourceItem | null): any {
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

