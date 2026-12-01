import { exists, mapValues } from '../../runtime.ts';
import {
  TcgTournamentResponseDataPairings,
  TcgTournamentResponseDataPairingsFromJSON,
  TcgTournamentResponseDataPairingsFromJSONTyped,
  TcgTournamentResponseDataPairingsToJSON,
} from './TcgTournamentResponseDataPairings.ts';
import {
  TcgTournamentResponseDataStandings,
  TcgTournamentResponseDataStandingsFromJSON,
  TcgTournamentResponseDataStandingsFromJSONTyped,
  TcgTournamentResponseDataStandingsToJSON,
} from './TcgTournamentResponseDataStandings.ts';

export interface TcgTournamentResponseData {
  players: number;
  registered: boolean;
  standings: Array<TcgTournamentResponseDataStandings>;
  pairings: Array<TcgTournamentResponseDataPairings>;
  id: string;
  game: string;
  name: string;
  status: string;
  rounds: number;
  round: number;
  topCut: number;
  roundMinutes: number;
  maxPlayers: number;
  startsAt?: string | null;
  roundEndsAt?: string | null;
  hostId: string;
}

export function TcgTournamentResponseDataFromJSON(json: any): TcgTournamentResponseData {
  return TcgTournamentResponseDataFromJSONTyped(json, false);
}

export function TcgTournamentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgTournamentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'players': json['players'],
    'registered': json['registered'],
    'standings': ((json['standings'] as Array<any>).map(TcgTournamentResponseDataStandingsFromJSON)),
    'pairings': ((json['pairings'] as Array<any>).map(TcgTournamentResponseDataPairingsFromJSON)),
    'id': json['id'],
    'game': json['game'],
    'name': json['name'],
    'status': json['status'],
    'rounds': json['rounds'],
    'round': json['round'],
    'topCut': json['topCut'],
    'roundMinutes': json['roundMinutes'],
    'maxPlayers': json['maxPlayers'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'roundEndsAt': !exists(json, 'roundEndsAt') ? undefined : json['roundEndsAt'],
    'hostId': json['hostId'],
  };
}

export function TcgTournamentResponseDataToJSON(value?: TcgTournamentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'players': value.players,
    'registered': value.registered,
    'standings': ((value.standings as Array<any>).map(TcgTournamentResponseDataStandingsToJSON)),
    'pairings': ((value.pairings as Array<any>).map(TcgTournamentResponseDataPairingsToJSON)),
    'id': value.id,
    'game': value.game,
    'name': value.name,
    'status': value.status,
    'rounds': value.rounds,
    'round': value.round,
    'topCut': value.topCut,
    'roundMinutes': value.roundMinutes,
    'maxPlayers': value.maxPlayers,
    'startsAt': value.startsAt,
    'roundEndsAt': value.roundEndsAt,
    'hostId': value.hostId,
  };
}

