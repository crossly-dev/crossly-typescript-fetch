/** A listing to preview prices with: the first of the selection. */
export interface CreateListingBulkCrosspostPreflightResponseSample {
	listingId: string;
	title?: string | null;
	price?: string | null;
	currency?: string | null;
}
export function CreateListingBulkCrosspostPreflightResponseSampleFromJSON(json: any): CreateListingBulkCrosspostPreflightResponseSample {
	return CreateListingBulkCrosspostPreflightResponseSampleFromJSONTyped(json, false);
}
export function CreateListingBulkCrosspostPreflightResponseSampleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostPreflightResponseSample {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'title': json['title'] ?? undefined,
		'price': json['price'] ?? undefined,
		'currency': json['currency'] ?? undefined,
	};
}
export function CreateListingBulkCrosspostPreflightResponseSampleToJSON(value?: CreateListingBulkCrosspostPreflightResponseSample | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'title': value.title,
		'price': value.price,
		'currency': value.currency,
	};
}
