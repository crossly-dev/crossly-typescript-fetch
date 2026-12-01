export interface CreateRentalBulkRentableItem {
	listingId: string;
	ok: boolean;
	platformListingId?: string | null;
	problem?: string | null;
}
export function CreateRentalBulkRentableItemFromJSON(json: any): CreateRentalBulkRentableItem {
	return CreateRentalBulkRentableItemFromJSONTyped(json, false);
}
export function CreateRentalBulkRentableItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalBulkRentableItem {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'ok': json['ok'],
		'platformListingId': json['platformListingId'] ?? undefined,
		'problem': json['problem'] ?? undefined,
	};
}
export function CreateRentalBulkRentableItemToJSON(value?: CreateRentalBulkRentableItem | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'ok': value.ok,
		'platformListingId': value.platformListingId,
		'problem': value.problem,
	};
}
