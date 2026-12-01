import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgMatchResponseDataMine {
  id: string;
  status: string;
  vsBot: boolean;
  ranked: boolean;
  tournamentId?: string | null;
  winner?: number | null;
  ended?: string | null;
  updatedAt: Date;
}

export function GetTcgMatchResponseDataMineFromJSON(json: any): GetTcgMatchResponseDataMine {
  return GetTcgMatchResponseDataMineFromJSONTyped(json, false);
}

export function GetTcgMatchResponseDataMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgMatchResponseDataMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'vsBot': json['vsBot'],
    'ranked': json['ranked'],
    'tournamentId': !exists(json, 'tournamentId') ? undefined : json['tournamentId'],
    'winner': !exists(json, 'winner') ? undefined : json['winner'],
    'ended': !exists(json, 'ended') ? undefined : json['ended'],
    'updatedAt': (new Date(json['updatedAt'])),
  };
}

export function GetTcgMatchResponseDataMineToJSON(value?: GetTcgMatchResponseDataMine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'vsBot': value.vsBot,
    'ranked': value.ranked,
    'tournamentId': value.tournamentId,
    'winner': value.winner,
    'ended': value.ended,
    'updatedAt': (value.updatedAt.toISOString()),
  };
}

