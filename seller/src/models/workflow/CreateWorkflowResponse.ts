import { CreateWorkflowResponseData, CreateWorkflowResponseDataFromJSON, CreateWorkflowResponseDataToJSON } from './CreateWorkflowResponseData.ts';
export interface CreateWorkflowResponse {
	data: CreateWorkflowResponseData;
}
export function CreateWorkflowResponseFromJSON(json: any): CreateWorkflowResponse {
	return CreateWorkflowResponseFromJSONTyped(json, false);
}
export function CreateWorkflowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowResponseToJSON(value?: CreateWorkflowResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowResponseDataToJSON(value.data),
	};
}
