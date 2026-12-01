export interface ListVaultMarketFollowFeedItemBy {
	handle: any | null;
	displayName: string;
	avatarUrl?: any | null;
	profileUrl: any | null;
}
export function ListVaultMarketFollowFeedItemByFromJSON(json: any): ListVaultMarketFollowFeedItemBy {
	return ListVaultMarketFollowFeedItemByFromJSONTyped(json, false);
}
export function ListVaultMarketFollowFeedItemByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFeedItemBy {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'displayName': json['displayName'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'profileUrl': json['profileUrl'],
	};
}
export function ListVaultMarketFollowFeedItemByToJSON(value?: ListVaultMarketFollowFeedItemBy | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'profileUrl': value.profileUrl,
	};
}
