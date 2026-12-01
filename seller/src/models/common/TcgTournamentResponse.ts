import { exists, mapValues } from '../../runtime.ts';
import {
  TcgTournamentResponseData,
  TcgTournamentResponseDataFromJSON,
  TcgTournamentResponseDataFromJSONTyped,
  TcgTournamentResponseDataToJSON,
} from './TcgTournamentResponseData.ts';

export interface TcgTournamentResponse {
  data: TcgTournamentResponseData;
}

export function TcgTournamentResponseFromJSON(json: any): TcgTournamentResponse {
  return TcgTournamentResponseFromJSONTyped(json, false);
}

export function TcgTournamentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgTournamentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': TcgTournamentResponseDataFromJSON(json['data']),
  };
}

export function TcgTournamentResponseToJSON(value?: TcgTournamentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': TcgTournamentResponseDataToJSON(value.data),
  };
}

