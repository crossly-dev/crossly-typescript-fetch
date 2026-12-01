import { CreateWorldExperiencePlaceCheckResponseData, CreateWorldExperiencePlaceCheckResponseDataFromJSON, CreateWorldExperiencePlaceCheckResponseDataToJSON } from './CreateWorldExperiencePlaceCheckResponseData.ts';
export interface CreateWorldExperiencePlaceCheckResponse {
	data: CreateWorldExperiencePlaceCheckResponseData;
}
export function CreateWorldExperiencePlaceCheckResponseFromJSON(json: any): CreateWorldExperiencePlaceCheckResponse {
	return CreateWorldExperiencePlaceCheckResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCheckResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceCheckResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceCheckResponseToJSON(value?: CreateWorldExperiencePlaceCheckResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceCheckResponseDataToJSON(value.data),
	};
}
