import { exists, mapValues } from '../../runtime.ts';
export interface TcgTournamentResponseDataPairingsB {
  name?: string | null;
  you: boolean;
}

export function TcgTournamentResponseDataPairingsBFromJSON(json: any): TcgTournamentResponseDataPairingsB {
  return TcgTournamentResponseDataPairingsBFromJSONTyped(json, false);
}

export function TcgTournamentResponseDataPairingsBFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgTournamentResponseDataPairingsB {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'you': json['you'],
  };
}

export function TcgTournamentResponseDataPairingsBToJSON(value?: TcgTournamentResponseDataPairingsB | null): any {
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

