import { CreateWorldExperienceRewardCloseResponseData, CreateWorldExperienceRewardCloseResponseDataFromJSON, CreateWorldExperienceRewardCloseResponseDataToJSON } from './CreateWorldExperienceRewardCloseResponseData.ts';
export interface CreateWorldExperienceRewardCloseResponse {
	data: CreateWorldExperienceRewardCloseResponseData;
}
export function CreateWorldExperienceRewardCloseResponseFromJSON(json: any): CreateWorldExperienceRewardCloseResponse {
	return CreateWorldExperienceRewardCloseResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceRewardCloseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardCloseResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceRewardCloseResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceRewardCloseResponseToJSON(value?: CreateWorldExperienceRewardCloseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceRewardCloseResponseDataToJSON(value.data),
	};
}
