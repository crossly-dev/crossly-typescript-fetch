import { CreateWorkflowRunRetryResponseData, CreateWorkflowRunRetryResponseDataFromJSON, CreateWorkflowRunRetryResponseDataToJSON } from './CreateWorkflowRunRetryResponseData.ts';
export interface CreateWorkflowRunRetryResponse {
	data: CreateWorkflowRunRetryResponseData;
}
export function CreateWorkflowRunRetryResponseFromJSON(json: any): CreateWorkflowRunRetryResponse {
	return CreateWorkflowRunRetryResponseFromJSONTyped(json, false);
}
export function CreateWorkflowRunRetryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunRetryResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowRunRetryResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowRunRetryResponseToJSON(value?: CreateWorkflowRunRetryResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowRunRetryResponseDataToJSON(value.data),
	};
}
