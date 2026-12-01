import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceJoinRequest {
  placeId?: string;
  followUserId?: string;
  reservedCode?: string;
  /**
   * Studio cloud playtest: join this test version of the place (owner only).
   */
  testVersionId?: string;
  /**
   * A public server picked from the game page's server list (409 server_full / server_gone when it cannot take you).
   */
  serverId?: string;
  /**
   * The client joining (analytics breakdowns + live-ops platform targeting).
   */
  platform?: CreateWorldExperienceJoinRequestPlatformEnum;
  /**
   * The client runs LocalScripts (03 §3.2): a Crossly World build with the client script engine.
   */
  clientScripts?: boolean;
  /**
   * Where the player came from: plaza, search, share, listing, notification, friend, … (acquisition reports).
   */
  source?: string;
  /**
   * Round trips the client measured per region (GET …/worlds/regions probe URLs), ms: the join routes to the nearest region with room.
   */
  pings?: { [key: string]: any; };
}

export enum CreateWorldExperienceJoinRequestPlatformEnum {
  App = 'app',
  Web = 'web',
  Godot = 'godot'
}

export function CreateWorldExperienceJoinRequestFromJSON(json: any): CreateWorldExperienceJoinRequest {
  return CreateWorldExperienceJoinRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceJoinRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceJoinRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'placeId': !exists(json, 'placeId') ? undefined : json['placeId'],
    'followUserId': !exists(json, 'followUserId') ? undefined : json['followUserId'],
    'reservedCode': !exists(json, 'reservedCode') ? undefined : json['reservedCode'],
    'testVersionId': !exists(json, 'testVersionId') ? undefined : json['testVersionId'],
    'serverId': !exists(json, 'serverId') ? undefined : json['serverId'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'clientScripts': !exists(json, 'clientScripts') ? undefined : json['clientScripts'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'pings': !exists(json, 'pings') ? undefined : json['pings'],
  };
}

export function CreateWorldExperienceJoinRequestToJSON(value?: CreateWorldExperienceJoinRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'placeId': value.placeId,
    'followUserId': value.followUserId,
    'reservedCode': value.reservedCode,
    'testVersionId': value.testVersionId,
    'serverId': value.serverId,
    'platform': value.platform,
    'clientScripts': value.clientScripts,
    'source': value.source,
    'pings': value.pings,
  };
}

