import { CreateWorldExperienceNotificationResponseData, CreateWorldExperienceNotificationResponseDataFromJSON, CreateWorldExperienceNotificationResponseDataToJSON } from './CreateWorldExperienceNotificationResponseData.ts';
export interface CreateWorldExperienceNotificationResponse {
	data: CreateWorldExperienceNotificationResponseData;
}
export function CreateWorldExperienceNotificationResponseFromJSON(json: any): CreateWorldExperienceNotificationResponse {
	return CreateWorldExperienceNotificationResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceNotificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceNotificationResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceNotificationResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceNotificationResponseToJSON(value?: CreateWorldExperienceNotificationResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceNotificationResponseDataToJSON(value.data),
	};
}
