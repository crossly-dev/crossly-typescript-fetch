import { CreateDetectedEventRuleCopyResponseData, CreateDetectedEventRuleCopyResponseDataFromJSON, CreateDetectedEventRuleCopyResponseDataToJSON } from './CreateDetectedEventRuleCopyResponseData.ts';
export interface CreateDetectedEventRuleCopyResponse {
	data: CreateDetectedEventRuleCopyResponseData;
}
export function CreateDetectedEventRuleCopyResponseFromJSON(json: any): CreateDetectedEventRuleCopyResponse {
	return CreateDetectedEventRuleCopyResponseFromJSONTyped(json, false);
}
export function CreateDetectedEventRuleCopyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleCopyResponse {
	if (json == null) return json;
	return {
		'data': CreateDetectedEventRuleCopyResponseDataFromJSON(json['data']),
	};
}
export function CreateDetectedEventRuleCopyResponseToJSON(value?: CreateDetectedEventRuleCopyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDetectedEventRuleCopyResponseDataToJSON(value.data),
	};
}
