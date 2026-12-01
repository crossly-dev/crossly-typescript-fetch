import { exists, mapValues } from '../../runtime.ts';
export interface TcgTournamentResponseDataPairingsA {
  name?: string | null;
  you: boolean;
}

export function TcgTournamentResponseDataPairingsAFromJSON(json: any): TcgTournamentResponseDataPairingsA {
  return TcgTournamentResponseDataPairingsAFromJSONTyped(json, false);
}

export function TcgTournamentResponseDataPairingsAFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgTournamentResponseDataPairingsA {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'you': json['you'],
  };
}

export function TcgTournamentResponseDataPairingsAToJSON(value?: TcgTournamentResponseDataPairingsA | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'you': value.you,
  };
}

