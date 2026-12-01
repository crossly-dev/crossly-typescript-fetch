import { exists, mapValues } from '../../runtime.ts';
export interface GetHomeResponseSetWallChoices {
  key: string;
  title: string;
  owned: number;
  total: number;
}

export function GetHomeResponseSetWallChoicesFromJSON(json: any): GetHomeResponseSetWallChoices {
  return GetHomeResponseSetWallChoicesFromJSONTyped(json, false);
}

export function GetHomeResponseSetWallChoicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseSetWallChoices {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'title': json['title'],
    'owned': json['owned'],
    'total': json['total'],
  };
}

export function GetHomeResponseSetWallChoicesToJSON(value?: GetHomeResponseSetWallChoices | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'title': value.title,
    'owned': value.owned,
    'total': value.total,
  };
}

