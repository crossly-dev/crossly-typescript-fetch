import { CreateWorldGrailMatchResponseData, CreateWorldGrailMatchResponseDataFromJSON, CreateWorldGrailMatchResponseDataToJSON } from './CreateWorldGrailMatchResponseData.ts';
export interface CreateWorldGrailMatchResponse {
	data: CreateWorldGrailMatchResponseData;
}
export function CreateWorldGrailMatchResponseFromJSON(json: any): CreateWorldGrailMatchResponse {
	return CreateWorldGrailMatchResponseFromJSONTyped(json, false);
}
export function CreateWorldGrailMatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGrailMatchResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldGrailMatchResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldGrailMatchResponseToJSON(value?: CreateWorldGrailMatchResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldGrailMatchResponseDataToJSON(value.data),
	};
}
