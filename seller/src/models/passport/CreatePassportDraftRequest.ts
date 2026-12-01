export interface CreatePassportDraftRequest {
	inventoryItemIds?: Array<string>;
	platformListingIds?: Array<string>;
}
export function CreatePassportDraftRequestFromJSON(json: any): CreatePassportDraftRequest {
	return CreatePassportDraftRequestFromJSONTyped(json, false);
}
export function CreatePassportDraftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportDraftRequest {
	if (json == null) return json;
	return {
		'inventoryItemIds': json['inventoryItemIds'] ?? undefined,
		'platformListingIds': json['platformListingIds'] ?? undefined,
	};
}
export function CreatePassportDraftRequestToJSON(value?: CreatePassportDraftRequest | null): any {
	if (value == null) return value;
	return {
		'inventoryItemIds': value.inventoryItemIds,
		'platformListingIds': value.platformListingIds,
	};
}
