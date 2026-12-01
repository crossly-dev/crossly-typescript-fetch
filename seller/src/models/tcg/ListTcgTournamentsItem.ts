import { exists, mapValues } from '../../runtime.ts';
export interface ListTcgTournamentsItem {
  players: number;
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

export function ListTcgTournamentsItemFromJSON(json: any): ListTcgTournamentsItem {
  return ListTcgTournamentsItemFromJSONTyped(json, false);
}

export function ListTcgTournamentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgTournamentsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'players': json['players'],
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

export function ListTcgTournamentsItemToJSON(value?: ListTcgTournamentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'players': value.players,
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

