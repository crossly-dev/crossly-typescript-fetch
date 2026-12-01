export interface CreateListingTagBulkRequest {
	listingIds: Array<string>;
	add?: Array<string>;
	remove?: Array<string>;
	/** Compute what would change (and the tags on the selection) without writing. */
	dryRun?: boolean;
}
export function CreateListingTagBulkRequestFromJSON(json: any): CreateListingTagBulkRequest {
	return CreateListingTagBulkRequestFromJSONTyped(json, false);
}
export function CreateListingTagBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingTagBulkRequest {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'],
		'add': json['add'] ?? undefined,
		'remove': json['remove'] ?? undefined,
		'dryRun': json['dryRun'] ?? undefined,
	};
}
export function CreateListingTagBulkRequestToJSON(value?: CreateListingTagBulkRequest | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'add': value.add,
		'remove': value.remove,
		'dryRun': value.dryRun,
	};
}
