import { GetWorkflowResponseData, GetWorkflowResponseDataFromJSON, GetWorkflowResponseDataToJSON } from './GetWorkflowResponseData.ts';
export interface GetWorkflowResponse {
	data: GetWorkflowResponseData;
}
export function GetWorkflowResponseFromJSON(json: any): GetWorkflowResponse {
	return GetWorkflowResponseFromJSONTyped(json, false);
}
export function GetWorkflowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowResponse {
	if (json == null) return json;
	return {
		'data': GetWorkflowResponseDataFromJSON(json['data']),
	};
}
export function GetWorkflowResponseToJSON(value?: GetWorkflowResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorkflowResponseDataToJSON(value.data),
	};
}
