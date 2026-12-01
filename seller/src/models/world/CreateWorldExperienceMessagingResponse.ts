import { CreateWorldExperienceMessagingResponseData, CreateWorldExperienceMessagingResponseDataFromJSON, CreateWorldExperienceMessagingResponseDataToJSON } from './CreateWorldExperienceMessagingResponseData.ts';
export interface CreateWorldExperienceMessagingResponse {
	data: CreateWorldExperienceMessagingResponseData;
}
export function CreateWorldExperienceMessagingResponseFromJSON(json: any): CreateWorldExperienceMessagingResponse {
	return CreateWorldExperienceMessagingResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceMessagingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceMessagingResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceMessagingResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceMessagingResponseToJSON(value?: CreateWorldExperienceMessagingResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceMessagingResponseDataToJSON(value.data),
	};
}
