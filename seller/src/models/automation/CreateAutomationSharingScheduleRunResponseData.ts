export interface CreateAutomationSharingScheduleRunResponseData {
	id: string;
	runId: string;
}
export function CreateAutomationSharingScheduleRunResponseDataFromJSON(json: any): CreateAutomationSharingScheduleRunResponseData {
	return CreateAutomationSharingScheduleRunResponseDataFromJSONTyped(json, false);
}
export function CreateAutomationSharingScheduleRunResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationSharingScheduleRunResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'runId': json['runId'],
	};
}
export function CreateAutomationSharingScheduleRunResponseDataToJSON(value?: CreateAutomationSharingScheduleRunResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'runId': value.runId,
	};
}
