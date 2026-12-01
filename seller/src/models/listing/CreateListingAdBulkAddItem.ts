export interface CreateListingAdBulkAddItem {
	listingId: string;
	platformListingId?: string | null;
	ok: boolean;
	status: string;
	error?: string | null;
	/** not_live: the listing has no active row on that marketplace (the form then keeps the intent for publish). */
	code?: string | null;
}
export function CreateListingAdBulkAddItemFromJSON(json: any): CreateListingAdBulkAddItem {
	return CreateListingAdBulkAddItemFromJSONTyped(json, false);
}
export function CreateListingAdBulkAddItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdBulkAddItem {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'platformListingId': json['platformListingId'] ?? undefined,
		'ok': json['ok'],
		'status': json['status'],
		'error': json['error'] ?? undefined,
		'code': json['code'] ?? undefined,
	};
}
export function CreateListingAdBulkAddItemToJSON(value?: CreateListingAdBulkAddItem | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'platformListingId': value.platformListingId,
		'ok': value.ok,
		'status': value.status,
		'error': value.error,
		'code': value.code,
	};
}
