import { exists, mapValues } from '../../runtime.ts';
import {
  TcgTournamentResponseDataPairingsA,
  TcgTournamentResponseDataPairingsAFromJSON,
  TcgTournamentResponseDataPairingsAFromJSONTyped,
  TcgTournamentResponseDataPairingsAToJSON,
} from './TcgTournamentResponseDataPairingsA.ts';
import {
  TcgTournamentResponseDataPairingsB,
  TcgTournamentResponseDataPairingsBFromJSON,
  TcgTournamentResponseDataPairingsBFromJSONTyped,
  TcgTournamentResponseDataPairingsBToJSON,
} from './TcgTournamentResponseDataPairingsB.ts';

export interface TcgTournamentResponseDataPairings {
  id: string;
  round: number;
  topCut: boolean;
  matchId?: string | null;
  result?: string | null;
  a: TcgTournamentResponseDataPairingsA;
  b?: TcgTournamentResponseDataPairingsB | null;
}

export function TcgTournamentResponseDataPairingsFromJSON(json: any): TcgTournamentResponseDataPairings {
  return TcgTournamentResponseDataPairingsFromJSONTyped(json, false);
}

export function TcgTournamentResponseDataPairingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgTournamentResponseDataPairings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'round': json['round'],
    'topCut': json['topCut'],
    'matchId': !exists(json, 'matchId') ? undefined : json['matchId'],
    'result': !exists(json, 'result') ? undefined : json['result'],
    'a': TcgTournamentResponseDataPairingsAFromJSON(json['a']),
    'b': !exists(json, 'b') ? undefined : TcgTournamentResponseDataPairingsBFromJSON(json['b']),
  };
}

export function TcgTournamentResponseDataPairingsToJSON(value?: TcgTournamentResponseDataPairings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'round': value.round,
    'topCut': value.topCut,
    'matchId': value.matchId,
    'result': value.result,
    'a': TcgTournamentResponseDataPairingsAToJSON(value.a),
    'b': TcgTournamentResponseDataPairingsBToJSON(value.b),
  };
}

