/**
 * The listing's own advertised quantity (as the editor sets it): `set` it, or `adjust` it by +/- n (never
 * below 0).
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesQuantity {
	set?: number;
	adjust?: number;
}
export function CreateListingBulkUpdatePreviewRequestUpdatesQuantityFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesQuantity {
	return CreateListingBulkUpdatePreviewRequestUpdatesQuantityFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesQuantityFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesQuantity {
	if (json == null) return json;
	return {
		'set': json['set'] ?? undefined,
		'adjust': json['adjust'] ?? undefined,
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesQuantityToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesQuantity | null): any {
	if (value == null) return value;
	return {
		'set': value.set,
		'adjust': value.adjust,
	};
}
