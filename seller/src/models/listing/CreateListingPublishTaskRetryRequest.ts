export interface CreateListingPublishTaskRetryRequest {
	taskIds: Array<string>;
	/** Accept the marketplace's over-quota fee (eBay's free tier), as the bulk routes take it. */
	confirmOverFreeQuota?: boolean;
}
export function CreateListingPublishTaskRetryRequestFromJSON(json: any): CreateListingPublishTaskRetryRequest {
	return CreateListingPublishTaskRetryRequestFromJSONTyped(json, false);
}
export function CreateListingPublishTaskRetryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPublishTaskRetryRequest {
	if (json == null) return json;
	return {
		'taskIds': json['taskIds'],
		'confirmOverFreeQuota': json['confirmOverFreeQuota'] ?? undefined,
	};
}
export function CreateListingPublishTaskRetryRequestToJSON(value?: CreateListingPublishTaskRetryRequest | null): any {
	if (value == null) return value;
	return {
		'taskIds': value.taskIds,
		'confirmOverFreeQuota': value.confirmOverFreeQuota,
	};
}
