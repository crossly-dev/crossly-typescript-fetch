import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameServerResponseDataServers {
  id: string;
  placeId: string;
  placeName: string;
  region: string;
  players: number;
  maxPlayers: number;
  /**
   * No seat for a stranger right now (players, plus seats held by tickets, at the public limit).
   */
  full: boolean;
  /**
   * Your friends on it (mutual follows).
   */
  friends: Array<{ [key: string]: any; }>;
}

export function GetWorldGameServerResponseDataServersFromJSON(json: any): GetWorldGameServerResponseDataServers {
  return GetWorldGameServerResponseDataServersFromJSONTyped(json, false);
}

export function GetWorldGameServerResponseDataServersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameServerResponseDataServers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'placeId': json['placeId'],
    'placeName': json['placeName'],
    'region': json['region'],
    'players': json['players'],
    'maxPlayers': json['maxPlayers'],
    'full': json['full'],
    'friends': json['friends'],
  };
}

export function GetWorldGameServerResponseDataServersToJSON(value?: GetWorldGameServerResponseDataServers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'placeId': value.placeId,
    'placeName': value.placeName,
    'region': value.region,
    'players': value.players,
    'maxPlayers': value.maxPlayers,
    'full': value.full,
    'friends': value.friends,
  };
}

