import { CreateWorkflowDuplicateResponseData, CreateWorkflowDuplicateResponseDataFromJSON, CreateWorkflowDuplicateResponseDataToJSON } from './CreateWorkflowDuplicateResponseData.ts';
export interface CreateWorkflowDuplicateResponse {
	data: CreateWorkflowDuplicateResponseData;
}
export function CreateWorkflowDuplicateResponseFromJSON(json: any): CreateWorkflowDuplicateResponse {
	return CreateWorkflowDuplicateResponseFromJSONTyped(json, false);
}
export function CreateWorkflowDuplicateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDuplicateResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowDuplicateResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowDuplicateResponseToJSON(value?: CreateWorkflowDuplicateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowDuplicateResponseDataToJSON(value.data),
	};
}
