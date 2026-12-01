export interface CreateListingBulkUpdatePreviewRequestUpdatesBrand {
	set: string | null;
}
export function CreateListingBulkUpdatePreviewRequestUpdatesBrandFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesBrand {
	return CreateListingBulkUpdatePreviewRequestUpdatesBrandFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesBrandFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesBrand {
	if (json == null) return json;
	return {
		'set': json['set'],
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesBrandToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesBrand | null): any {
	if (value == null) return value;
	return {
		'set': value.set,
	};
}
