import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameLeaderboardResponseDataWeek {
  rank: number;
  name: string;
  _short: string;
  named: boolean;
  value: number;
}

export function GetWorldGameLeaderboardResponseDataWeekFromJSON(json: any): GetWorldGameLeaderboardResponseDataWeek {
  return GetWorldGameLeaderboardResponseDataWeekFromJSONTyped(json, false);
}

export function GetWorldGameLeaderboardResponseDataWeekFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameLeaderboardResponseDataWeek {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rank': json['rank'],
    'name': json['name'],
    '_short': json['short'],
    'named': json['named'],
    'value': json['value'],
  };
}

export function GetWorldGameLeaderboardResponseDataWeekToJSON(value?: GetWorldGameLeaderboardResponseDataWeek | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rank': value.rank,
    'name': value.name,
    'short': value._short,
    'named': value.named,
    'value': value.value,
  };
}

