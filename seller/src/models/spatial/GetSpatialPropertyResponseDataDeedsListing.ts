export interface GetSpatialPropertyResponseDataDeedsListing {
	id: string;
	deedId: string;
	priceCents: number;
}
export function GetSpatialPropertyResponseDataDeedsListingFromJSON(json: any): GetSpatialPropertyResponseDataDeedsListing {
	return GetSpatialPropertyResponseDataDeedsListingFromJSONTyped(json, false);
}
export function GetSpatialPropertyResponseDataDeedsListingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPropertyResponseDataDeedsListing {
	if (json == null) return json;
	return {
		'id': json['id'],
		'deedId': json['deedId'],
		'priceCents': json['priceCents'],
	};
}
export function GetSpatialPropertyResponseDataDeedsListingToJSON(value?: GetSpatialPropertyResponseDataDeedsListing | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'deedId': value.deedId,
		'priceCents': value.priceCents,
	};
}
