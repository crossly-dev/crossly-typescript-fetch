export interface CreateWorkflowRunResponseData {
	runId: string;
	triggerNodeId: string;
	itemCount: number;
}
export function CreateWorkflowRunResponseDataFromJSON(json: any): CreateWorkflowRunResponseData {
	return CreateWorkflowRunResponseDataFromJSONTyped(json, false);
}
export function CreateWorkflowRunResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunResponseData {
	if (json == null) return json;
	return {
		'runId': json['runId'],
		'triggerNodeId': json['triggerNodeId'],
		'itemCount': json['itemCount'],
	};
}
export function CreateWorkflowRunResponseDataToJSON(value?: CreateWorkflowRunResponseData | null): any {
	if (value == null) return value;
	return {
		'runId': value.runId,
		'triggerNodeId': value.triggerNodeId,
		'itemCount': value.itemCount,
	};
}
