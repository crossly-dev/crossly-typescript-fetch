export interface GetWorkflowRunNodeItemError {
	message: string;
	code?: string | null;
	itemIndex?: number | null;
}
export function GetWorkflowRunNodeItemErrorFromJSON(json: any): GetWorkflowRunNodeItemError {
	return GetWorkflowRunNodeItemErrorFromJSONTyped(json, false);
}
export function GetWorkflowRunNodeItemErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunNodeItemError {
	if (json == null) return json;
	return {
		'message': json['message'],
		'code': json['code'] ?? undefined,
		'itemIndex': json['itemIndex'] ?? undefined,
	};
}
export function GetWorkflowRunNodeItemErrorToJSON(value?: GetWorkflowRunNodeItemError | null): any {
	if (value == null) return value;
	return {
		'message': value.message,
		'code': value.code,
		'itemIndex': value.itemIndex,
	};
}
