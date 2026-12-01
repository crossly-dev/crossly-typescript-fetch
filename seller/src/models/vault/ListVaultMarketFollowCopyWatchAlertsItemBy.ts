export interface ListVaultMarketFollowCopyWatchAlertsItemBy {
	handle: any | null;
	displayName: string;
	avatarUrl?: any | null;
	profileUrl: any | null;
}
export function ListVaultMarketFollowCopyWatchAlertsItemByFromJSON(json: any): ListVaultMarketFollowCopyWatchAlertsItemBy {
	return ListVaultMarketFollowCopyWatchAlertsItemByFromJSONTyped(json, false);
}
export function ListVaultMarketFollowCopyWatchAlertsItemByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowCopyWatchAlertsItemBy {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'displayName': json['displayName'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'profileUrl': json['profileUrl'],
	};
}
export function ListVaultMarketFollowCopyWatchAlertsItemByToJSON(value?: ListVaultMarketFollowCopyWatchAlertsItemBy | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'profileUrl': value.profileUrl,
	};
}
