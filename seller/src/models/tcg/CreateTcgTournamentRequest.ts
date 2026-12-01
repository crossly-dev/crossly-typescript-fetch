import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgTournamentRequest {
  name: string;
  topCut?: any | null;
  roundMinutes?: number;
  maxPlayers?: number;
  startsAt?: string | null;
}

export function CreateTcgTournamentRequestFromJSON(json: any): CreateTcgTournamentRequest {
  return CreateTcgTournamentRequestFromJSONTyped(json, false);
}

export function CreateTcgTournamentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgTournamentRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'topCut': !exists(json, 'topCut') ? undefined : json['topCut'],
    'roundMinutes': !exists(json, 'roundMinutes') ? undefined : json['roundMinutes'],
    'maxPlayers': !exists(json, 'maxPlayers') ? undefined : json['maxPlayers'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
  };
}

export function CreateTcgTournamentRequestToJSON(value?: CreateTcgTournamentRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'topCut': value.topCut,
    'roundMinutes': value.roundMinutes,
    'maxPlayers': value.maxPlayers,
    'startsAt': value.startsAt,
  };
}

