export interface CreateListingBulkDuplicateRequest {
	ids: Array<string>;
	/** Copy the photos and video (default true). */
	keepPhotos?: boolean;
	/** Copy the per-marketplace overrides (default true). */
	keepPlatformOverrides?: boolean;
	/** Leave the copy's SKU empty (default true); false keeps the original's. */
	resetSku?: boolean;
	/** 'none' (default) no inventory item, 'same' share the original's stock, 'new' a new item per copy. */
	inventory?: CreateListingBulkDuplicateRequestInventoryEnum;
}
export enum CreateListingBulkDuplicateRequestInventoryEnum {
	Same = 'same',
	New = 'new',
	None = 'none'
}
export function CreateListingBulkDuplicateRequestFromJSON(json: any): CreateListingBulkDuplicateRequest {
	return CreateListingBulkDuplicateRequestFromJSONTyped(json, false);
}
export function CreateListingBulkDuplicateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkDuplicateRequest {
	if (json == null) return json;
	return {
		'ids': json['ids'],
		'keepPhotos': json['keepPhotos'] ?? undefined,
		'keepPlatformOverrides': json['keepPlatformOverrides'] ?? undefined,
		'resetSku': json['resetSku'] ?? undefined,
		'inventory': json['inventory'] ?? undefined,
	};
}
export function CreateListingBulkDuplicateRequestToJSON(value?: CreateListingBulkDuplicateRequest | null): any {
	if (value == null) return value;
	return {
		'ids': value.ids,
		'keepPhotos': value.keepPhotos,
		'keepPlatformOverrides': value.keepPlatformOverrides,
		'resetSku': value.resetSku,
		'inventory': value.inventory,
	};
}
