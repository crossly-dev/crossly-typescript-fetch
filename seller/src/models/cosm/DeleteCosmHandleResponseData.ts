export interface DeleteCosmHandleResponseData {
	released: boolean;
	refundedBaseUnits: string;
}
export function DeleteCosmHandleResponseDataFromJSON(json: any): DeleteCosmHandleResponseData {
	return DeleteCosmHandleResponseDataFromJSONTyped(json, false);
}
export function DeleteCosmHandleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmHandleResponseData {
	if (json == null) return json;
	return {
		'released': json['released'],
		'refundedBaseUnits': json['refundedBaseUnits'],
	};
}
export function DeleteCosmHandleResponseDataToJSON(value?: DeleteCosmHandleResponseData | null): any {
	if (value == null) return value;
	return {
		'released': value.released,
		'refundedBaseUnits': value.refundedBaseUnits,
	};
}
