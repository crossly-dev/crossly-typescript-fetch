export interface CreateWorkflowChainRunNowResponse {
	success: boolean;
	runId: string;
}
export function CreateWorkflowChainRunNowResponseFromJSON(json: any): CreateWorkflowChainRunNowResponse {
	return CreateWorkflowChainRunNowResponseFromJSONTyped(json, false);
}
export function CreateWorkflowChainRunNowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowChainRunNowResponse {
	if (json == null) return json;
	return {
		'success': json['success'],
		'runId': json['runId'],
	};
}
export function CreateWorkflowChainRunNowResponseToJSON(value?: CreateWorkflowChainRunNowResponse | null): any {
	if (value == null) return value;
	return {
		'success': value.success,
		'runId': value.runId,
	};
}
