export interface DeleteWorldBlockResponseData {
	unblocked: boolean;
}
export function DeleteWorldBlockResponseDataFromJSON(json: any): DeleteWorldBlockResponseData {
	return DeleteWorldBlockResponseDataFromJSONTyped(json, false);
}
export function DeleteWorldBlockResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldBlockResponseData {
	if (json == null) return json;
	return {
		'unblocked': json['unblocked'],
	};
}
export function DeleteWorldBlockResponseDataToJSON(value?: DeleteWorldBlockResponseData | null): any {
	if (value == null) return value;
	return {
		'unblocked': value.unblocked,
	};
}
