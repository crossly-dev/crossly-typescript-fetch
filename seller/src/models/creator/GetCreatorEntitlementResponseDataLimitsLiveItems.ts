export interface GetCreatorEntitlementResponseDataLimitsLiveItems {
	/** null = unlimited */
	limit?: number | null;
	used?: number;
	/** null = unlimited */
	remaining?: number | null;
}
export function GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSON(json: any): GetCreatorEntitlementResponseDataLimitsLiveItems {
	return GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSONTyped(json, false);
}
export function GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorEntitlementResponseDataLimitsLiveItems {
	if (json == null) return json;
	return {
		'limit': json['limit'] ?? undefined,
		'used': json['used'] ?? undefined,
		'remaining': json['remaining'] ?? undefined,
	};
}
export function GetCreatorEntitlementResponseDataLimitsLiveItemsToJSON(value?: GetCreatorEntitlementResponseDataLimitsLiveItems | null): any {
	if (value == null) return value;
	return {
		'limit': value.limit,
		'used': value.used,
		'remaining': value.remaining,
	};
}
