import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldFriendPlayingResponseDataFriendsPlaying,
  GetWorldFriendPlayingResponseDataFriendsPlayingFromJSON,
  GetWorldFriendPlayingResponseDataFriendsPlayingFromJSONTyped,
  GetWorldFriendPlayingResponseDataFriendsPlayingToJSON,
} from './GetWorldFriendPlayingResponseDataFriendsPlaying.ts';

export interface GetWorldFriendPlayingResponseDataFriends {
  userId: string;
  name: string;
  avatarUrl?: string | null;
  playing?: GetWorldFriendPlayingResponseDataFriendsPlaying | null;
}

export function GetWorldFriendPlayingResponseDataFriendsFromJSON(json: any): GetWorldFriendPlayingResponseDataFriends {
  return GetWorldFriendPlayingResponseDataFriendsFromJSONTyped(json, false);
}

export function GetWorldFriendPlayingResponseDataFriendsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFriendPlayingResponseDataFriends {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'playing': !exists(json, 'playing') ? undefined : GetWorldFriendPlayingResponseDataFriendsPlayingFromJSON(json['playing']),
  };
}

export function GetWorldFriendPlayingResponseDataFriendsToJSON(value?: GetWorldFriendPlayingResponseDataFriends | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'avatarUrl': value.avatarUrl,
    'playing': GetWorldFriendPlayingResponseDataFriendsPlayingToJSON(value.playing),
  };
}

