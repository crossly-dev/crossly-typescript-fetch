import { CreateWorkflowRunResponseData, CreateWorkflowRunResponseDataFromJSON, CreateWorkflowRunResponseDataToJSON } from './CreateWorkflowRunResponseData.ts';
export interface CreateWorkflowRunResponse {
	data: CreateWorkflowRunResponseData;
}
export function CreateWorkflowRunResponseFromJSON(json: any): CreateWorkflowRunResponse {
	return CreateWorkflowRunResponseFromJSONTyped(json, false);
}
export function CreateWorkflowRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowRunResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowRunResponseToJSON(value?: CreateWorkflowRunResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowRunResponseDataToJSON(value.data),
	};
}
