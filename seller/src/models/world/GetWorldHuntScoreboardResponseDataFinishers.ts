import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldHuntScoreboardResponseDataFinishers {
  rank: number;
  /**
   * Their room name, only when they chose to be named (leaderboards.ts ANONYMOUS_PLAYER otherwise).
   */
  name: string;
  /**
   * `name` as the monolith draws it: ASCII, short.
   */
  _short: string;
  named: boolean;
  at: string;
  /**
   * Among the first titleTop: wears the season's title.
   */
  titled: boolean;
}

export function GetWorldHuntScoreboardResponseDataFinishersFromJSON(json: any): GetWorldHuntScoreboardResponseDataFinishers {
  return GetWorldHuntScoreboardResponseDataFinishersFromJSONTyped(json, false);
}

export function GetWorldHuntScoreboardResponseDataFinishersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHuntScoreboardResponseDataFinishers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rank': json['rank'],
    'name': json['name'],
    '_short': json['short'],
    'named': json['named'],
    'at': json['at'],
    'titled': json['titled'],
  };
}

export function GetWorldHuntScoreboardResponseDataFinishersToJSON(value?: GetWorldHuntScoreboardResponseDataFinishers | null): any {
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
    'at': value.at,
    'titled': value.titled,
  };
}

