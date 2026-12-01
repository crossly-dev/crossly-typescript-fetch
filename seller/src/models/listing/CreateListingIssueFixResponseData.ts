export interface CreateListingIssueFixResponseData {
	key: string;
	verb?: CreateListingIssueFixResponseDataVerbEnum;
	/** queued = sent to the marketplace (the issue clears once it lands); done = fixed now; cleared = nothing to fix. */
	status: CreateListingIssueFixResponseDataStatusEnum;
	message: string;
	bulkJobId?: string | null;
}
export enum CreateListingIssueFixResponseDataVerbEnum {
	Delist = 'delist',
	PushQuantity = 'push_quantity',
	ApplyPrice = 'apply_price',
	AddSku = 'add_sku',
	RetryPublish = 'retry_publish',
	CheckStatus = 'check_status',
	LinkInventory = 'link_inventory'
}/**
*/
export enum CreateListingIssueFixResponseDataStatusEnum {
	Queued = 'queued',
	Done = 'done',
	Cleared = 'cleared'
}
export function CreateListingIssueFixResponseDataFromJSON(json: any): CreateListingIssueFixResponseData {
	return CreateListingIssueFixResponseDataFromJSONTyped(json, false);
}
export function CreateListingIssueFixResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingIssueFixResponseData {
	if (json == null) return json;
	return {
		'key': json['key'],
		'verb': json['verb'] ?? undefined,
		'status': json['status'],
		'message': json['message'],
		'bulkJobId': json['bulkJobId'] ?? undefined,
	};
}
export function CreateListingIssueFixResponseDataToJSON(value?: CreateListingIssueFixResponseData | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'verb': value.verb,
		'status': value.status,
		'message': value.message,
		'bulkJobId': value.bulkJobId,
	};
}
