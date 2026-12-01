export interface UpdateListingPlatformListingResponseData {
	jobId?: string | null;
	price: string;
	currency?: string | null;
	marketplaceId?: string | null;
}
export function UpdateListingPlatformListingResponseDataFromJSON(json: any): UpdateListingPlatformListingResponseData {
	return UpdateListingPlatformListingResponseDataFromJSONTyped(json, false);
}
export function UpdateListingPlatformListingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingPlatformListingResponseData {
	if (json == null) return json;
	return {
		'jobId': json['jobId'] ?? undefined,
		'price': json['price'],
		'currency': json['currency'] ?? undefined,
		'marketplaceId': json['marketplaceId'] ?? undefined,
	};
}
export function UpdateListingPlatformListingResponseDataToJSON(value?: UpdateListingPlatformListingResponseData | null): any {
	if (value == null) return value;
	return {
		'jobId': value.jobId,
		'price': value.price,
		'currency': value.currency,
		'marketplaceId': value.marketplaceId,
	};
}
