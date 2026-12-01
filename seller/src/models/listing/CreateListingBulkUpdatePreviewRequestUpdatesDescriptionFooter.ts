/** A standard footer: `append` it (once) to every description, or `remove` it. */
export interface CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter {
	append?: string;
	remove?: string;
}
export function CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter {
	return CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter {
	if (json == null) return json;
	return {
		'append': json['append'] ?? undefined,
		'remove': json['remove'] ?? undefined,
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter | null): any {
	if (value == null) return value;
	return {
		'append': value.append,
		'remove': value.remove,
	};
}
