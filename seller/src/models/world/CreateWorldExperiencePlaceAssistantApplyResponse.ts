import { CreateWorldExperiencePlaceAssistantApplyResponseData, CreateWorldExperiencePlaceAssistantApplyResponseDataFromJSON, CreateWorldExperiencePlaceAssistantApplyResponseDataToJSON } from './CreateWorldExperiencePlaceAssistantApplyResponseData.ts';
export interface CreateWorldExperiencePlaceAssistantApplyResponse {
	data: CreateWorldExperiencePlaceAssistantApplyResponseData;
}
export function CreateWorldExperiencePlaceAssistantApplyResponseFromJSON(json: any): CreateWorldExperiencePlaceAssistantApplyResponse {
	return CreateWorldExperiencePlaceAssistantApplyResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceAssistantApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantApplyResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceAssistantApplyResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceAssistantApplyResponseToJSON(value?: CreateWorldExperiencePlaceAssistantApplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceAssistantApplyResponseDataToJSON(value.data),
	};
}
