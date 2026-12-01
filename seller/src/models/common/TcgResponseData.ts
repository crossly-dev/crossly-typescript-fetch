import { exists, mapValues } from '../../runtime.ts';
export interface TcgResponseData {
  id: string;
  game: string;
  vsBot: boolean;
  ranked: boolean;
  status: string;
  tournamentId?: string | null;
  turnDeadline?: string | null;
  version: number;
  waitingForOpponent: boolean;
  legal: Array<any>;
}

export function TcgResponseDataFromJSON(json: any): TcgResponseData {
  return TcgResponseDataFromJSONTyped(json, false);
}

export function TcgResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'game': json['game'],
    'vsBot': json['vsBot'],
    'ranked': json['ranked'],
    'status': json['status'],
    'tournamentId': !exists(json, 'tournamentId') ? undefined : json['tournamentId'],
    'turnDeadline': !exists(json, 'turnDeadline') ? undefined : json['turnDeadline'],
    'version': json['version'],
    'waitingForOpponent': json['waitingForOpponent'],
    'legal': json['legal'],
  };
}

export function TcgResponseDataToJSON(value?: TcgResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'game': value.game,
    'vsBot': value.vsBot,
    'ranked': value.ranked,
    'status': value.status,
    'tournamentId': value.tournamentId,
    'turnDeadline': value.turnDeadline,
    'version': value.version,
    'waitingForOpponent': value.waitingForOpponent,
    'legal': value.legal,
  };
}

