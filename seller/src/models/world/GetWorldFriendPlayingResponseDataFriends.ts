import { exists } from '../../runtime.ts';
import { GetWorldFriendPlayingResponseDataFriendsPlaying, GetWorldFriendPlayingResponseDataFriendsPlayingFromJSON, GetWorldFriendPlayingResponseDataFriendsPlayingToJSON } from './GetWorldFriendPlayingResponseDataFriendsPlaying.ts';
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
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'name': json['name'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'playing': !exists(json, 'playing') ? undefined : GetWorldFriendPlayingResponseDataFriendsPlayingFromJSON(json['playing']),
	};
}
export function GetWorldFriendPlayingResponseDataFriendsToJSON(value?: GetWorldFriendPlayingResponseDataFriends | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'name': value.name,
		'avatarUrl': value.avatarUrl,
		'playing': GetWorldFriendPlayingResponseDataFriendsPlayingToJSON(value.playing),
	};
}
