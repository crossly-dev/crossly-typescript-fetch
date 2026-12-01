export interface CreateWorkflowRunCancelResponseData {
	runId: string;
	cancelled: number;
}
export function CreateWorkflowRunCancelResponseDataFromJSON(json: any): CreateWorkflowRunCancelResponseData {
	return CreateWorkflowRunCancelResponseDataFromJSONTyped(json, false);
}
export function CreateWorkflowRunCancelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunCancelResponseData {
	if (json == null) return json;
	return {
		'runId': json['runId'],
		'cancelled': json['cancelled'],
	};
}
export function CreateWorkflowRunCancelResponseDataToJSON(value?: CreateWorkflowRunCancelResponseData | null): any {
	if (value == null) return value;
	return {
		'runId': value.runId,
		'cancelled': value.cancelled,
	};
}
