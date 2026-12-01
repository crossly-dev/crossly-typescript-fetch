import { CreateWorkflowRunCancelResponseData, CreateWorkflowRunCancelResponseDataFromJSON, CreateWorkflowRunCancelResponseDataToJSON } from './CreateWorkflowRunCancelResponseData.ts';
export interface CreateWorkflowRunCancelResponse {
	data: CreateWorkflowRunCancelResponseData;
}
export function CreateWorkflowRunCancelResponseFromJSON(json: any): CreateWorkflowRunCancelResponse {
	return CreateWorkflowRunCancelResponseFromJSONTyped(json, false);
}
export function CreateWorkflowRunCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunCancelResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowRunCancelResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowRunCancelResponseToJSON(value?: CreateWorkflowRunCancelResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowRunCancelResponseDataToJSON(value.data),
	};
}
