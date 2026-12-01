export interface DeleteWorldMarketListingResponseData {
	cancelled?: boolean;
	withdrawn?: boolean;
}
export function DeleteWorldMarketListingResponseDataFromJSON(json: any): DeleteWorldMarketListingResponseData {
	return DeleteWorldMarketListingResponseDataFromJSONTyped(json, false);
}
export function DeleteWorldMarketListingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldMarketListingResponseData {
	if (json == null) return json;
	return {
		'cancelled': json['cancelled'] ?? undefined,
		'withdrawn': json['withdrawn'] ?? undefined,
	};
}
export function DeleteWorldMarketListingResponseDataToJSON(value?: DeleteWorldMarketListingResponseData | null): any {
	if (value == null) return value;
	return {
		'cancelled': value.cancelled,
		'withdrawn': value.withdrawn,
	};
}
