import { CreateWorldExperienceReservedServerResponseData, CreateWorldExperienceReservedServerResponseDataFromJSON, CreateWorldExperienceReservedServerResponseDataToJSON } from './CreateWorldExperienceReservedServerResponseData.ts';
export interface CreateWorldExperienceReservedServerResponse {
	data: CreateWorldExperienceReservedServerResponseData;
}
export function CreateWorldExperienceReservedServerResponseFromJSON(json: any): CreateWorldExperienceReservedServerResponse {
	return CreateWorldExperienceReservedServerResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceReservedServerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceReservedServerResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceReservedServerResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceReservedServerResponseToJSON(value?: CreateWorldExperienceReservedServerResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceReservedServerResponseDataToJSON(value.data),
	};
}
