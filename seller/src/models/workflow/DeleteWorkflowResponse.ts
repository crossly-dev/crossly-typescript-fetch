import { DeleteWorkflowResponseData, DeleteWorkflowResponseDataFromJSON, DeleteWorkflowResponseDataToJSON } from './DeleteWorkflowResponseData.ts';
export interface DeleteWorkflowResponse {
	data: DeleteWorkflowResponseData;
}
export function DeleteWorkflowResponseFromJSON(json: any): DeleteWorkflowResponse {
	return DeleteWorkflowResponseFromJSONTyped(json, false);
}
export function DeleteWorkflowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorkflowResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorkflowResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorkflowResponseToJSON(value?: DeleteWorkflowResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorkflowResponseDataToJSON(value.data),
	};
}
