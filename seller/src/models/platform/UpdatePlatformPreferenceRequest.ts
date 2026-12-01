export interface UpdatePlatformPreferenceRequest {
	freeListingTier?: number | null;
	respectFreeQuota?: boolean;
}
export function UpdatePlatformPreferenceRequestFromJSON(json: any): UpdatePlatformPreferenceRequest {
	return UpdatePlatformPreferenceRequestFromJSONTyped(json, false);
}
export function UpdatePlatformPreferenceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePlatformPreferenceRequest {
	if (json == null) return json;
	return {
		'freeListingTier': json['freeListingTier'] ?? undefined,
		'respectFreeQuota': json['respectFreeQuota'] ?? undefined,
	};
}
export function UpdatePlatformPreferenceRequestToJSON(value?: UpdatePlatformPreferenceRequest | null): any {
	if (value == null) return value;
	return {
		'freeListingTier': value.freeListingTier,
		'respectFreeQuota': value.respectFreeQuota,
	};
}
