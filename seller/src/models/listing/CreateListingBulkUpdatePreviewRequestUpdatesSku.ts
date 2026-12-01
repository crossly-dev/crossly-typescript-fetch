/** `set` a SKU (null clears), or generate one per listing from a saved SKU preset's template. */
export interface CreateListingBulkUpdatePreviewRequestUpdatesSku {
	set?: string | null;
	fromPreset?: string;
}
export function CreateListingBulkUpdatePreviewRequestUpdatesSkuFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesSku {
	return CreateListingBulkUpdatePreviewRequestUpdatesSkuFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesSkuFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesSku {
	if (json == null) return json;
	return {
		'set': json['set'] ?? undefined,
		'fromPreset': json['fromPreset'] ?? undefined,
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesSkuToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesSku | null): any {
	if (value == null) return value;
	return {
		'set': value.set,
		'fromPreset': value.fromPreset,
	};
}
