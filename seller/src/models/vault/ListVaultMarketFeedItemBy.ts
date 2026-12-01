export interface ListVaultMarketFeedItemBy {
	handle: any | null;
	displayName: string;
	avatarUrl?: any | null;
	profileUrl: any | null;
}
export function ListVaultMarketFeedItemByFromJSON(json: any): ListVaultMarketFeedItemBy {
	return ListVaultMarketFeedItemByFromJSONTyped(json, false);
}
export function ListVaultMarketFeedItemByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFeedItemBy {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'displayName': json['displayName'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'profileUrl': json['profileUrl'],
	};
}
export function ListVaultMarketFeedItemByToJSON(value?: ListVaultMarketFeedItemBy | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'profileUrl': value.profileUrl,
	};
}
