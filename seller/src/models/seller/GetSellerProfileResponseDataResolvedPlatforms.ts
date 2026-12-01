export interface GetSellerProfileResponseDataResolvedPlatforms {
	platform: string;
	username?: string | null;
	shopUrl?: string | null;
	/** Set when a team owner's account feeds it ("with Jo's Kicks"). */
	viaOwnerHandle?: string | null;
	/** Per-platform stats keyed by statRefId (platforms block). */
	stats?: { [key: string]: any; } | null;
}
export function GetSellerProfileResponseDataResolvedPlatformsFromJSON(json: any): GetSellerProfileResponseDataResolvedPlatforms {
	return GetSellerProfileResponseDataResolvedPlatformsFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataResolvedPlatformsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedPlatforms {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'username': json['username'] ?? undefined,
		'shopUrl': json['shopUrl'] ?? undefined,
		'viaOwnerHandle': json['viaOwnerHandle'] ?? undefined,
		'stats': json['stats'] ?? undefined,
	};
}
export function GetSellerProfileResponseDataResolvedPlatformsToJSON(value?: GetSellerProfileResponseDataResolvedPlatforms | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'username': value.username,
		'shopUrl': value.shopUrl,
		'viaOwnerHandle': value.viaOwnerHandle,
		'stats': value.stats,
	};
}
