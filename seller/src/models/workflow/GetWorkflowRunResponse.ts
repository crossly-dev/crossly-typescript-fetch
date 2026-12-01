import { GetWorkflowRunResponseData, GetWorkflowRunResponseDataFromJSON, GetWorkflowRunResponseDataToJSON } from './GetWorkflowRunResponseData.ts';
export interface GetWorkflowRunResponse {
	data: GetWorkflowRunResponseData;
}
export function GetWorkflowRunResponseFromJSON(json: any): GetWorkflowRunResponse {
	return GetWorkflowRunResponseFromJSONTyped(json, false);
}
export function GetWorkflowRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunResponse {
	if (json == null) return json;
	return {
		'data': GetWorkflowRunResponseDataFromJSON(json['data']),
	};
}
export function GetWorkflowRunResponseToJSON(value?: GetWorkflowRunResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorkflowRunResponseDataToJSON(value.data),
	};
}
