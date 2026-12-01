import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceServersItem {
  id: string;
  placeId: string;
  versionId: string;
  region: string;
  kind: string;
  status: string;
  players: number;
  maxPlayers: number;
  health: { [key: string]: any; };
  startedAt?: string | null;
  lastHeartbeatAt?: string | null;
}

export function ListWorldExperienceServersItemFromJSON(json: any): ListWorldExperienceServersItem {
  return ListWorldExperienceServersItemFromJSONTyped(json, false);
}

export function ListWorldExperienceServersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceServersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'placeId': json['placeId'],
    'versionId': json['versionId'],
    'region': json['region'],
    'kind': json['kind'],
    'status': json['status'],
    'players': json['players'],
    'maxPlayers': json['maxPlayers'],
    'health': json['health'],
    'startedAt': !exists(json, 'startedAt') ? undefined : json['startedAt'],
    'lastHeartbeatAt': !exists(json, 'lastHeartbeatAt') ? undefined : json['lastHeartbeatAt'],
  };
}

export function ListWorldExperienceServersItemToJSON(value?: ListWorldExperienceServersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'placeId': value.placeId,
    'versionId': value.versionId,
    'region': value.region,
    'kind': value.kind,
    'status': value.status,
    'players': value.players,
    'maxPlayers': value.maxPlayers,
    'health': value.health,
    'startedAt': value.startedAt,
    'lastHeartbeatAt': value.lastHeartbeatAt,
  };
}

