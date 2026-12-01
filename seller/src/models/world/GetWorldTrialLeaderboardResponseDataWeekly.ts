import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldTrialLeaderboardResponseDataWeekly {
  rank: number;
  /**
   * Their room name, only when they chose to be named (leaderboards.ts ANONYMOUS_PLAYER otherwise).
   */
  name: string;
  /**
   * `name` as the board draws it: ASCII, short.
   */
  _short: string;
  named: boolean;
  ms: number;
  /**
   * When it was set (ISO).
   */
  at: string;
}

export function GetWorldTrialLeaderboardResponseDataWeeklyFromJSON(json: any): GetWorldTrialLeaderboardResponseDataWeekly {
  return GetWorldTrialLeaderboardResponseDataWeeklyFromJSONTyped(json, false);
}

export function GetWorldTrialLeaderboardResponseDataWeeklyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialLeaderboardResponseDataWeekly {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rank': json['rank'],
    'name': json['name'],
    '_short': json['short'],
    'named': json['named'],
    'ms': json['ms'],
    'at': json['at'],
  };
}

export function GetWorldTrialLeaderboardResponseDataWeeklyToJSON(value?: GetWorldTrialLeaderboardResponseDataWeekly | null): any {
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
    'ms': value.ms,
    'at': value.at,
  };
}

