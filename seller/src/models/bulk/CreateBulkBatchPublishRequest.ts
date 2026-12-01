export interface CreateBulkBatchPublishRequest {
	/** Omit = every publishable row (resolved + drafted). */
	itemIds?: Array<string>;
	/** 'crossly' (Market) and/or connected platform ids. Empty = drafts only. */
	destinations?: Array<string>;
	/** false = drafts only (nothing goes live); true = publish to destinations now. */
	live?: boolean;
	/** Add quantity to an existing matching listing instead of making a twin. Default on. */
	mergeDuplicates?: boolean;
}
export function CreateBulkBatchPublishRequestFromJSON(json: any): CreateBulkBatchPublishRequest {
	return CreateBulkBatchPublishRequestFromJSONTyped(json, false);
}
export function CreateBulkBatchPublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchPublishRequest {
	if (json == null) return json;
	return {
		'itemIds': json['itemIds'] ?? undefined,
		'destinations': json['destinations'] ?? undefined,
		'live': json['live'] ?? undefined,
		'mergeDuplicates': json['mergeDuplicates'] ?? undefined,
	};
}
export function CreateBulkBatchPublishRequestToJSON(value?: CreateBulkBatchPublishRequest | null): any {
	if (value == null) return value;
	return {
		'itemIds': value.itemIds,
		'destinations': value.destinations,
		'live': value.live,
		'mergeDuplicates': value.mergeDuplicates,
	};
}
