import { CreateWorldExperiencePlaceCollabSaveResponseData, CreateWorldExperiencePlaceCollabSaveResponseDataFromJSON, CreateWorldExperiencePlaceCollabSaveResponseDataToJSON } from './CreateWorldExperiencePlaceCollabSaveResponseData.ts';
export interface CreateWorldExperiencePlaceCollabSaveResponse {
	data: CreateWorldExperiencePlaceCollabSaveResponseData;
}
export function CreateWorldExperiencePlaceCollabSaveResponseFromJSON(json: any): CreateWorldExperiencePlaceCollabSaveResponse {
	return CreateWorldExperiencePlaceCollabSaveResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceCollabSaveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabSaveResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceCollabSaveResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceCollabSaveResponseToJSON(value?: CreateWorldExperiencePlaceCollabSaveResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceCollabSaveResponseDataToJSON(value.data),
	};
}
