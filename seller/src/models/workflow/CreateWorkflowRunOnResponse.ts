import { CreateWorkflowRunOnResponseData, CreateWorkflowRunOnResponseDataFromJSON, CreateWorkflowRunOnResponseDataToJSON } from './CreateWorkflowRunOnResponseData.ts';
export interface CreateWorkflowRunOnResponse {
	data: CreateWorkflowRunOnResponseData;
}
export function CreateWorkflowRunOnResponseFromJSON(json: any): CreateWorkflowRunOnResponse {
	return CreateWorkflowRunOnResponseFromJSONTyped(json, false);
}
export function CreateWorkflowRunOnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunOnResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowRunOnResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowRunOnResponseToJSON(value?: CreateWorkflowRunOnResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowRunOnResponseDataToJSON(value.data),
	};
}
