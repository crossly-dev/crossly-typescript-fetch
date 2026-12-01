/** `set` replaces the tags; `add` / `remove` edit them (case-insensitive, order kept). */
export interface CreateListingBulkUpdatePreviewRequestUpdatesTags {
	add?: Array<string>;
	remove?: Array<string>;
	set?: Array<string>;
}
export function CreateListingBulkUpdatePreviewRequestUpdatesTagsFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesTags {
	return CreateListingBulkUpdatePreviewRequestUpdatesTagsFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesTagsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesTags {
	if (json == null) return json;
	return {
		'add': json['add'] ?? undefined,
		'remove': json['remove'] ?? undefined,
		'set': json['set'] ?? undefined,
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesTagsToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesTags | null): any {
	if (value == null) return value;
	return {
		'add': value.add,
		'remove': value.remove,
		'set': value.set,
	};
}
