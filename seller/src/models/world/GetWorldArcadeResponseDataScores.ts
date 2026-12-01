import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldArcadeResponseDataScores {
  /**
   * The cabinet's `game`.
   */
  game: string;
  title: string;
  /**
   * `leaderboard`: Price Guess's ranking; `record`: a piece's room record; `top`: a creator game's best scores.
   */
  kind: GetWorldArcadeResponseDataScoresKindEnum;
  /**
   * ASCII, at most ARCADE_SCORE_ROWS.
   */
  lines: Array<string>;
}

export enum GetWorldArcadeResponseDataScoresKindEnum {
  Top = 'top',
  Record = 'record',
  Leaderboard = 'leaderboard'
}

export function GetWorldArcadeResponseDataScoresFromJSON(json: any): GetWorldArcadeResponseDataScores {
  return GetWorldArcadeResponseDataScoresFromJSONTyped(json, false);
}

export function GetWorldArcadeResponseDataScoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldArcadeResponseDataScores {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'game': json['game'],
    'title': json['title'],
    'kind': json['kind'],
    'lines': json['lines'],
  };
}

export function GetWorldArcadeResponseDataScoresToJSON(value?: GetWorldArcadeResponseDataScores | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'game': value.game,
    'title': value.title,
    'kind': value.kind,
    'lines': value.lines,
  };
}

