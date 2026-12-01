export interface UpdateBrandDropListingRequest {
	listingIds: Array<string>;
}
export function UpdateBrandDropListingRequestFromJSON(json: any): UpdateBrandDropListingRequest {
	return UpdateBrandDropListingRequestFromJSONTyped(json, false);
}
export function UpdateBrandDropListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandDropListingRequest {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'],
	};
}
export function UpdateBrandDropListingRequestToJSON(value?: UpdateBrandDropListingRequest | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
	};
}
