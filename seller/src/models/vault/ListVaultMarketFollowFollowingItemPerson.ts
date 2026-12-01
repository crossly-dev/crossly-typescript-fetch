export interface ListVaultMarketFollowFollowingItemPerson {
	handle: any | null;
	displayName: string;
	avatarUrl?: any | null;
	profileUrl: any | null;
}
export function ListVaultMarketFollowFollowingItemPersonFromJSON(json: any): ListVaultMarketFollowFollowingItemPerson {
	return ListVaultMarketFollowFollowingItemPersonFromJSONTyped(json, false);
}
export function ListVaultMarketFollowFollowingItemPersonFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFollowingItemPerson {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'displayName': json['displayName'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'profileUrl': json['profileUrl'],
	};
}
export function ListVaultMarketFollowFollowingItemPersonToJSON(value?: ListVaultMarketFollowFollowingItemPerson | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'profileUrl': value.profileUrl,
	};
}
