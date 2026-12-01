export interface CreateBulkBatchPublishResponseSkipped {
	itemId: string;
	reason: string;
}
export function CreateBulkBatchPublishResponseSkippedFromJSON(json: any): CreateBulkBatchPublishResponseSkipped {
	return CreateBulkBatchPublishResponseSkippedFromJSONTyped(json, false);
}
export function CreateBulkBatchPublishResponseSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchPublishResponseSkipped {
	if (json == null) return json;
	return {
		'itemId': json['itemId'],
		'reason': json['reason'],
	};
}
export function CreateBulkBatchPublishResponseSkippedToJSON(value?: CreateBulkBatchPublishResponseSkipped | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
		'reason': value.reason,
	};
}
