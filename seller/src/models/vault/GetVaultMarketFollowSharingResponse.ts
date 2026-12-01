import { GetVaultMarketFollowSharingResponseExplain, GetVaultMarketFollowSharingResponseExplainFromJSON, GetVaultMarketFollowSharingResponseExplainToJSON } from './GetVaultMarketFollowSharingResponseExplain.ts';
import { GetVaultMarketFollowSharingResponseSharing, GetVaultMarketFollowSharingResponseSharingFromJSON, GetVaultMarketFollowSharingResponseSharingToJSON } from './GetVaultMarketFollowSharingResponseSharing.ts';
import { GetVaultMarketFollowSharingResponseSince, GetVaultMarketFollowSharingResponseSinceFromJSON, GetVaultMarketFollowSharingResponseSinceToJSON } from './GetVaultMarketFollowSharingResponseSince.ts';
export interface GetVaultMarketFollowSharingResponse {
	isPublic: boolean;
	showBuys: boolean;
	handle?: string | null;
	profileUrl?: string | null;
	followers: number;
	copyWatchers: number;
	sharing: GetVaultMarketFollowSharingResponseSharing;
	since: GetVaultMarketFollowSharingResponseSince;
	explain: GetVaultMarketFollowSharingResponseExplain;
}
export function GetVaultMarketFollowSharingResponseFromJSON(json: any): GetVaultMarketFollowSharingResponse {
	return GetVaultMarketFollowSharingResponseFromJSONTyped(json, false);
}
export function GetVaultMarketFollowSharingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFollowSharingResponse {
	if (json == null) return json;
	return {
		'isPublic': json['isPublic'],
		'showBuys': json['showBuys'],
		'handle': json['handle'] ?? undefined,
		'profileUrl': json['profileUrl'] ?? undefined,
		'followers': json['followers'],
		'copyWatchers': json['copyWatchers'],
		'sharing': GetVaultMarketFollowSharingResponseSharingFromJSON(json['sharing']),
		'since': GetVaultMarketFollowSharingResponseSinceFromJSON(json['since']),
		'explain': GetVaultMarketFollowSharingResponseExplainFromJSON(json['explain']),
	};
}
export function GetVaultMarketFollowSharingResponseToJSON(value?: GetVaultMarketFollowSharingResponse | null): any {
	if (value == null) return value;
	return {
		'isPublic': value.isPublic,
		'showBuys': value.showBuys,
		'handle': value.handle,
		'profileUrl': value.profileUrl,
		'followers': value.followers,
		'copyWatchers': value.copyWatchers,
		'sharing': GetVaultMarketFollowSharingResponseSharingToJSON(value.sharing),
		'since': GetVaultMarketFollowSharingResponseSinceToJSON(value.since),
		'explain': GetVaultMarketFollowSharingResponseExplainToJSON(value.explain),
	};
}
