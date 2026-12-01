export interface CreateListingBulkUpdateResponseSkipped {
	cogs?: number | null;
}
export function CreateListingBulkUpdateResponseSkippedFromJSON(json: any): CreateListingBulkUpdateResponseSkipped {
	return CreateListingBulkUpdateResponseSkippedFromJSONTyped(json, false);
}
export function CreateListingBulkUpdateResponseSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdateResponseSkipped {
	if (json == null) return json;
	return {
		'cogs': json['cogs'] ?? undefined,
	};
}
export function CreateListingBulkUpdateResponseSkippedToJSON(value?: CreateListingBulkUpdateResponseSkipped | null): any {
	if (value == null) return value;
	return {
		'cogs': value.cogs,
	};
}
