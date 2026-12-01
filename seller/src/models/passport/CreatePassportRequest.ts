export interface CreatePassportRequest {
	platformListingId?: string;
	inventoryItemId?: string;
	tagUid?: string;
}
export function CreatePassportRequestFromJSON(json: any): CreatePassportRequest {
	return CreatePassportRequestFromJSONTyped(json, false);
}
export function CreatePassportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportRequest {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'tagUid': json['tagUid'] ?? undefined,
	};
}
export function CreatePassportRequestToJSON(value?: CreatePassportRequest | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'inventoryItemId': value.inventoryItemId,
		'tagUid': value.tagUid,
	};
}
