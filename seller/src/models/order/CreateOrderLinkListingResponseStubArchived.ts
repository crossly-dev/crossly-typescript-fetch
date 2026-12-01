export interface CreateOrderLinkListingResponseStubArchived {
	listingId: string;
	platformListingId?: string | null;
	inventoryItemId?: string | null;
}
export function CreateOrderLinkListingResponseStubArchivedFromJSON(json: any): CreateOrderLinkListingResponseStubArchived {
	return CreateOrderLinkListingResponseStubArchivedFromJSONTyped(json, false);
}
export function CreateOrderLinkListingResponseStubArchivedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLinkListingResponseStubArchived {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'platformListingId': json['platformListingId'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
	};
}
export function CreateOrderLinkListingResponseStubArchivedToJSON(value?: CreateOrderLinkListingResponseStubArchived | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'platformListingId': value.platformListingId,
		'inventoryItemId': value.inventoryItemId,
	};
}
