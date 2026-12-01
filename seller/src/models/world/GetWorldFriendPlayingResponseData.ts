import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldFriendPlayingResponseDataFriends,
  GetWorldFriendPlayingResponseDataFriendsFromJSON,
  GetWorldFriendPlayingResponseDataFriendsFromJSONTyped,
  GetWorldFriendPlayingResponseDataFriendsToJSON,
} from './GetWorldFriendPlayingResponseDataFriends.ts';

export interface GetWorldFriendPlayingResponseData {
  friends: Array<GetWorldFriendPlayingResponseDataFriends>;
  playing: number;
}

export function GetWorldFriendPlayingResponseDataFromJSON(json: any): GetWorldFriendPlayingResponseData {
  return GetWorldFriendPlayingResponseDataFromJSONTyped(json, false);
}

export function GetWorldFriendPlayingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFriendPlayingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'friends': ((json['friends'] as Array<any>).map(GetWorldFriendPlayingResponseDataFriendsFromJSON)),
    'playing': json['playing'],
  };
}

export function GetWorldFriendPlayingResponseDataToJSON(value?: GetWorldFriendPlayingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'friends': ((value.friends as Array<any>).map(GetWorldFriendPlayingResponseDataFriendsToJSON)),
    'playing': value.playing,
  };
}

