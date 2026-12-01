export interface ListVaultMarketFollowCopyWatchItemPerson {
	handle: any | null;
	displayName: string;
	avatarUrl?: any | null;
	profileUrl: any | null;
}
export function ListVaultMarketFollowCopyWatchItemPersonFromJSON(json: any): ListVaultMarketFollowCopyWatchItemPerson {
	return ListVaultMarketFollowCopyWatchItemPersonFromJSONTyped(json, false);
}
export function ListVaultMarketFollowCopyWatchItemPersonFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowCopyWatchItemPerson {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'displayName': json['displayName'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'profileUrl': json['profileUrl'],
	};
}
export function ListVaultMarketFollowCopyWatchItemPersonToJSON(value?: ListVaultMarketFollowCopyWatchItemPerson | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'profileUrl': value.profileUrl,
	};
}
