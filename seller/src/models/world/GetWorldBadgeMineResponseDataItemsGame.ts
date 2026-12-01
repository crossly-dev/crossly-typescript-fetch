import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldBadgeMineResponseDataItemsGame {
  experienceId: string;
  key: string;
  name: string;
  href: string;
}

export function GetWorldBadgeMineResponseDataItemsGameFromJSON(json: any): GetWorldBadgeMineResponseDataItemsGame {
  return GetWorldBadgeMineResponseDataItemsGameFromJSONTyped(json, false);
}

export function GetWorldBadgeMineResponseDataItemsGameFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldBadgeMineResponseDataItemsGame {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'key': json['key'],
    'name': json['name'],
    'href': json['href'],
  };
}

export function GetWorldBadgeMineResponseDataItemsGameToJSON(value?: GetWorldBadgeMineResponseDataItemsGame | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'key': value.key,
    'name': value.name,
    'href': value.href,
  };
}

