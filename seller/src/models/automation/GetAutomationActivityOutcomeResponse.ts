import { GetAutomationActivityOutcomeResponseData, GetAutomationActivityOutcomeResponseDataFromJSON, GetAutomationActivityOutcomeResponseDataToJSON } from './GetAutomationActivityOutcomeResponseData.ts';
export interface GetAutomationActivityOutcomeResponse {
	data: GetAutomationActivityOutcomeResponseData;
}
export function GetAutomationActivityOutcomeResponseFromJSON(json: any): GetAutomationActivityOutcomeResponse {
	return GetAutomationActivityOutcomeResponseFromJSONTyped(json, false);
}
export function GetAutomationActivityOutcomeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityOutcomeResponse {
	if (json == null) return json;
	return {
		'data': GetAutomationActivityOutcomeResponseDataFromJSON(json['data']),
	};
}
export function GetAutomationActivityOutcomeResponseToJSON(value?: GetAutomationActivityOutcomeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAutomationActivityOutcomeResponseDataToJSON(value.data),
	};
}
