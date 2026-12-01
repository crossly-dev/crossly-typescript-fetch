import { CreateWorldExperiencePlaceStudioEditResponseData, CreateWorldExperiencePlaceStudioEditResponseDataFromJSON, CreateWorldExperiencePlaceStudioEditResponseDataToJSON } from './CreateWorldExperiencePlaceStudioEditResponseData.ts';
export interface CreateWorldExperiencePlaceStudioEditResponse {
	data: CreateWorldExperiencePlaceStudioEditResponseData;
}
export function CreateWorldExperiencePlaceStudioEditResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioEditResponse {
	return CreateWorldExperiencePlaceStudioEditResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioEditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioEditResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceStudioEditResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceStudioEditResponseToJSON(value?: CreateWorldExperiencePlaceStudioEditResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceStudioEditResponseDataToJSON(value.data),
	};
}
