import { GetVaultMarketProfileByHandleResponseOneOfHoldings, GetVaultMarketProfileByHandleResponseOneOfHoldingsFromJSON, GetVaultMarketProfileByHandleResponseOneOfHoldingsToJSON } from './GetVaultMarketProfileByHandleResponseOneOfHoldings.ts';
import { GetVaultMarketProfileByHandleResponseOneOfRecentBuys, GetVaultMarketProfileByHandleResponseOneOfRecentBuysFromJSON, GetVaultMarketProfileByHandleResponseOneOfRecentBuysToJSON } from './GetVaultMarketProfileByHandleResponseOneOfRecentBuys.ts';
export interface GetVaultMarketProfileByHandleResponse {
	handle: string;
	moved: boolean;
	publicSince?: string | null;
	markets: number;
	holdings: Array<GetVaultMarketProfileByHandleResponseOneOfHoldings>;
	followers: number;
	following: boolean;
	isMe: boolean;
	recentBuys: Array<GetVaultMarketProfileByHandleResponseOneOfRecentBuys>;
	displayName: string;
	avatarUrl?: any | null;
	profileUrl: any | null;
}
export function GetVaultMarketProfileByHandleResponseFromJSON(json: any): GetVaultMarketProfileByHandleResponse {
	return GetVaultMarketProfileByHandleResponseFromJSONTyped(json, false);
}
export function GetVaultMarketProfileByHandleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProfileByHandleResponse {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'moved': json['moved'],
		'publicSince': json['publicSince'] ?? undefined,
		'markets': json['markets'],
		'holdings': ((json['holdings'] as Array<any>).map(GetVaultMarketProfileByHandleResponseOneOfHoldingsFromJSON)),
		'followers': json['followers'],
		'following': json['following'],
		'isMe': json['isMe'],
		'recentBuys': ((json['recentBuys'] as Array<any>).map(GetVaultMarketProfileByHandleResponseOneOfRecentBuysFromJSON)),
		'displayName': json['displayName'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'profileUrl': json['profileUrl'],
	};
}
export function GetVaultMarketProfileByHandleResponseToJSON(value?: GetVaultMarketProfileByHandleResponse | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'moved': value.moved,
		'publicSince': value.publicSince,
		'markets': value.markets,
		'holdings': ((value.holdings as Array<any>).map(GetVaultMarketProfileByHandleResponseOneOfHoldingsToJSON)),
		'followers': value.followers,
		'following': value.following,
		'isMe': value.isMe,
		'recentBuys': ((value.recentBuys as Array<any>).map(GetVaultMarketProfileByHandleResponseOneOfRecentBuysToJSON)),
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'profileUrl': value.profileUrl,
	};
}
