/** The segment the figures are for. `priceCents` is the median of the scored prices. */
export interface CreateListingMarketplaceFitResponseSegment {
	category?: string | null;
	brand?: string | null;
	priceCents?: number | null;
	listings: number;
}
export function CreateListingMarketplaceFitResponseSegmentFromJSON(json: any): CreateListingMarketplaceFitResponseSegment {
	return CreateListingMarketplaceFitResponseSegmentFromJSONTyped(json, false);
}
export function CreateListingMarketplaceFitResponseSegmentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMarketplaceFitResponseSegment {
	if (json == null) return json;
	return {
		'category': json['category'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'listings': json['listings'],
	};
}
export function CreateListingMarketplaceFitResponseSegmentToJSON(value?: CreateListingMarketplaceFitResponseSegment | null): any {
	if (value == null) return value;
	return {
		'category': value.category,
		'brand': value.brand,
		'priceCents': value.priceCents,
		'listings': value.listings,
	};
}
