import { exists, mapValues } from '../../runtime.ts';
/**
 * null: this game keeps no leaderboard.
 */
export interface GetWorldGameLeaderboardResponseDataScoring {
  kind: GetWorldGameLeaderboardResponseDataScoringKindEnum;
  order: GetWorldGameLeaderboardResponseDataScoringOrderEnum;
  leaderboard: boolean;
}

export enum GetWorldGameLeaderboardResponseDataScoringKindEnum {
  Points = 'points',
  Wins = 'wins',
  Time = 'time'
}/**
*/
export enum GetWorldGameLeaderboardResponseDataScoringOrderEnum {
  Asc = 'asc',
  Desc = 'desc'
}

export function GetWorldGameLeaderboardResponseDataScoringFromJSON(json: any): GetWorldGameLeaderboardResponseDataScoring {
  return GetWorldGameLeaderboardResponseDataScoringFromJSONTyped(json, false);
}

export function GetWorldGameLeaderboardResponseDataScoringFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameLeaderboardResponseDataScoring {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'order': json['order'],
    'leaderboard': json['leaderboard'],
  };
}

export function GetWorldGameLeaderboardResponseDataScoringToJSON(value?: GetWorldGameLeaderboardResponseDataScoring | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'order': value.order,
    'leaderboard': value.leaderboard,
  };
}

