import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgTournamentResponseData,
  CreateTcgTournamentResponseDataFromJSON,
  CreateTcgTournamentResponseDataFromJSONTyped,
  CreateTcgTournamentResponseDataToJSON,
} from './CreateTcgTournamentResponseData.ts';

export interface CreateTcgTournamentResponse {
  data: CreateTcgTournamentResponseData;
}

export function CreateTcgTournamentResponseFromJSON(json: any): CreateTcgTournamentResponse {
  return CreateTcgTournamentResponseFromJSONTyped(json, false);
}

export function CreateTcgTournamentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgTournamentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateTcgTournamentResponseDataFromJSON(json['data']),
  };
}

export function CreateTcgTournamentResponseToJSON(value?: CreateTcgTournamentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateTcgTournamentResponseDataToJSON(value.data),
  };
}

