import { CreateWorldExperiencePlaceCollabOpResponseData, CreateWorldExperiencePlaceCollabOpResponseDataFromJSON, CreateWorldExperiencePlaceCollabOpResponseDataToJSON } from './CreateWorldExperiencePlaceCollabOpResponseData.ts';
export interface CreateWorldExperiencePlaceCollabOpResponse {
	data: CreateWorldExperiencePlaceCollabOpResponseData;
}
export function CreateWorldExperiencePlaceCollabOpResponseFromJSON(json: any): CreateWorldExperiencePlaceCollabOpResponse {
	return CreateWorldExperiencePlaceCollabOpResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceCollabOpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabOpResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceCollabOpResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceCollabOpResponseToJSON(value?: CreateWorldExperiencePlaceCollabOpResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceCollabOpResponseDataToJSON(value.data),
	};
}
