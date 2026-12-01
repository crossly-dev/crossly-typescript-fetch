import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldFriendPlayingResponseData,
  GetWorldFriendPlayingResponseDataFromJSON,
  GetWorldFriendPlayingResponseDataFromJSONTyped,
  GetWorldFriendPlayingResponseDataToJSON,
} from './GetWorldFriendPlayingResponseData.ts';

export interface GetWorldFriendPlayingResponse {
  data: GetWorldFriendPlayingResponseData;
}

export function GetWorldFriendPlayingResponseFromJSON(json: any): GetWorldFriendPlayingResponse {
  return GetWorldFriendPlayingResponseFromJSONTyped(json, false);
}

export function GetWorldFriendPlayingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFriendPlayingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldFriendPlayingResponseDataFromJSON(json['data']),
  };
}

export function GetWorldFriendPlayingResponseToJSON(value?: GetWorldFriendPlayingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldFriendPlayingResponseDataToJSON(value.data),
  };
}

