export interface CreateBulkBatchIdentifyResponse {
	queued: number;
	jobId?: string | null;
}
export function CreateBulkBatchIdentifyResponseFromJSON(json: any): CreateBulkBatchIdentifyResponse {
	return CreateBulkBatchIdentifyResponseFromJSONTyped(json, false);
}
export function CreateBulkBatchIdentifyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchIdentifyResponse {
	if (json == null) return json;
	return {
		'queued': json['queued'],
		'jobId': json['jobId'] ?? undefined,
	};
}
export function CreateBulkBatchIdentifyResponseToJSON(value?: CreateBulkBatchIdentifyResponse | null): any {
	if (value == null) return value;
	return {
		'queued': value.queued,
		'jobId': value.jobId,
	};
}
