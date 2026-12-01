import { CreateWorldExperiencePlaceAssistantResponseData, CreateWorldExperiencePlaceAssistantResponseDataFromJSON, CreateWorldExperiencePlaceAssistantResponseDataToJSON } from './CreateWorldExperiencePlaceAssistantResponseData.ts';
export interface CreateWorldExperiencePlaceAssistantResponse {
	data: CreateWorldExperiencePlaceAssistantResponseData;
}
export function CreateWorldExperiencePlaceAssistantResponseFromJSON(json: any): CreateWorldExperiencePlaceAssistantResponse {
	return CreateWorldExperiencePlaceAssistantResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceAssistantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceAssistantResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceAssistantResponseToJSON(value?: CreateWorldExperiencePlaceAssistantResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceAssistantResponseDataToJSON(value.data),
	};
}
