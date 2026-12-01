import { CreateWorldExperienceActivityRevertResponseData, CreateWorldExperienceActivityRevertResponseDataFromJSON, CreateWorldExperienceActivityRevertResponseDataToJSON } from './CreateWorldExperienceActivityRevertResponseData.ts';
export interface CreateWorldExperienceActivityRevertResponse {
	data: CreateWorldExperienceActivityRevertResponseData;
}
export function CreateWorldExperienceActivityRevertResponseFromJSON(json: any): CreateWorldExperienceActivityRevertResponse {
	return CreateWorldExperienceActivityRevertResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceActivityRevertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceActivityRevertResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceActivityRevertResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceActivityRevertResponseToJSON(value?: CreateWorldExperienceActivityRevertResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceActivityRevertResponseDataToJSON(value.data),
	};
}
