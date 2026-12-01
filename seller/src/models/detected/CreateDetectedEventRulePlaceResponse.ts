import { CreateDetectedEventRulePlaceResponseData, CreateDetectedEventRulePlaceResponseDataFromJSON, CreateDetectedEventRulePlaceResponseDataToJSON } from './CreateDetectedEventRulePlaceResponseData.ts';
export interface CreateDetectedEventRulePlaceResponse {
	data: CreateDetectedEventRulePlaceResponseData;
}
export function CreateDetectedEventRulePlaceResponseFromJSON(json: any): CreateDetectedEventRulePlaceResponse {
	return CreateDetectedEventRulePlaceResponseFromJSONTyped(json, false);
}
export function CreateDetectedEventRulePlaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRulePlaceResponse {
	if (json == null) return json;
	return {
		'data': CreateDetectedEventRulePlaceResponseDataFromJSON(json['data']),
	};
}
export function CreateDetectedEventRulePlaceResponseToJSON(value?: CreateDetectedEventRulePlaceResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDetectedEventRulePlaceResponseDataToJSON(value.data),
	};
}
