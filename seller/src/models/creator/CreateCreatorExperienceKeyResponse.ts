import { CreateCreatorExperienceKeyResponseData, CreateCreatorExperienceKeyResponseDataFromJSON, CreateCreatorExperienceKeyResponseDataToJSON } from './CreateCreatorExperienceKeyResponseData.ts';
export interface CreateCreatorExperienceKeyResponse {
	data: CreateCreatorExperienceKeyResponseData;
}
export function CreateCreatorExperienceKeyResponseFromJSON(json: any): CreateCreatorExperienceKeyResponse {
	return CreateCreatorExperienceKeyResponseFromJSONTyped(json, false);
}
export function CreateCreatorExperienceKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyResponse {
	if (json == null) return json;
	return {
		'data': CreateCreatorExperienceKeyResponseDataFromJSON(json['data']),
	};
}
export function CreateCreatorExperienceKeyResponseToJSON(value?: CreateCreatorExperienceKeyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCreatorExperienceKeyResponseDataToJSON(value.data),
	};
}
