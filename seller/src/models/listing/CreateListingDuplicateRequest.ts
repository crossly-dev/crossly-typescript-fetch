export interface CreateListingDuplicateRequest {
	/** Drafts to make (default 1). */
	count?: number;
	/** Copy the photos and video (default true). */
	keepPhotos?: boolean;
	/** Copy the per-marketplace overrides (default true). */
	keepPlatformOverrides?: boolean;
	/** Leave the copy's SKU empty (default true); false keeps the original's. */
	resetSku?: boolean;
	/** 'none' (default) no inventory item, 'same' share the original's stock, 'new' a new item per copy. */
	inventory?: CreateListingDuplicateRequestInventoryEnum;
}
export enum CreateListingDuplicateRequestInventoryEnum {
	Same = 'same',
	New = 'new',
	None = 'none'
}
export function CreateListingDuplicateRequestFromJSON(json: any): CreateListingDuplicateRequest {
	return CreateListingDuplicateRequestFromJSONTyped(json, false);
}
export function CreateListingDuplicateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDuplicateRequest {
	if (json == null) return json;
	return {
		'count': json['count'] ?? undefined,
		'keepPhotos': json['keepPhotos'] ?? undefined,
		'keepPlatformOverrides': json['keepPlatformOverrides'] ?? undefined,
		'resetSku': json['resetSku'] ?? undefined,
		'inventory': json['inventory'] ?? undefined,
	};
}
export function CreateListingDuplicateRequestToJSON(value?: CreateListingDuplicateRequest | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'keepPhotos': value.keepPhotos,
		'keepPlatformOverrides': value.keepPlatformOverrides,
		'resetSku': value.resetSku,
		'inventory': value.inventory,
	};
}
