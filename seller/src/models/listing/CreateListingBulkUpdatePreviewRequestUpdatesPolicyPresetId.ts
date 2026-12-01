/** Apply a saved Return / Shipping / Payment policy preset (`set`, its id), or `clear` one kind's pick. */
export interface CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId {
	set?: string;
	clear?: CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdClearEnum;
}
export enum CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdClearEnum {
	Shipping = 'shipping',
	Return = 'return',
	Payment = 'payment'
}
export function CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId {
	return CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId {
	if (json == null) return json;
	return {
		'set': json['set'] ?? undefined,
		'clear': json['clear'] ?? undefined,
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId | null): any {
	if (value == null) return value;
	return {
		'set': value.set,
		'clear': value.clear,
	};
}
