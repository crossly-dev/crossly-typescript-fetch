export interface GetListingReadinessResponsePlatforms {
	platform: string;
	ready: boolean;
	/** What the marketplace still needs ([] when ready). */
	missing: Array<{ [key: string]: any; }>;
	/** "Can't list on Mercari: missing shipping charge and ship-from ZIP." — null when ready. Seller-safe text. */
	reason?: string | null;
	/** Where the seller fixes it (the first missing kind's policy page), null when ready. */
	fixPath?: string | null;
}
export function GetListingReadinessResponsePlatformsFromJSON(json: any): GetListingReadinessResponsePlatforms {
	return GetListingReadinessResponsePlatformsFromJSONTyped(json, false);
}
export function GetListingReadinessResponsePlatformsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingReadinessResponsePlatforms {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'ready': json['ready'],
		'missing': json['missing'],
		'reason': json['reason'] ?? undefined,
		'fixPath': json['fixPath'] ?? undefined,
	};
}
export function GetListingReadinessResponsePlatformsToJSON(value?: GetListingReadinessResponsePlatforms | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'ready': value.ready,
		'missing': value.missing,
		'reason': value.reason,
		'fixPath': value.fixPath,
	};
}
