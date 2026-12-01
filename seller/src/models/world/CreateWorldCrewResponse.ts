import { CreateWorldCrewResponseData, CreateWorldCrewResponseDataFromJSON, CreateWorldCrewResponseDataToJSON } from './CreateWorldCrewResponseData.ts';
export interface CreateWorldCrewResponse {
	data: CreateWorldCrewResponseData;
}
export function CreateWorldCrewResponseFromJSON(json: any): CreateWorldCrewResponse {
	return CreateWorldCrewResponseFromJSONTyped(json, false);
}
export function CreateWorldCrewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldCrewResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldCrewResponseToJSON(value?: CreateWorldCrewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldCrewResponseDataToJSON(value.data),
	};
}
