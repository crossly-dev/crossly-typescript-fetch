import { WorkflowResponseData, WorkflowResponseDataFromJSON, WorkflowResponseDataToJSON } from './WorkflowResponseData.ts';
export interface WorkflowResponse {
	data: WorkflowResponseData;
}
export function WorkflowResponseFromJSON(json: any): WorkflowResponse {
	return WorkflowResponseFromJSONTyped(json, false);
}
export function WorkflowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorkflowResponse {
	if (json == null) return json;
	return {
		'data': WorkflowResponseDataFromJSON(json['data']),
	};
}
export function WorkflowResponseToJSON(value?: WorkflowResponse | null): any {
	if (value == null) return value;
	return {
		'data': WorkflowResponseDataToJSON(value.data),
	};
}
