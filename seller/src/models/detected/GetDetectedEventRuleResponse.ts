import { GetDetectedEventRuleResponseData, GetDetectedEventRuleResponseDataFromJSON, GetDetectedEventRuleResponseDataToJSON } from './GetDetectedEventRuleResponseData.ts';
export interface GetDetectedEventRuleResponse {
	data: GetDetectedEventRuleResponseData;
}
export function GetDetectedEventRuleResponseFromJSON(json: any): GetDetectedEventRuleResponse {
	return GetDetectedEventRuleResponseFromJSONTyped(json, false);
}
export function GetDetectedEventRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventRuleResponse {
	if (json == null) return json;
	return {
		'data': GetDetectedEventRuleResponseDataFromJSON(json['data']),
	};
}
export function GetDetectedEventRuleResponseToJSON(value?: GetDetectedEventRuleResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDetectedEventRuleResponseDataToJSON(value.data),
	};
}
