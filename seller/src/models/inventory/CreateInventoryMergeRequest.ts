export interface CreateInventoryMergeRequest {
	keepItemId: string;
	mergeItemIds: Array<string>;
}
export function CreateInventoryMergeRequestFromJSON(json: any): CreateInventoryMergeRequest {
	return CreateInventoryMergeRequestFromJSONTyped(json, false);
}
export function CreateInventoryMergeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryMergeRequest {
	if (json == null) return json;
	return {
		'keepItemId': json['keepItemId'],
		'mergeItemIds': json['mergeItemIds'],
	};
}
export function CreateInventoryMergeRequestToJSON(value?: CreateInventoryMergeRequest | null): any {
	if (value == null) return value;
	return {
		'keepItemId': value.keepItemId,
		'mergeItemIds': value.mergeItemIds,
	};
}
