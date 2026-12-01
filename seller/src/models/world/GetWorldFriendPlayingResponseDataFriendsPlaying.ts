import { exists, mapValues } from '../../runtime.ts';
/**
 * What they are in right now, when it is an experience the launcher lists.
 */
export interface GetWorldFriendPlayingResponseDataFriendsPlaying {
  key: string;
  title: string;
  href: string;
  thumbnail?: string | null;
  joinable: boolean;
}

export function GetWorldFriendPlayingResponseDataFriendsPlayingFromJSON(json: any): GetWorldFriendPlayingResponseDataFriendsPlaying {
  return GetWorldFriendPlayingResponseDataFriendsPlayingFromJSONTyped(json, false);
}

export function GetWorldFriendPlayingResponseDataFriendsPlayingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFriendPlayingResponseDataFriendsPlaying {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'title': json['title'],
    'href': json['href'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'joinable': json['joinable'],
  };
}

export function GetWorldFriendPlayingResponseDataFriendsPlayingToJSON(value?: GetWorldFriendPlayingResponseDataFriendsPlaying | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'title': value.title,
    'href': value.href,
    'thumbnail': value.thumbnail,
    'joinable': value.joinable,
  };
}

