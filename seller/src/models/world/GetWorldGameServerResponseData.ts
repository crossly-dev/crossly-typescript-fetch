import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameServerResponseDataPrivateServers,
  GetWorldGameServerResponseDataPrivateServersFromJSON,
  GetWorldGameServerResponseDataPrivateServersFromJSONTyped,
  GetWorldGameServerResponseDataPrivateServersToJSON,
} from './GetWorldGameServerResponseDataPrivateServers.ts';
import {
  GetWorldGameServerResponseDataServers,
  GetWorldGameServerResponseDataServersFromJSON,
  GetWorldGameServerResponseDataServersFromJSONTyped,
  GetWorldGameServerResponseDataServersToJSON,
} from './GetWorldGameServerResponseDataServers.ts';

export interface GetWorldGameServerResponseData {
  key: string;
  experienceId: string;
  generatedAt: string;
  /**
   * Public servers, friends' first, then the fullest that still has room, full ones last.
   */
  servers: Array<GetWorldGameServerResponseDataServers>;
  /**
   * Live public servers in all (the list is capped).
   */
  total: number;
  privateServers: Array<GetWorldGameServerResponseDataPrivateServers>;
}

export function GetWorldGameServerResponseDataFromJSON(json: any): GetWorldGameServerResponseData {
  return GetWorldGameServerResponseDataFromJSONTyped(json, false);
}

export function GetWorldGameServerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameServerResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'experienceId': json['experienceId'],
    'generatedAt': json['generatedAt'],
    'servers': ((json['servers'] as Array<any>).map(GetWorldGameServerResponseDataServersFromJSON)),
    'total': json['total'],
    'privateServers': ((json['privateServers'] as Array<any>).map(GetWorldGameServerResponseDataPrivateServersFromJSON)),
  };
}

export function GetWorldGameServerResponseDataToJSON(value?: GetWorldGameServerResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'experienceId': value.experienceId,
    'generatedAt': value.generatedAt,
    'servers': ((value.servers as Array<any>).map(GetWorldGameServerResponseDataServersToJSON)),
    'total': value.total,
    'privateServers': ((value.privateServers as Array<any>).map(GetWorldGameServerResponseDataPrivateServersToJSON)),
  };
}

