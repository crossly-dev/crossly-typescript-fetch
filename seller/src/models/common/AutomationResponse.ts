import { AutomationResponseData, AutomationResponseDataFromJSON, AutomationResponseDataToJSON } from './AutomationResponseData.ts';
export interface AutomationResponse {
	data: AutomationResponseData;
}
export function AutomationResponseFromJSON(json: any): AutomationResponse {
	return AutomationResponseFromJSONTyped(json, false);
}
export function AutomationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): AutomationResponse {
	if (json == null) return json;
	return {
		'data': AutomationResponseDataFromJSON(json['data']),
	};
}
export function AutomationResponseToJSON(value?: AutomationResponse | null): any {
	if (value == null) return value;
	return {
		'data': AutomationResponseDataToJSON(value.data),
	};
}
