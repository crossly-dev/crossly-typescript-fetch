import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialEmoteResponsePacksQuest {
  key: string;
  pin: string;
  goal: string;
}

export function GetSpatialEmoteResponsePacksQuestFromJSON(json: any): GetSpatialEmoteResponsePacksQuest {
  return GetSpatialEmoteResponsePacksQuestFromJSONTyped(json, false);
}

export function GetSpatialEmoteResponsePacksQuestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmoteResponsePacksQuest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'pin': json['pin'],
    'goal': json['goal'],
  };
}

export function GetSpatialEmoteResponsePacksQuestToJSON(value?: GetSpatialEmoteResponsePacksQuest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'pin': value.pin,
    'goal': value.goal,
  };
}

