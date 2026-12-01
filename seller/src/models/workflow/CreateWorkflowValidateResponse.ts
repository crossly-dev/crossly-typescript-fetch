import { CreateWorkflowValidateResponseData, CreateWorkflowValidateResponseDataFromJSON, CreateWorkflowValidateResponseDataToJSON } from './CreateWorkflowValidateResponseData.ts';
export interface CreateWorkflowValidateResponse {
	data: CreateWorkflowValidateResponseData;
}
export function CreateWorkflowValidateResponseFromJSON(json: any): CreateWorkflowValidateResponse {
	return CreateWorkflowValidateResponseFromJSONTyped(json, false);
}
export function CreateWorkflowValidateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowValidateResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowValidateResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowValidateResponseToJSON(value?: CreateWorkflowValidateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowValidateResponseDataToJSON(value.data),
	};
}
