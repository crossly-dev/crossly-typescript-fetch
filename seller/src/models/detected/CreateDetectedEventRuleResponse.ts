import { CreateDetectedEventRuleResponseData, CreateDetectedEventRuleResponseDataFromJSON, CreateDetectedEventRuleResponseDataToJSON } from './CreateDetectedEventRuleResponseData.ts';
export interface CreateDetectedEventRuleResponse {
	data: CreateDetectedEventRuleResponseData;
}
export function CreateDetectedEventRuleResponseFromJSON(json: any): CreateDetectedEventRuleResponse {
	return CreateDetectedEventRuleResponseFromJSONTyped(json, false);
}
export function CreateDetectedEventRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleResponse {
	if (json == null) return json;
	return {
		'data': CreateDetectedEventRuleResponseDataFromJSON(json['data']),
	};
}
export function CreateDetectedEventRuleResponseToJSON(value?: CreateDetectedEventRuleResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDetectedEventRuleResponseDataToJSON(value.data),
	};
}
