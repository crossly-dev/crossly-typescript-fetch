export interface DeleteCosmHandleRequest {
	subjectId: string;
	reason: string;
}
export function DeleteCosmHandleRequestFromJSON(json: any): DeleteCosmHandleRequest {
	return DeleteCosmHandleRequestFromJSONTyped(json, false);
}
export function DeleteCosmHandleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmHandleRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'reason': json['reason'],
	};
}
export function DeleteCosmHandleRequestToJSON(value?: DeleteCosmHandleRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'reason': value.reason,
	};
}
