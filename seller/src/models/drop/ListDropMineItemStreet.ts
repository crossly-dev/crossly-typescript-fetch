/** Where on the street the line stands, when the seller has a street address. */
export interface ListDropMineItemStreet {
	slug: string;
	plotIndex?: number | null;
	stallSpotIndex?: number | null;
}
export function ListDropMineItemStreetFromJSON(json: any): ListDropMineItemStreet {
	return ListDropMineItemStreetFromJSONTyped(json, false);
}
export function ListDropMineItemStreetFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDropMineItemStreet {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'plotIndex': json['plotIndex'] ?? undefined,
		'stallSpotIndex': json['stallSpotIndex'] ?? undefined,
	};
}
export function ListDropMineItemStreetToJSON(value?: ListDropMineItemStreet | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'plotIndex': value.plotIndex,
		'stallSpotIndex': value.stallSpotIndex,
	};
}
