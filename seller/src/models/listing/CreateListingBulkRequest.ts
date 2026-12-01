export interface CreateListingBulkRequest {
	items: Array<any>;
}
export function CreateListingBulkRequestFromJSON(json: any): CreateListingBulkRequest {
	return CreateListingBulkRequestFromJSONTyped(json, false);
}
export function CreateListingBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkRequest {
	if (json == null) return json;
	return {
		'items': json['items'],
	};
}
export function CreateListingBulkRequestToJSON(value?: CreateListingBulkRequest | null): any {
	if (value == null) return value;
	return {
		'items': value.items,
	};
}
