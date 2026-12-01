export interface CreateOrderLinkListingRequest {
	listingId: string;
	platformListingId?: string;
}
export function CreateOrderLinkListingRequestFromJSON(json: any): CreateOrderLinkListingRequest {
	return CreateOrderLinkListingRequestFromJSONTyped(json, false);
}
export function CreateOrderLinkListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLinkListingRequest {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'platformListingId': json['platformListingId'] ?? undefined,
	};
}
export function CreateOrderLinkListingRequestToJSON(value?: CreateOrderLinkListingRequest | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'platformListingId': value.platformListingId,
	};
}
