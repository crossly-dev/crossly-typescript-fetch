import { CreateWorkflowImportResponseData, CreateWorkflowImportResponseDataFromJSON, CreateWorkflowImportResponseDataToJSON } from './CreateWorkflowImportResponseData.ts';
export interface CreateWorkflowImportResponse {
	data: CreateWorkflowImportResponseData;
}
export function CreateWorkflowImportResponseFromJSON(json: any): CreateWorkflowImportResponse {
	return CreateWorkflowImportResponseFromJSONTyped(json, false);
}
export function CreateWorkflowImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowImportResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowImportResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowImportResponseToJSON(value?: CreateWorkflowImportResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowImportResponseDataToJSON(value.data),
	};
}
