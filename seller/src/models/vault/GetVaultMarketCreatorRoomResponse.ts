import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketCreatorRoomResponseRoom,
  GetVaultMarketCreatorRoomResponseRoomFromJSON,
  GetVaultMarketCreatorRoomResponseRoomFromJSONTyped,
  GetVaultMarketCreatorRoomResponseRoomToJSON,
} from './GetVaultMarketCreatorRoomResponseRoom.ts';

export interface GetVaultMarketCreatorRoomResponse {
  room?: GetVaultMarketCreatorRoomResponseRoom | null;
  profilePublic: boolean;
  handle?: string | null;
}

export function GetVaultMarketCreatorRoomResponseFromJSON(json: any): GetVaultMarketCreatorRoomResponse {
  return GetVaultMarketCreatorRoomResponseFromJSONTyped(json, false);
}

export function GetVaultMarketCreatorRoomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreatorRoomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'room': !exists(json, 'room') ? undefined : GetVaultMarketCreatorRoomResponseRoomFromJSON(json['room']),
    'profilePublic': json['profilePublic'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
  };
}

export function GetVaultMarketCreatorRoomResponseToJSON(value?: GetVaultMarketCreatorRoomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'room': GetVaultMarketCreatorRoomResponseRoomToJSON(value.room),
    'profilePublic': value.profilePublic,
    'handle': value.handle,
  };
}

