export interface CreateInventoryMergeResponse {
	merged: number;
	keptItemId: string;
}
export function CreateInventoryMergeResponseFromJSON(json: any): CreateInventoryMergeResponse {
	return CreateInventoryMergeResponseFromJSONTyped(json, false);
}
export function CreateInventoryMergeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryMergeResponse {
	if (json == null) return json;
	return {
		'merged': json['merged'],
		'keptItemId': json['keptItemId'],
	};
}
export function CreateInventoryMergeResponseToJSON(value?: CreateInventoryMergeResponse | null): any {
	if (value == null) return value;
	return {
		'merged': value.merged,
		'keptItemId': value.keptItemId,
	};
}
