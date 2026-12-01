export interface ListVaultMarketFollowLeaderboardsItemPerson {
	handle: any | null;
	displayName: string;
	avatarUrl?: any | null;
	profileUrl: any | null;
}
export function ListVaultMarketFollowLeaderboardsItemPersonFromJSON(json: any): ListVaultMarketFollowLeaderboardsItemPerson {
	return ListVaultMarketFollowLeaderboardsItemPersonFromJSONTyped(json, false);
}
export function ListVaultMarketFollowLeaderboardsItemPersonFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowLeaderboardsItemPerson {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'displayName': json['displayName'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'profileUrl': json['profileUrl'],
	};
}
export function ListVaultMarketFollowLeaderboardsItemPersonToJSON(value?: ListVaultMarketFollowLeaderboardsItemPerson | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'profileUrl': value.profileUrl,
	};
}
