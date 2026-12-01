export interface CreateListingDuplicateResponseCopies {
	listingId: string;
	inventoryItemId?: string | null;
}
export function CreateListingDuplicateResponseCopiesFromJSON(json: any): CreateListingDuplicateResponseCopies {
	return CreateListingDuplicateResponseCopiesFromJSONTyped(json, false);
}
export function CreateListingDuplicateResponseCopiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDuplicateResponseCopies {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
	};
}
export function CreateListingDuplicateResponseCopiesToJSON(value?: CreateListingDuplicateResponseCopies | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'inventoryItemId': value.inventoryItemId,
	};
}
