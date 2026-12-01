import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgTournamentResponseData {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  status: string;
  startsAt?: Date | null;
  game: string;
  round: number;
  maxPlayers: number;
  hostId: string;
  rounds: number;
  roundMinutes: number;
  roundEndsAt?: Date | null;
  topCut: number;
}

export function CreateTcgTournamentResponseDataFromJSON(json: any): CreateTcgTournamentResponseData {
  return CreateTcgTournamentResponseDataFromJSONTyped(json, false);
}

export function CreateTcgTournamentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgTournamentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'status': json['status'],
    'startsAt': !exists(json, 'startsAt') ? undefined : (json['startsAt'] === null ? null : new Date(json['startsAt'])),
    'game': json['game'],
    'round': json['round'],
    'maxPlayers': json['maxPlayers'],
    'hostId': json['hostId'],
    'rounds': json['rounds'],
    'roundMinutes': json['roundMinutes'],
    'roundEndsAt': !exists(json, 'roundEndsAt') ? undefined : (json['roundEndsAt'] === null ? null : new Date(json['roundEndsAt'])),
    'topCut': json['topCut'],
  };
}

export function CreateTcgTournamentResponseDataToJSON(value?: CreateTcgTournamentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'status': value.status,
    'startsAt': value.startsAt === undefined ? undefined : (value.startsAt === null ? null : value.startsAt.toISOString()),
    'game': value.game,
    'round': value.round,
    'maxPlayers': value.maxPlayers,
    'hostId': value.hostId,
    'rounds': value.rounds,
    'roundMinutes': value.roundMinutes,
    'roundEndsAt': value.roundEndsAt === undefined ? undefined : (value.roundEndsAt === null ? null : value.roundEndsAt.toISOString()),
    'topCut': value.topCut,
  };
}

