export interface CreateListingBulkUpdatePreviewResponseRows {
	listingId: string;
	title?: string | null;
	before: { [key: string]: any; };
	after: { [key: string]: any; };
	rejects: Array<{ [key: string]: any; }>;
}
export function CreateListingBulkUpdatePreviewResponseRowsFromJSON(json: any): CreateListingBulkUpdatePreviewResponseRows {
	return CreateListingBulkUpdatePreviewResponseRowsFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewResponseRows {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'title': json['title'] ?? undefined,
		'before': json['before'],
		'after': json['after'],
		'rejects': json['rejects'],
	};
}
export function CreateListingBulkUpdatePreviewResponseRowsToJSON(value?: CreateListingBulkUpdatePreviewResponseRows | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'title': value.title,
		'before': value.before,
		'after': value.after,
		'rejects': value.rejects,
	};
}
