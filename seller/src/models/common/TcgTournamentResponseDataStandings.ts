import { exists, mapValues } from '../../runtime.ts';
export interface TcgTournamentResponseDataStandings {
  name?: string | null;
  finalRank?: number | null;
  you: boolean;
  userId: string;
  points: number;
  wins: number;
  losses: number;
  draws: number;
  byes: number;
  /**
   * Opponents' match-win %, each floored at 1/3.
   */
  omw: number;
  /**
   * Own game-win % (one game per match here), floored at 1/3.
   */
  gw: number;
  dropped: boolean;
  rank: number;
}

export function TcgTournamentResponseDataStandingsFromJSON(json: any): TcgTournamentResponseDataStandings {
  return TcgTournamentResponseDataStandingsFromJSONTyped(json, false);
}

export function TcgTournamentResponseDataStandingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgTournamentResponseDataStandings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'finalRank': !exists(json, 'finalRank') ? undefined : json['finalRank'],
    'you': json['you'],
    'userId': json['userId'],
    'points': json['points'],
    'wins': json['wins'],
    'losses': json['losses'],
    'draws': json['draws'],
    'byes': json['byes'],
    'omw': json['omw'],
    'gw': json['gw'],
    'dropped': json['dropped'],
    'rank': json['rank'],
  };
}

export function TcgTournamentResponseDataStandingsToJSON(value?: TcgTournamentResponseDataStandings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'finalRank': value.finalRank,
    'you': value.you,
    'userId': value.userId,
    'points': value.points,
    'wins': value.wins,
    'losses': value.losses,
    'draws': value.draws,
    'byes': value.byes,
    'omw': value.omw,
    'gw': value.gw,
    'dropped': value.dropped,
    'rank': value.rank,
  };
}

