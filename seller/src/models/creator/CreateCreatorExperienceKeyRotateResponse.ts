import { CreateCreatorExperienceKeyRotateResponseData, CreateCreatorExperienceKeyRotateResponseDataFromJSON, CreateCreatorExperienceKeyRotateResponseDataToJSON } from './CreateCreatorExperienceKeyRotateResponseData.ts';
export interface CreateCreatorExperienceKeyRotateResponse {
	data: CreateCreatorExperienceKeyRotateResponseData;
}
export function CreateCreatorExperienceKeyRotateResponseFromJSON(json: any): CreateCreatorExperienceKeyRotateResponse {
	return CreateCreatorExperienceKeyRotateResponseFromJSONTyped(json, false);
}
export function CreateCreatorExperienceKeyRotateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRotateResponse {
	if (json == null) return json;
	return {
		'data': CreateCreatorExperienceKeyRotateResponseDataFromJSON(json['data']),
	};
}
export function CreateCreatorExperienceKeyRotateResponseToJSON(value?: CreateCreatorExperienceKeyRotateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCreatorExperienceKeyRotateResponseDataToJSON(value.data),
	};
}
