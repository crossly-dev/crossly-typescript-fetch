import { ListAutomationSharingSchedulesItem, ListAutomationSharingSchedulesItemFromJSON, ListAutomationSharingSchedulesItemToJSON } from '../automation/ListAutomationSharingSchedulesItem.ts';
export interface AutomationSharingScheduleResponse {
	data: ListAutomationSharingSchedulesItem;
}
export function AutomationSharingScheduleResponseFromJSON(json: any): AutomationSharingScheduleResponse {
	return AutomationSharingScheduleResponseFromJSONTyped(json, false);
}
export function AutomationSharingScheduleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): AutomationSharingScheduleResponse {
	if (json == null) return json;
	return {
		'data': ListAutomationSharingSchedulesItemFromJSON(json['data']),
	};
}
export function AutomationSharingScheduleResponseToJSON(value?: AutomationSharingScheduleResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListAutomationSharingSchedulesItemToJSON(value.data),
	};
}
