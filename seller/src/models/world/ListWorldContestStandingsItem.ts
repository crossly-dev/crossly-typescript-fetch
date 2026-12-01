import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldContestStandingsItem {
  name: string;
  best: number;
  place: number;
  at: string;
  isYou: boolean;
}

export function ListWorldContestStandingsItemFromJSON(json: any): ListWorldContestStandingsItem {
  return ListWorldContestStandingsItemFromJSONTyped(json, false);
}

export function ListWorldContestStandingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldContestStandingsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'best': json['best'],
    'place': json['place'],
    'at': json['at'],
    'isYou': json['isYou'],
  };
}

export function ListWorldContestStandingsItemToJSON(value?: ListWorldContestStandingsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'best': value.best,
    'place': value.place,
    'at': value.at,
    'isYou': value.isYou,
  };
}

