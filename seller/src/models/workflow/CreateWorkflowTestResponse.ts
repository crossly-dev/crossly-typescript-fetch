import { CreateWorkflowTestResponseData, CreateWorkflowTestResponseDataFromJSON, CreateWorkflowTestResponseDataToJSON } from './CreateWorkflowTestResponseData.ts';
export interface CreateWorkflowTestResponse {
	data: CreateWorkflowTestResponseData;
}
export function CreateWorkflowTestResponseFromJSON(json: any): CreateWorkflowTestResponse {
	return CreateWorkflowTestResponseFromJSONTyped(json, false);
}
export function CreateWorkflowTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowTestResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowTestResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowTestResponseToJSON(value?: CreateWorkflowTestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowTestResponseDataToJSON(value.data),
	};
}
