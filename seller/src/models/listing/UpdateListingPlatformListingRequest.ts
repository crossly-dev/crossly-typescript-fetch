export interface UpdateListingPlatformListingRequest {
	price: number;
}
export function UpdateListingPlatformListingRequestFromJSON(json: any): UpdateListingPlatformListingRequest {
	return UpdateListingPlatformListingRequestFromJSONTyped(json, false);
}
export function UpdateListingPlatformListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingPlatformListingRequest {
	if (json == null) return json;
	return {
		'price': json['price'],
	};
}
export function UpdateListingPlatformListingRequestToJSON(value?: UpdateListingPlatformListingRequest | null): any {
	if (value == null) return value;
	return {
		'price': value.price,
	};
}
