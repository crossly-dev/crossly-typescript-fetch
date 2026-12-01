export interface CreateRentalBulkRentableRequest {
	listingIds: Array<string>;
	options?: { [key: string]: any; };
	percentOfPriceBps?: number | null;
}
export function CreateRentalBulkRentableRequestFromJSON(json: any): CreateRentalBulkRentableRequest {
	return CreateRentalBulkRentableRequestFromJSONTyped(json, false);
}
export function CreateRentalBulkRentableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalBulkRentableRequest {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'],
		'options': json['options'] ?? undefined,
		'percentOfPriceBps': json['percentOfPriceBps'] ?? undefined,
	};
}
export function CreateRentalBulkRentableRequestToJSON(value?: CreateRentalBulkRentableRequest | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'options': value.options,
		'percentOfPriceBps': value.percentOfPriceBps,
	};
}
