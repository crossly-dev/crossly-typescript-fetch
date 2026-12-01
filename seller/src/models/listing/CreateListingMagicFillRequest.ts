export interface CreateListingMagicFillRequest {
	platform: string;
	/**
	 * Seller's own words, treated as authoritative by the category + facet
	 * pickers. See services/listings/magic-fill.ts.
	 */
	note?: string;
}
export function CreateListingMagicFillRequestFromJSON(json: any): CreateListingMagicFillRequest {
	return CreateListingMagicFillRequestFromJSONTyped(json, false);
}
export function CreateListingMagicFillRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMagicFillRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateListingMagicFillRequestToJSON(value?: CreateListingMagicFillRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'note': value.note,
	};
}
