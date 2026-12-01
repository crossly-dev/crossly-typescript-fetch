import { CreateWorldHomeAskResponseData, CreateWorldHomeAskResponseDataFromJSON, CreateWorldHomeAskResponseDataToJSON } from './CreateWorldHomeAskResponseData.ts';
export interface CreateWorldHomeAskResponse {
	data: CreateWorldHomeAskResponseData;
}
export function CreateWorldHomeAskResponseFromJSON(json: any): CreateWorldHomeAskResponse {
	return CreateWorldHomeAskResponseFromJSONTyped(json, false);
}
export function CreateWorldHomeAskResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHomeAskResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldHomeAskResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldHomeAskResponseToJSON(value?: CreateWorldHomeAskResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldHomeAskResponseDataToJSON(value.data),
	};
}
