import { CreateAutomationSharingScheduleRunResponseData, CreateAutomationSharingScheduleRunResponseDataFromJSON, CreateAutomationSharingScheduleRunResponseDataToJSON } from './CreateAutomationSharingScheduleRunResponseData.ts';
export interface CreateAutomationSharingScheduleRunResponse {
	data: CreateAutomationSharingScheduleRunResponseData;
}
export function CreateAutomationSharingScheduleRunResponseFromJSON(json: any): CreateAutomationSharingScheduleRunResponse {
	return CreateAutomationSharingScheduleRunResponseFromJSONTyped(json, false);
}
export function CreateAutomationSharingScheduleRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationSharingScheduleRunResponse {
	if (json == null) return json;
	return {
		'data': CreateAutomationSharingScheduleRunResponseDataFromJSON(json['data']),
	};
}
export function CreateAutomationSharingScheduleRunResponseToJSON(value?: CreateAutomationSharingScheduleRunResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateAutomationSharingScheduleRunResponseDataToJSON(value.data),
	};
}
