import { CreateWorldCrewJoinResponseData, CreateWorldCrewJoinResponseDataFromJSON, CreateWorldCrewJoinResponseDataToJSON } from './CreateWorldCrewJoinResponseData.ts';
export interface CreateWorldCrewJoinResponse {
	data: CreateWorldCrewJoinResponseData;
}
export function CreateWorldCrewJoinResponseFromJSON(json: any): CreateWorldCrewJoinResponse {
	return CreateWorldCrewJoinResponseFromJSONTyped(json, false);
}
export function CreateWorldCrewJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewJoinResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldCrewJoinResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldCrewJoinResponseToJSON(value?: CreateWorldCrewJoinResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldCrewJoinResponseDataToJSON(value.data),
	};
}
