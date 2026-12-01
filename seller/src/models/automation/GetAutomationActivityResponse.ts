import { GetAutomationActivityResponseData, GetAutomationActivityResponseDataFromJSON, GetAutomationActivityResponseDataToJSON } from './GetAutomationActivityResponseData.ts';
export interface GetAutomationActivityResponse {
	data: GetAutomationActivityResponseData;
}
export function GetAutomationActivityResponseFromJSON(json: any): GetAutomationActivityResponse {
	return GetAutomationActivityResponseFromJSONTyped(json, false);
}
export function GetAutomationActivityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponse {
	if (json == null) return json;
	return {
		'data': GetAutomationActivityResponseDataFromJSON(json['data']),
	};
}
export function GetAutomationActivityResponseToJSON(value?: GetAutomationActivityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAutomationActivityResponseDataToJSON(value.data),
	};
}
