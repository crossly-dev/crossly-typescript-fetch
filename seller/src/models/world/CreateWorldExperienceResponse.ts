import { CreateWorldExperienceResponseData, CreateWorldExperienceResponseDataFromJSON, CreateWorldExperienceResponseDataToJSON } from './CreateWorldExperienceResponseData.ts';
export interface CreateWorldExperienceResponse {
	data: CreateWorldExperienceResponseData;
}
export function CreateWorldExperienceResponseFromJSON(json: any): CreateWorldExperienceResponse {
	return CreateWorldExperienceResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceResponseToJSON(value?: CreateWorldExperienceResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceResponseDataToJSON(value.data),
	};
}
