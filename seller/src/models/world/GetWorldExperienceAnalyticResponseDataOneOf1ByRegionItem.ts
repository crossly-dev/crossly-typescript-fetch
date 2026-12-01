import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItem {
  key: string;
  sessions: any | null;
  players: any | null;
}

export function GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItemFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItem {
  return GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItemFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'sessions': json['sessions'],
    'players': json['players'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItemToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItem | null): any {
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

