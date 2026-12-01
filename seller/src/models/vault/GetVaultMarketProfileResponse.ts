export interface GetVaultMarketProfileResponse {
	isPublic: boolean;
	showBuys: boolean;
	publicSince?: string | null;
	handle?: string | null;
	profileUrl?: string | null;
	followers: number;
}
export function GetVaultMarketProfileResponseFromJSON(json: any): GetVaultMarketProfileResponse {
	return GetVaultMarketProfileResponseFromJSONTyped(json, false);
}
export function GetVaultMarketProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProfileResponse {
	if (json == null) return json;
	return {
		'isPublic': json['isPublic'],
		'showBuys': json['showBuys'],
		'publicSince': json['publicSince'] ?? undefined,
		'handle': json['handle'] ?? undefined,
		'profileUrl': json['profileUrl'] ?? undefined,
		'followers': json['followers'],
	};
}
export function GetVaultMarketProfileResponseToJSON(value?: GetVaultMarketProfileResponse | null): any {
	if (value == null) return value;
	return {
		'isPublic': value.isPublic,
		'showBuys': value.showBuys,
		'publicSince': value.publicSince,
		'handle': value.handle,
		'profileUrl': value.profileUrl,
		'followers': value.followers,
	};
}
